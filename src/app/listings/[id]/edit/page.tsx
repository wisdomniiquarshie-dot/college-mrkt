import { redirect } from "next/navigation";
import { EditListingForm } from "@/components/marketplace/edit-listing-form";
import type { Listing } from "@/lib/marketplace";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await getSupabaseServerClient();
  if (!supabase) redirect("/");

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/");

  const { data: listing } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .eq("seller_id", auth.user.id)
    .maybeSingle();

  if (!listing) redirect("/");

  return <EditListingForm listing={listing as Listing} />;
}
