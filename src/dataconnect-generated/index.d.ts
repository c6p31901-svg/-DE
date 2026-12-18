import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Announcement_Key {
  announcementId: UUIDString;
  __typename?: 'Announcement_Key';
}

export interface CreateAnnouncementData {
  announcement_insert: Announcement_Key;
}

export interface CreateAnnouncementVariables {
  title: string;
  body: string;
  announcementType: string;
  publishFrom?: TimestampString | null;
  publishedUntil?: TimestampString | null;
  sourcePostId?: UUIDString | null;
  sourcePhotoUrl?: string | null;
}

export interface CreateGarbageCategoryData {
  garbageCategory_insert: GarbageCategory_Key;
}

export interface CreateGarbageCategoryVariables {
  categoryName: string;
  description?: string | null;
}

export interface CreateGarbagePlaceData {
  garbagePlace_insert: GarbagePlace_Key;
}

export interface CreateGarbagePlaceVariables {
  photoUrl: string;
  latitude: number;
  longitude: number;
  placeName: string;
  designatedLatitude: number;
  designatedLongitude: number;
  note?: string | null;
}

export interface CreateGarbagePostData {
  garbagePost_insert: GarbagePost_Key;
}

export interface CreateGarbagePostVariables {
  userId: UUIDString;
  photoUrl?: string | null;
  latitude: number;
  longitude: number;
  comment?: string | null;
  garbageSize?: string | null;
  hazardous?: boolean | null;
  aiResult?: string | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  lineUserId: string;
  displayName?: string | null;
  firebaseUid: string;
}

export interface DeleteAnnouncementData {
  announcement_delete?: Announcement_Key | null;
}

export interface DeleteAnnouncementVariables {
  announcementId: UUIDString;
}

export interface DeleteGarbagePlaceData {
  garbagePlace_delete?: GarbagePlace_Key | null;
}

export interface DeleteGarbagePlaceVariables {
  garbagePlaceId: UUIDString;
}

export interface DeleteGarbagePostData {
  notification_deleteMany: number;
  garbagePost_delete?: GarbagePost_Key | null;
}

export interface DeleteGarbagePostVariables {
  postId: UUIDString;
}

export interface GarbageCategory_Key {
  categoryId: UUIDString;
  __typename?: 'GarbageCategory_Key';
}

export interface GarbagePlace_Key {
  garbagePlaceId: UUIDString;
  __typename?: 'GarbagePlace_Key';
}

export interface GarbagePost_Key {
  postId: UUIDString;
  __typename?: 'GarbagePost_Key';
}

export interface GetUserByFirebaseUidData {
  users: ({
    userId: UUIDString;
    firebaseUid?: string | null;
    lineUserId?: string | null;
    displayName?: string | null;
    userType?: string | null;
  } & User_Key)[];
}

export interface GetUserByFirebaseUidVariables {
  firebaseUid: string;
}

export interface GpsActivityRecord_Key {
  activityRecordId: UUIDString;
  __typename?: 'GpsActivityRecord_Key';
}

export interface ListAnnouncementsData {
  announcements: ({
    announcementId: UUIDString;
    creator: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    title?: string | null;
    body?: string | null;
    announcementType?: string | null;
    publishedAt?: TimestampString | null;
    publishedUntil?: TimestampString | null;
    publishFrom?: TimestampString | null;
    sourcePhotoUrl?: string | null;
    sourcePostId?: UUIDString | null;
  } & Announcement_Key)[];
}

export interface ListGarbageCategoriesData {
  garbageCategories: ({
    categoryId: UUIDString;
    categoryName: string;
    description?: string | null;
  } & GarbageCategory_Key)[];
}

export interface ListGarbagePlacesData {
  garbagePlaces: ({
    garbagePlaceId: UUIDString;
    placer: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    collectionStatus: string;
    placeAt: TimestampString;
    photoUrl: string;
    note?: string | null;
    placeName?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    designatedLatitude: number;
    designatedLongitude: number;
    address?: string | null;
  } & GarbagePlace_Key)[];
}

export interface ListGarbagePlacesForAdminData {
  garbagePlaces: ({
    garbagePlaceId: UUIDString;
    placer: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    collectionStatus: string;
    placeAt: TimestampString;
    photoUrl: string;
    note?: string | null;
    placeName?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    designatedLatitude: number;
    designatedLongitude: number;
    address?: string | null;
  } & GarbagePlace_Key)[];
}

export interface ListGarbagePostsData {
  garbagePosts: ({
    postId: UUIDString;
    user: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    category?: {
      categoryId: UUIDString;
      categoryName: string;
    } & GarbageCategory_Key;
    photoUrl?: string | null;
    latitude: number;
    longitude: number;
    comment?: string | null;
    postedAt: TimestampString;
    garbageSize?: string | null;
    hazardous?: boolean | null;
    aiResult?: string | null;
    collector?: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    collectedAt?: TimestampString | null;
    collectionStatus: string;
    note?: string | null;
  } & GarbagePost_Key)[];
}

export interface ListGarbagePostsForAdminData {
  garbagePosts: ({
    postId: UUIDString;
    user: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    category?: {
      categoryId: UUIDString;
      categoryName: string;
    } & GarbageCategory_Key;
    photoUrl?: string | null;
    latitude: number;
    longitude: number;
    comment?: string | null;
    postedAt: TimestampString;
    garbageSize?: string | null;
    hazardous?: boolean | null;
    aiResult?: string | null;
    aiDetails?: string | null;
    aiDetectedCount?: number | null;
    aiHazardousCount?: number | null;
    aiStatus?: string | null;
    aiAnalyzedAt?: TimestampString | null;
    aiImagePath?: string | null;
    aiModelVersion?: string | null;
    collector?: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    collectedAt?: TimestampString | null;
    collectionStatus: string;
    note?: string | null;
  } & GarbagePost_Key)[];
}

export interface ListGpsActivityRecordsData {
  gpsActivityRecords: ({
    activityRecordId: UUIDString;
    user: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    latitude: number;
    longitude: number;
    recordedAt: TimestampString;
  } & GpsActivityRecord_Key)[];
}

export interface ListNotificationsData {
  notifications: ({
    notificationId: UUIDString;
    user: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    notificationContent?: string | null;
    notifiedAt: TimestampString;
    post?: {
      postId: UUIDString;
      photoUrl?: string | null;
      collectedAt?: TimestampString | null;
      collector?: {
        displayName?: string | null;
      };
    } & GarbagePost_Key;
  } & Notification_Key)[];
}

export interface ListUsersData {
  users: ({
    userId: UUIDString;
    lineUserId?: string | null;
    displayName?: string | null;
    userType?: string | null;
    registeredAt: TimestampString;
    firebaseUid?: string | null;
  } & User_Key)[];
}

export interface ListVolunteerRequestsData {
  volunteerRequests: ({
    requestId: UUIDString;
    requester: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    targetUser: {
      userId: UUIDString;
      displayName?: string | null;
    } & User_Key;
    requestContent?: string | null;
    requestedAt: TimestampString;
    status?: string | null;
  } & VolunteerRequest_Key)[];
}

export interface MarkGarbagePlaceCollectedData {
  garbagePlace_update?: GarbagePlace_Key | null;
}

export interface MarkGarbagePlaceCollectedVariables {
  garbagePlaceId: UUIDString;
}

export interface MarkGarbagePlaceUncollectedData {
  garbagePlace_update?: GarbagePlace_Key | null;
}

export interface MarkGarbagePlaceUncollectedVariables {
  garbagePlaceId: UUIDString;
}

export interface MarkGarbagePostCollectedByUserData {
  garbagePost_update?: GarbagePost_Key | null;
  notification_insert: Notification_Key;
}

export interface MarkGarbagePostCollectedByUserVariables {
  postId: UUIDString;
}

export interface MarkGarbagePostCollectedData {
  garbagePost_update?: GarbagePost_Key | null;
  notification_insert: Notification_Key;
}

export interface MarkGarbagePostCollectedVariables {
  postId: UUIDString;
  collectorId: UUIDString;
}

export interface MarkGarbagePostUncollectedData {
  garbagePost_update?: GarbagePost_Key | null;
}

export interface MarkGarbagePostUncollectedVariables {
  postId: UUIDString;
}

export interface Notification_Key {
  notificationId: UUIDString;
  __typename?: 'Notification_Key';
}

export interface UpdateAnnouncementData {
  announcement_update?: Announcement_Key | null;
}

export interface UpdateAnnouncementVariables {
  announcementId: UUIDString;
  title: string;
  body: string;
  announcementType: string;
  publishFrom?: TimestampString | null;
  publishedUntil?: TimestampString | null;
  sourcePostId?: UUIDString | null;
  sourcePhotoUrl?: string | null;
}

export interface User_Key {
  userId: UUIDString;
  __typename?: 'User_Key';
}

export interface VolunteerRequest_Key {
  requestId: UUIDString;
  __typename?: 'VolunteerRequest_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateGarbageCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbageCategoryVariables): MutationRef<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGarbageCategoryVariables): MutationRef<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;
  operationName: string;
}
export const createGarbageCategoryRef: CreateGarbageCategoryRef;

export function createGarbageCategory(vars: CreateGarbageCategoryVariables): MutationPromise<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;
export function createGarbageCategory(dc: DataConnect, vars: CreateGarbageCategoryVariables): MutationPromise<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;

interface CreateGarbagePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbagePostVariables): MutationRef<CreateGarbagePostData, CreateGarbagePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGarbagePostVariables): MutationRef<CreateGarbagePostData, CreateGarbagePostVariables>;
  operationName: string;
}
export const createGarbagePostRef: CreateGarbagePostRef;

export function createGarbagePost(vars: CreateGarbagePostVariables): MutationPromise<CreateGarbagePostData, CreateGarbagePostVariables>;
export function createGarbagePost(dc: DataConnect, vars: CreateGarbagePostVariables): MutationPromise<CreateGarbagePostData, CreateGarbagePostVariables>;

interface DeleteGarbagePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGarbagePostVariables): MutationRef<DeleteGarbagePostData, DeleteGarbagePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteGarbagePostVariables): MutationRef<DeleteGarbagePostData, DeleteGarbagePostVariables>;
  operationName: string;
}
export const deleteGarbagePostRef: DeleteGarbagePostRef;

export function deleteGarbagePost(vars: DeleteGarbagePostVariables): MutationPromise<DeleteGarbagePostData, DeleteGarbagePostVariables>;
export function deleteGarbagePost(dc: DataConnect, vars: DeleteGarbagePostVariables): MutationPromise<DeleteGarbagePostData, DeleteGarbagePostVariables>;

interface MarkGarbagePostCollectedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostCollectedVariables): MutationRef<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkGarbagePostCollectedVariables): MutationRef<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;
  operationName: string;
}
export const markGarbagePostCollectedRef: MarkGarbagePostCollectedRef;

export function markGarbagePostCollected(vars: MarkGarbagePostCollectedVariables): MutationPromise<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;
export function markGarbagePostCollected(dc: DataConnect, vars: MarkGarbagePostCollectedVariables): MutationPromise<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;

interface MarkGarbagePostUncollectedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostUncollectedVariables): MutationRef<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkGarbagePostUncollectedVariables): MutationRef<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;
  operationName: string;
}
export const markGarbagePostUncollectedRef: MarkGarbagePostUncollectedRef;

export function markGarbagePostUncollected(vars: MarkGarbagePostUncollectedVariables): MutationPromise<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;
export function markGarbagePostUncollected(dc: DataConnect, vars: MarkGarbagePostUncollectedVariables): MutationPromise<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;

interface MarkGarbagePostCollectedByUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostCollectedByUserVariables): MutationRef<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkGarbagePostCollectedByUserVariables): MutationRef<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;
  operationName: string;
}
export const markGarbagePostCollectedByUserRef: MarkGarbagePostCollectedByUserRef;

export function markGarbagePostCollectedByUser(vars: MarkGarbagePostCollectedByUserVariables): MutationPromise<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;
export function markGarbagePostCollectedByUser(dc: DataConnect, vars: MarkGarbagePostCollectedByUserVariables): MutationPromise<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;

interface CreateGarbagePlaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbagePlaceVariables): MutationRef<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGarbagePlaceVariables): MutationRef<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;
  operationName: string;
}
export const createGarbagePlaceRef: CreateGarbagePlaceRef;

export function createGarbagePlace(vars: CreateGarbagePlaceVariables): MutationPromise<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;
export function createGarbagePlace(dc: DataConnect, vars: CreateGarbagePlaceVariables): MutationPromise<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;

interface DeleteGarbagePlaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGarbagePlaceVariables): MutationRef<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteGarbagePlaceVariables): MutationRef<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;
  operationName: string;
}
export const deleteGarbagePlaceRef: DeleteGarbagePlaceRef;

export function deleteGarbagePlace(vars: DeleteGarbagePlaceVariables): MutationPromise<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;
export function deleteGarbagePlace(dc: DataConnect, vars: DeleteGarbagePlaceVariables): MutationPromise<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;

interface MarkGarbagePlaceCollectedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePlaceCollectedVariables): MutationRef<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkGarbagePlaceCollectedVariables): MutationRef<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;
  operationName: string;
}
export const markGarbagePlaceCollectedRef: MarkGarbagePlaceCollectedRef;

export function markGarbagePlaceCollected(vars: MarkGarbagePlaceCollectedVariables): MutationPromise<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;
export function markGarbagePlaceCollected(dc: DataConnect, vars: MarkGarbagePlaceCollectedVariables): MutationPromise<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;

interface MarkGarbagePlaceUncollectedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePlaceUncollectedVariables): MutationRef<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkGarbagePlaceUncollectedVariables): MutationRef<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;
  operationName: string;
}
export const markGarbagePlaceUncollectedRef: MarkGarbagePlaceUncollectedRef;

export function markGarbagePlaceUncollected(vars: MarkGarbagePlaceUncollectedVariables): MutationPromise<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;
export function markGarbagePlaceUncollected(dc: DataConnect, vars: MarkGarbagePlaceUncollectedVariables): MutationPromise<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;

interface CreateAnnouncementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAnnouncementVariables): MutationRef<CreateAnnouncementData, CreateAnnouncementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAnnouncementVariables): MutationRef<CreateAnnouncementData, CreateAnnouncementVariables>;
  operationName: string;
}
export const createAnnouncementRef: CreateAnnouncementRef;

export function createAnnouncement(vars: CreateAnnouncementVariables): MutationPromise<CreateAnnouncementData, CreateAnnouncementVariables>;
export function createAnnouncement(dc: DataConnect, vars: CreateAnnouncementVariables): MutationPromise<CreateAnnouncementData, CreateAnnouncementVariables>;

interface UpdateAnnouncementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAnnouncementVariables): MutationRef<UpdateAnnouncementData, UpdateAnnouncementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAnnouncementVariables): MutationRef<UpdateAnnouncementData, UpdateAnnouncementVariables>;
  operationName: string;
}
export const updateAnnouncementRef: UpdateAnnouncementRef;

export function updateAnnouncement(vars: UpdateAnnouncementVariables): MutationPromise<UpdateAnnouncementData, UpdateAnnouncementVariables>;
export function updateAnnouncement(dc: DataConnect, vars: UpdateAnnouncementVariables): MutationPromise<UpdateAnnouncementData, UpdateAnnouncementVariables>;

interface DeleteAnnouncementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAnnouncementVariables): MutationRef<DeleteAnnouncementData, DeleteAnnouncementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAnnouncementVariables): MutationRef<DeleteAnnouncementData, DeleteAnnouncementVariables>;
  operationName: string;
}
export const deleteAnnouncementRef: DeleteAnnouncementRef;

export function deleteAnnouncement(vars: DeleteAnnouncementVariables): MutationPromise<DeleteAnnouncementData, DeleteAnnouncementVariables>;
export function deleteAnnouncement(dc: DataConnect, vars: DeleteAnnouncementVariables): MutationPromise<DeleteAnnouncementData, DeleteAnnouncementVariables>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListGarbageCategoriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbageCategoriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGarbageCategoriesData, undefined>;
  operationName: string;
}
export const listGarbageCategoriesRef: ListGarbageCategoriesRef;

export function listGarbageCategories(options?: ExecuteQueryOptions): QueryPromise<ListGarbageCategoriesData, undefined>;
export function listGarbageCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbageCategoriesData, undefined>;

interface ListGarbagePostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePostsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGarbagePostsData, undefined>;
  operationName: string;
}
export const listGarbagePostsRef: ListGarbagePostsRef;

export function listGarbagePosts(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsData, undefined>;
export function listGarbagePosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsData, undefined>;

interface ListGarbagePlacesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePlacesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGarbagePlacesData, undefined>;
  operationName: string;
}
export const listGarbagePlacesRef: ListGarbagePlacesRef;

export function listGarbagePlaces(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesData, undefined>;
export function listGarbagePlaces(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesData, undefined>;

interface ListGpsActivityRecordsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGpsActivityRecordsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGpsActivityRecordsData, undefined>;
  operationName: string;
}
export const listGpsActivityRecordsRef: ListGpsActivityRecordsRef;

export function listGpsActivityRecords(options?: ExecuteQueryOptions): QueryPromise<ListGpsActivityRecordsData, undefined>;
export function listGpsActivityRecords(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGpsActivityRecordsData, undefined>;

interface ListAnnouncementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAnnouncementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAnnouncementsData, undefined>;
  operationName: string;
}
export const listAnnouncementsRef: ListAnnouncementsRef;

export function listAnnouncements(options?: ExecuteQueryOptions): QueryPromise<ListAnnouncementsData, undefined>;
export function listAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAnnouncementsData, undefined>;

interface ListNotificationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListNotificationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListNotificationsData, undefined>;
  operationName: string;
}
export const listNotificationsRef: ListNotificationsRef;

export function listNotifications(options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, undefined>;
export function listNotifications(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, undefined>;

interface ListVolunteerRequestsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListVolunteerRequestsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListVolunteerRequestsData, undefined>;
  operationName: string;
}
export const listVolunteerRequestsRef: ListVolunteerRequestsRef;

export function listVolunteerRequests(options?: ExecuteQueryOptions): QueryPromise<ListVolunteerRequestsData, undefined>;
export function listVolunteerRequests(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListVolunteerRequestsData, undefined>;

interface GetUserByFirebaseUidRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByFirebaseUidVariables): QueryRef<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByFirebaseUidVariables): QueryRef<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;
  operationName: string;
}
export const getUserByFirebaseUidRef: GetUserByFirebaseUidRef;

export function getUserByFirebaseUid(vars: GetUserByFirebaseUidVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;
export function getUserByFirebaseUid(dc: DataConnect, vars: GetUserByFirebaseUidVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;

interface ListGarbagePostsForAdminRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePostsForAdminData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGarbagePostsForAdminData, undefined>;
  operationName: string;
}
export const listGarbagePostsForAdminRef: ListGarbagePostsForAdminRef;

export function listGarbagePostsForAdmin(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsForAdminData, undefined>;
export function listGarbagePostsForAdmin(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsForAdminData, undefined>;

interface ListGarbagePlacesForAdminRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePlacesForAdminData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListGarbagePlacesForAdminData, undefined>;
  operationName: string;
}
export const listGarbagePlacesForAdminRef: ListGarbagePlacesForAdminRef;

export function listGarbagePlacesForAdmin(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesForAdminData, undefined>;
export function listGarbagePlacesForAdmin(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesForAdminData, undefined>;

