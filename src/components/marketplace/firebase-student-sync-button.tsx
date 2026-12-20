"use client";

import { useState } from "react";

type SyncResponse = {
  synced?: number;
  hasMore?: boolean;
  error?: string;
};

export function FirebaseStudentSyncButton() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function syncExistingStudents() {
    if (isSyncing) return;
    setIsSyncing(true);
    setMessage("");
    setError("");

    try {
      let page = 1;
      let totalSynced = 0;
      let hasMore = true;
      while (hasMore) {
        const response = await fetch(`/api/admin/firebase-sync?page=${page}`, { method: "POST" });
        const result = await response.json() as SyncResponse;
        if (!response.ok) throw new Error(result.error || "Existing accounts could not be synced.");
        totalSynced += result.synced ?? 0;
        hasMore = result.hasMore === true;
        page += 1;
      }

      setMessage(`${totalSynced} existing student account${totalSynced === 1 ? "" : "s"} synced. Passwords remain securely stored in Supabase.`);
    } catch (syncError) {
      setError(syncError instanceof Error ? syncError.message : "Existing accounts could not be synced.");
    } finally {
      setIsSyncing(false);
    }
  }

  return (
    <section className="mt-8 border border-[#d9d9ce] bg-[#fffdf9] p-5 sm:p-6">
      <h2 className="font-serif text-2xl text-[#22362a]">Firebase student records</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#687168]">
        Sync existing student emails, names, campus areas, account types and sign-in timestamps to Firestore. Passwords and WhatsApp numbers are not copied.
      </p>
      <button
        type="button"
        onClick={syncExistingStudents}
        disabled={isSyncing}
        className="mt-4 inline-flex min-h-10 items-center justify-center bg-[#0f564a] px-4 text-sm font-bold text-[#f6f0e4] hover:bg-[#0b433b] disabled:cursor-wait disabled:opacity-60"
      >
        {isSyncing ? "Syncing student accounts…" : "Sync existing student accounts"}
      </button>
      {message && <p role="status" className="mt-3 text-sm text-[#294d34]">{message}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-[#873e2d]">{error}</p>}
    </section>
  );
}
