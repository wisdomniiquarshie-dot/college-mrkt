import "server-only";

import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

export function getFirebaseFirestore() {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (!serviceAccountJson) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not configured.");
  }

  let serviceAccount: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(serviceAccountJson);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("Service account JSON must be an object.");
    }
    serviceAccount = parsed as Record<string, unknown>;
  } catch {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON must contain valid service-account JSON.");
  }

  const projectId = serviceAccount.project_id;
  const clientEmail = serviceAccount.client_email;
  const privateKey = serviceAccount.private_key;
  if (typeof projectId !== "string" || typeof clientEmail !== "string" || typeof privateKey !== "string") {
    throw new Error("Firebase service-account JSON is missing project_id, client_email, or private_key.");
  }

  const appName = "college-mrkt-firestore-sync";
  const app = getApps().find((existingApp) => existingApp.name === appName)
    ?? initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
    }, appName);

  return getFirestore(app);
}
