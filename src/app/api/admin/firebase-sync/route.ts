import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { getFirebaseFirestore } from "@/lib/firebase-admin";
import { syncStudentsToFirebase } from "@/lib/firebase-student-sync";
import { getMarketplaceAdminSession } from "@/lib/marketplace-admin";
import type { Database } from "@/lib/database.types";

export const runtime = "nodejs";

const USERS_PER_PAGE = 200;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  const admin = await getMarketplaceAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const { data: profile, error: profileError } = await admin.supabase
    .from("seller_profiles")
    .select("role")
    .eq("id", admin.user.id)
    .maybeSingle();
  if (profileError || !profile || !["admin", "moderator"].includes(profile.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const page = Number(request.nextUrl.searchParams.get("page") ?? "1");
  if (!Number.isSafeInteger(page) || page < 1) {
    return NextResponse.json({ error: "A valid page number is required." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({
      error: "SUPABASE_SERVICE_ROLE_KEY must be configured on the server to sync existing accounts.",
    }, { status: 503 });
  }

  try {
    const firestore = getFirebaseFirestore();
    const serviceSupabase = createClient<Database>(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error: usersError } = await serviceSupabase.auth.admin.listUsers({
      page,
      perPage: USERS_PER_PAGE,
    });
    if (usersError) {
      console.error("Could not list existing student accounts for Firebase sync:", usersError);
      return NextResponse.json({ error: "Existing student accounts could not be loaded." }, { status: 502 });
    }

    const users = data.users;
    if (users.length === 0) {
      return NextResponse.json({ synced: 0, hasMore: false });
    }

    const { data: profiles, error: profilesError } = await serviceSupabase
      .from("seller_profiles")
      .select("id, full_name, campus_area, account_type, role")
      .in("id", users.map(({ id }) => id))
      .eq("role", "student");
    if (profilesError) {
      console.error("Could not load existing student profiles for Firebase sync:", profilesError);
      return NextResponse.json({ error: "Existing student profiles could not be loaded." }, { status: 502 });
    }

    const profileById = new Map((profiles ?? []).map((studentProfile) => [studentProfile.id, studentProfile]));
    const studentsToSync = [];
    for (const user of users) {
      const studentProfile = profileById.get(user.id);
      if (!studentProfile) continue;

      studentsToSync.push({
        user: {
          id: user.id,
          email: user.email ?? null,
          createdAt: user.created_at ?? null,
          lastSignInAt: user.last_sign_in_at ?? null,
        },
        profile: studentProfile,
      });
    }
    await syncStudentsToFirebase(firestore, studentsToSync);

    return NextResponse.json({ synced: studentsToSync.length, hasMore: users.length === USERS_PER_PAGE });
  } catch (syncError) {
    console.error("Existing student account Firebase sync failed:", syncError);
    return NextResponse.json({
      error: syncError instanceof Error && (
        syncError.message.startsWith("FIREBASE_SERVICE_ACCOUNT_JSON")
        || syncError.message.startsWith("SUPABASE_SERVICE_ROLE_KEY")
      )
        ? syncError.message
        : "Existing student accounts could not be synced to Firebase. Please try again later.",
    }, { status: 503 });
  }
}
