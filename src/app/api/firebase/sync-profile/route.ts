import { NextResponse, type NextRequest } from "next/server";
import { getFirebaseFirestore } from "@/lib/firebase-admin";
import { syncStudentToFirebase } from "@/lib/firebase-student-sync";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase server authentication is not configured." }, { status: 503 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: "Sign in before syncing your student profile." }, { status: 401 });
  }

  const { data: profile, error: profileError } = await supabase
    .from("seller_profiles")
    .select("full_name, campus_area, account_type, role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Could not load student profile for Firebase sync:", profileError);
    return NextResponse.json({ error: "Your student profile could not be synced." }, { status: 500 });
  }
  if (!profile || profile.role !== "student") {
    return NextResponse.json({ error: "Only student accounts are synced to Firebase." }, { status: 403 });
  }

  try {
    await syncStudentToFirebase(getFirebaseFirestore(), {
      id: user.id,
      email: user.email ?? null,
      createdAt: user.created_at ?? null,
      lastSignInAt: user.last_sign_in_at ?? null,
    }, profile);
  } catch (syncError) {
    console.error("Firebase student profile sync failed:", syncError);
    return NextResponse.json({
      error: syncError instanceof Error && syncError.message.startsWith("FIREBASE_SERVICE_ACCOUNT_JSON")
        ? syncError.message
        : "Firebase could not save your student profile. Please try again later.",
    }, { status: 503 });
  }

  return NextResponse.json({ synced: true });
}
