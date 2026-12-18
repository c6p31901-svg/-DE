import {
  getDataConnect,
  queryRef,
  executeQuery,
  mutationRef,
  executeMutation
} from "firebase/data-connect";

import { firebaseApp } from "../../../app/admin/firebase.js";

export const announcementsDataConnect = getDataConnect(
  firebaseApp,
  {
    connector: "announcements",
    service: "beach-cleanup-server",
    location: "asia-northeast1"
  }
);

export function adminListAnnouncements() {
  return executeQuery(
    queryRef(announcementsDataConnect, "AdminListAnnouncements")
  );
}

export function createAnnouncement(vars) {
  return executeMutation(
    mutationRef(announcementsDataConnect, "CreateAnnouncement", vars)
  );
}

export function updateAnnouncement(vars) {
  return executeMutation(
    mutationRef(announcementsDataConnect, "UpdateAnnouncement", vars)
  );
}

export function deleteAnnouncement(vars) {
  return executeMutation(
    mutationRef(announcementsDataConnect, "DeleteAnnouncement", vars)
  );
}
