import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AdminListAnnouncementsData {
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
    publishFrom?: TimestampString | null;
    publishedUntil?: TimestampString | null;
    isPublished?: boolean | null;
    externalUrl?: string | null;
    sourcePostId?: UUIDString | null;
    sourcePhotoUrl?: string | null;
  } & Announcement_Key)[];
}

export interface AdminListHazardousUncollectedPostsData {
  garbagePosts: ({
    postId: UUIDString;
    photoUrl?: string | null;
    postedAt: TimestampString;
    comment?: string | null;
  } & GarbagePost_Key)[];
}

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
  isPublished?: boolean;
  externalUrl?: string | null;
  sourcePostId?: UUIDString | null;
  sourcePhotoUrl?: string | null;
}

export interface DeleteAnnouncementData {
  announcement_delete?: Announcement_Key | null;
}

export interface DeleteAnnouncementVariables {
  announcementId: UUIDString;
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

export interface GpsActivityRecord_Key {
  activityRecordId: UUIDString;
  __typename?: 'GpsActivityRecord_Key';
}

export interface Notification_Key {
  notificationId: UUIDString;
  __typename?: 'Notification_Key';
}

export interface PublicListAnnouncementsData {
  announcements: ({
    announcementId: UUIDString;
    title?: string | null;
    body?: string | null;
    announcementType?: string | null;
    publishedAt?: TimestampString | null;
    publishFrom?: TimestampString | null;
    publishedUntil?: TimestampString | null;
    externalUrl?: string | null;
    sourcePostId?: UUIDString | null;
    sourcePhotoUrl?: string | null;
  } & Announcement_Key)[];
}

export interface SetAnnouncementPublishedData {
  announcement_update?: Announcement_Key | null;
}

export interface SetAnnouncementPublishedVariables {
  announcementId: UUIDString;
  isPublished: boolean;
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
  externalUrl?: string | null;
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

interface AdminListAnnouncementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AdminListAnnouncementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<AdminListAnnouncementsData, undefined>;
  operationName: string;
}
export const adminListAnnouncementsRef: AdminListAnnouncementsRef;

export function adminListAnnouncements(options?: ExecuteQueryOptions): QueryPromise<AdminListAnnouncementsData, undefined>;
export function adminListAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<AdminListAnnouncementsData, undefined>;

interface PublicListAnnouncementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<PublicListAnnouncementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<PublicListAnnouncementsData, undefined>;
  operationName: string;
}
export const publicListAnnouncementsRef: PublicListAnnouncementsRef;

export function publicListAnnouncements(options?: ExecuteQueryOptions): QueryPromise<PublicListAnnouncementsData, undefined>;
export function publicListAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<PublicListAnnouncementsData, undefined>;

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

interface SetAnnouncementPublishedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetAnnouncementPublishedVariables): MutationRef<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SetAnnouncementPublishedVariables): MutationRef<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;
  operationName: string;
}
export const setAnnouncementPublishedRef: SetAnnouncementPublishedRef;

export function setAnnouncementPublished(vars: SetAnnouncementPublishedVariables): MutationPromise<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;
export function setAnnouncementPublished(dc: DataConnect, vars: SetAnnouncementPublishedVariables): MutationPromise<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;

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

interface AdminListHazardousUncollectedPostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AdminListHazardousUncollectedPostsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<AdminListHazardousUncollectedPostsData, undefined>;
  operationName: string;
}
export const adminListHazardousUncollectedPostsRef: AdminListHazardousUncollectedPostsRef;

export function adminListHazardousUncollectedPosts(options?: ExecuteQueryOptions): QueryPromise<AdminListHazardousUncollectedPostsData, undefined>;
export function adminListHazardousUncollectedPosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<AdminListHazardousUncollectedPostsData, undefined>;

