import "server-only";

import { FieldValue, type Firestore } from "firebase-admin/firestore";

export type StudentSyncProfile = {
  id: string;
  email: string | null;
  createdAt: string | null;
  lastSignInAt: string | null;
};

export type StudentProfileDetails = {
  full_name: string;
  campus_area: string | null;
  account_type: string;
};

type StudentSyncEntry = {
  user: StudentSyncProfile;
  profile: StudentProfileDetails;
};

function studentDocument({ user, profile }: StudentSyncEntry) {
  return {
    supabaseUserId: user.id,
    email: user.email,
    fullName: profile.full_name,
    campusArea: profile.campus_area,
    accountType: profile.account_type,
    createdAt: user.createdAt,
    lastSignInAt: user.lastSignInAt,
    syncedAt: FieldValue.serverTimestamp(),
  };
}

export async function syncStudentToFirebase(
  firestore: Firestore,
  user: StudentSyncProfile,
  profile: StudentProfileDetails,
) {
  await firestore.collection("students").doc(user.id).set(studentDocument({ user, profile }), { merge: true });
}

export async function syncStudentsToFirebase(firestore: Firestore, students: StudentSyncEntry[]) {
  for (let offset = 0; offset < students.length; offset += 450) {
    const batch = firestore.batch();
    for (const student of students.slice(offset, offset + 450)) {
      batch.set(
        firestore.collection("students").doc(student.user.id),
        studentDocument(student),
        { merge: true },
      );
    }
    await batch.commit();
  }
}
