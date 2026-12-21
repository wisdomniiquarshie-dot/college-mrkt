"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, LoaderCircle, XCircle } from "lucide-react";
import { CATEGORIES, CATEGORY_SUBCATEGORIES, CONDITIONS, getConditionOptionLabel, validateCategorySpecifications, type Listing } from "@/lib/marketplace";
import { getSupabaseBrowserClient, getSupabaseErrorMessage } from "@/lib/supabase/client";
import { isMissingListingColumn } from "@/lib/supabase/schema-compat";

export function EditListingForm({ listing }: { listing: Listing }) {
  const [category, setCategory] = useState(listing.category);
  const [subcategory, setSubcategory] = useState(listing.subcategory ?? "");
  const [condition, setCondition] = useState(listing.condition);
  const [specifications, setSpecifications] = useState<Record<string, string>>(
    Object.fromEntries(
      Object.entries(listing.specifications ?? {}).map(([key, value]) => [key, String(value ?? "")]),
    ),
  );
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setError("");
    setSaved(false);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const nextCategory = String(formData.get("category") ?? "");
    const nextSubcategory = String(formData.get("subcategory") ?? "").trim();
    const nextSpecifications: Record<string, string> = {};
    const subcategoryDefinition = CATEGORY_SUBCATEGORIES[nextCategory]?.find((item) => item.name === nextSubcategory);

    try {
      for (const field of subcategoryDefinition?.fields ?? []) {
        const value = String(formData.get(`spec_${field.key}`) ?? "").trim();
        if (value) nextSpecifications[field.key] = value;
      }

      if (!CATEGORIES.includes(nextCategory as (typeof CATEGORIES)[number])) {
        throw new Error("Choose a valid category.");
      }
      const specificationError = validateCategorySpecifications(nextCategory, nextSubcategory, nextSpecifications);
      if (specificationError) throw new Error(specificationError);

      const supabase = getSupabaseBrowserClient();
      if (!supabase) throw new Error("Supabase is not configured.");
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Sign in before editing a listing.");

      const nextTitle = String(formData.get("title") ?? "").trim();
      const nextPrice = Number(formData.get("price"));
      const selectedCondition = String(formData.get("condition") ?? "");
      const nextCondition = nextSpecifications.condition || selectedCondition;
      const nextDescription = String(formData.get("description") ?? "").trim();
      if (!nextTitle || !nextDescription || !Number.isFinite(nextPrice) || nextPrice <= 0) {
        throw new Error("Enter a valid title, price and description.");
      }
      if (!CONDITIONS.includes(nextCondition as (typeof CONDITIONS)[number])) {
        throw new Error("Choose a valid condition.");
      }

      const listingPayload = {
        title: nextTitle,
        category: nextCategory,
        subcategory: nextSubcategory || null,
        specifications: nextSpecifications,
        price: nextPrice,
        condition: nextCondition,
        description: nextDescription,
        updated_at: new Date().toISOString(),
      };

      let result = await supabase
        .from("listings")
        .update(listingPayload)
        .eq("id", listing.id)
        .eq("seller_id", auth.user.id);

      if (
        result.error
        && (
          isMissingListingColumn(result.error, "subcategory")
          || isMissingListingColumn(result.error, "specifications")
        )
      ) {
        if (subcategoryDefinition) {
          throw new Error("Category details could not be saved because the Supabase migration is missing. Run supabase/category-expansion.sql in the project's SQL Editor, then try again.");
        }
        const { subcategory: _subcategory, specifications: _specifications, ...legacyPayload } = listingPayload;
        void _subcategory;
        void _specifications;
        result = await supabase
          .from("listings")
          .update(legacyPayload)
          .eq("id", listing.id)
          .eq("seller_id", auth.user.id);
      }
      if (result.error) throw result.error;
      setSaved(true);
    } catch (submissionError) {
      setError(getSupabaseErrorMessage(submissionError, "Your listing could not be updated."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[900px] px-4 pb-16 pt-8 sm:px-7">
      <Link href={`/listings/${listing.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#546257]">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />Back to listing
      </Link>
      <h1 className="mt-7 font-serif text-4xl text-[#213329]">Edit listing</h1>
      {saved && <p role="status" className="mt-5 flex gap-2 border border-[#a8c3a8] bg-[#edf5eb] p-4 text-sm text-[#294d34]"><CheckCircle2 className="h-5 w-5" />Listing updated.</p>}
      {error && <p role="alert" className="mt-5 flex gap-2 border border-[#e7b7aa] bg-[#fff0eb] p-4 text-sm text-[#873e2d]"><XCircle className="h-5 w-5" />{error}</p>}
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label htmlFor="edit-title" className="mb-2 block text-sm font-semibold">Title</label>
          <input id="edit-title" name="title" required maxLength={80} defaultValue={listing.title} className="form-control" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="edit-category" className="mb-2 block text-sm font-semibold">Category</label>
            <select id="edit-category" name="category" required value={category} onChange={(event) => { setCategory(event.target.value); setSubcategory(""); setSpecifications({}); }} className="form-control">
              {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="edit-condition" className="mb-2 block text-sm font-semibold">Condition</label>
            <select
              id="edit-condition"
              name="condition"
              required
              value={condition}
              onChange={(event) => {
                setCondition(event.target.value);
                setSpecifications((current) => ({ ...current, condition: event.target.value }));
              }}
              className="form-control"
            >
              {CONDITIONS.map((item) => <option key={item} value={item}>{getConditionOptionLabel(item)}</option>)}
            </select>
          </div>
        </div>
        {(CATEGORY_SUBCATEGORIES[category]?.length ?? 0) > 0 && (
          <div className="rounded-xl border border-[#dbe2d5] bg-[#f8f9f3] p-4 sm:p-5">
            <div>
              <label htmlFor="edit-subcategory" className="mb-2 block text-sm font-semibold">Subcategory</label>
              <select id="edit-subcategory" name="subcategory" required value={subcategory} onChange={(event) => { setSubcategory(event.target.value); setSpecifications({}); }} className="form-control">
                <option value="" disabled>Choose a subcategory</option>
                {CATEGORY_SUBCATEGORIES[category].map((item) => <option key={item.name}>{item.name}</option>)}
              </select>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {CATEGORY_SUBCATEGORIES[category].find((item) => item.name === subcategory)?.fields.map((field) => (
                <div key={field.key}>
                  <label htmlFor={`edit_spec_${field.key}`} className="mb-2 block text-sm font-semibold">{field.label}{field.required ? " *" : ""}</label>
                  {field.type === "select" ? (
                    <select id={`edit_spec_${field.key}`} name={`spec_${field.key}`} required={field.required} value={field.key === "condition" ? condition : specifications[field.key] ?? ""} onChange={(event) => { if (field.key === "condition") setCondition(event.target.value); setSpecifications((current) => ({ ...current, [field.key]: event.target.value })); }} className="form-control">
                      <option value="">Choose {field.label.toLowerCase()}</option>
                      {field.options?.map((option) => <option key={option} value={option}>{field.key === "condition" ? getConditionOptionLabel(option) : option}</option>)}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea id={`edit_spec_${field.key}`} name={`spec_${field.key}`} required={field.required} value={specifications[field.key] ?? ""} onChange={(event) => setSpecifications((current) => ({ ...current, [field.key]: event.target.value }))} maxLength={800} rows={3} className="form-control resize-y py-3" />
                  ) : (
                    <input id={`edit_spec_${field.key}`} name={`spec_${field.key}`} required={field.required} value={specifications[field.key] ?? ""} onChange={(event) => setSpecifications((current) => ({ ...current, [field.key]: event.target.value }))} className="form-control" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        <div>
          <label htmlFor="edit-price" className="mb-2 block text-sm font-semibold">Price</label>
          <input id="edit-price" name="price" type="number" min="1" step="0.01" required defaultValue={listing.price} className="form-control" />
        </div>
        <div>
          <label htmlFor="edit-description" className="mb-2 block text-sm font-semibold">Description</label>
          <textarea id="edit-description" name="description" required maxLength={1200} rows={5} defaultValue={listing.description} className="form-control resize-y py-3" />
        </div>
        <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 items-center gap-2 bg-[#c35335] px-5 text-sm font-bold text-white disabled:opacity-60">
          {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {isSubmitting ? "Saving" : "Save changes"}
        </button>
      </form>
    </main>
  );
}
