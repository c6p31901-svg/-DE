import {
  getDataConnect,
  connectDataConnectEmulator,
  queryRef,
  executeQuery,
  mutationRef,
  executeMutation
} from "firebase/data-connect";

import { firebaseApp } from "../../app/admin/firebase.js";

export const connectorConfig = {
  connector: "announcements",
  service: "beach-cleanup-server",
  location: "asia-northeast1"
};

export const announcementsDataConnect = getDataConnect(
  firebaseApp,
  connectorConfig
);

if (import.meta.env.VITE_USE_DATACONNECT_EMULATOR === "true") {
  connectDataConnectEmulator(
    announcementsDataConnect,
    "127.0.0.1",
    9399
  );
}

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
