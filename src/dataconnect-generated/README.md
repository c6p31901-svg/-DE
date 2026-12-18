# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListUsers*](#listusers)
  - [*ListGarbageCategories*](#listgarbagecategories)
  - [*ListGarbagePosts*](#listgarbageposts)
  - [*ListGarbagePlaces*](#listgarbageplaces)
  - [*ListGpsActivityRecords*](#listgpsactivityrecords)
  - [*ListAnnouncements*](#listannouncements)
  - [*ListNotifications*](#listnotifications)
  - [*ListVolunteerRequests*](#listvolunteerrequests)
  - [*GetUserByFirebaseUid*](#getuserbyfirebaseuid)
  - [*ListGarbagePostsForAdmin*](#listgarbagepostsforadmin)
  - [*ListGarbagePlacesForAdmin*](#listgarbageplacesforadmin)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*CreateGarbageCategory*](#creategarbagecategory)
  - [*CreateGarbagePost*](#creategarbagepost)
  - [*DeleteGarbagePost*](#deletegarbagepost)
  - [*MarkGarbagePostCollected*](#markgarbagepostcollected)
  - [*MarkGarbagePostUncollected*](#markgarbagepostuncollected)
  - [*MarkGarbagePostCollectedByUser*](#markgarbagepostcollectedbyuser)
  - [*CreateGarbagePlace*](#creategarbageplace)
  - [*DeleteGarbagePlace*](#deletegarbageplace)
  - [*MarkGarbagePlaceCollected*](#markgarbageplacecollected)
  - [*MarkGarbagePlaceUncollected*](#markgarbageplaceuncollected)
  - [*CreateAnnouncement*](#createannouncement)
  - [*UpdateAnnouncement*](#updateannouncement)
  - [*DeleteAnnouncement*](#deleteannouncement)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## ListGarbageCategories
You can execute the `ListGarbageCategories` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGarbageCategories(options?: ExecuteQueryOptions): QueryPromise<ListGarbageCategoriesData, undefined>;

interface ListGarbageCategoriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbageCategoriesData, undefined>;
}
export const listGarbageCategoriesRef: ListGarbageCategoriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGarbageCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbageCategoriesData, undefined>;

interface ListGarbageCategoriesRef {
  ...
  (dc: DataConnect): QueryRef<ListGarbageCategoriesData, undefined>;
}
export const listGarbageCategoriesRef: ListGarbageCategoriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGarbageCategoriesRef:
```typescript
const name = listGarbageCategoriesRef.operationName;
console.log(name);
```

### Variables
The `ListGarbageCategories` query has no variables.
### Return Type
Recall that executing the `ListGarbageCategories` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGarbageCategoriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListGarbageCategoriesData {
  garbageCategories: ({
    categoryId: UUIDString;
    categoryName: string;
    description?: string | null;
  } & GarbageCategory_Key)[];
}
```
### Using `ListGarbageCategories`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGarbageCategories } from '@dataconnect/generated';


// Call the `listGarbageCategories()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGarbageCategories();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGarbageCategories(dataConnect);

console.log(data.garbageCategories);

// Or, you can use the `Promise` API.
listGarbageCategories().then((response) => {
  const data = response.data;
  console.log(data.garbageCategories);
});
```

### Using `ListGarbageCategories`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGarbageCategoriesRef } from '@dataconnect/generated';


// Call the `listGarbageCategoriesRef()` function to get a reference to the query.
const ref = listGarbageCategoriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGarbageCategoriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.garbageCategories);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.garbageCategories);
});
```

## ListGarbagePosts
You can execute the `ListGarbagePosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGarbagePosts(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsData, undefined>;

interface ListGarbagePostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePostsData, undefined>;
}
export const listGarbagePostsRef: ListGarbagePostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGarbagePosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsData, undefined>;

interface ListGarbagePostsRef {
  ...
  (dc: DataConnect): QueryRef<ListGarbagePostsData, undefined>;
}
export const listGarbagePostsRef: ListGarbagePostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGarbagePostsRef:
```typescript
const name = listGarbagePostsRef.operationName;
console.log(name);
```

### Variables
The `ListGarbagePosts` query has no variables.
### Return Type
Recall that executing the `ListGarbagePosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGarbagePostsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListGarbagePosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGarbagePosts } from '@dataconnect/generated';


// Call the `listGarbagePosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGarbagePosts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGarbagePosts(dataConnect);

console.log(data.garbagePosts);

// Or, you can use the `Promise` API.
listGarbagePosts().then((response) => {
  const data = response.data;
  console.log(data.garbagePosts);
});
```

### Using `ListGarbagePosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGarbagePostsRef } from '@dataconnect/generated';


// Call the `listGarbagePostsRef()` function to get a reference to the query.
const ref = listGarbagePostsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGarbagePostsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.garbagePosts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePosts);
});
```

## ListGarbagePlaces
You can execute the `ListGarbagePlaces` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGarbagePlaces(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesData, undefined>;

interface ListGarbagePlacesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePlacesData, undefined>;
}
export const listGarbagePlacesRef: ListGarbagePlacesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGarbagePlaces(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesData, undefined>;

interface ListGarbagePlacesRef {
  ...
  (dc: DataConnect): QueryRef<ListGarbagePlacesData, undefined>;
}
export const listGarbagePlacesRef: ListGarbagePlacesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGarbagePlacesRef:
```typescript
const name = listGarbagePlacesRef.operationName;
console.log(name);
```

### Variables
The `ListGarbagePlaces` query has no variables.
### Return Type
Recall that executing the `ListGarbagePlaces` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGarbagePlacesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListGarbagePlaces`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGarbagePlaces } from '@dataconnect/generated';


// Call the `listGarbagePlaces()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGarbagePlaces();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGarbagePlaces(dataConnect);

console.log(data.garbagePlaces);

// Or, you can use the `Promise` API.
listGarbagePlaces().then((response) => {
  const data = response.data;
  console.log(data.garbagePlaces);
});
```

### Using `ListGarbagePlaces`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGarbagePlacesRef } from '@dataconnect/generated';


// Call the `listGarbagePlacesRef()` function to get a reference to the query.
const ref = listGarbagePlacesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGarbagePlacesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.garbagePlaces);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlaces);
});
```

## ListGpsActivityRecords
You can execute the `ListGpsActivityRecords` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGpsActivityRecords(options?: ExecuteQueryOptions): QueryPromise<ListGpsActivityRecordsData, undefined>;

interface ListGpsActivityRecordsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGpsActivityRecordsData, undefined>;
}
export const listGpsActivityRecordsRef: ListGpsActivityRecordsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGpsActivityRecords(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGpsActivityRecordsData, undefined>;

interface ListGpsActivityRecordsRef {
  ...
  (dc: DataConnect): QueryRef<ListGpsActivityRecordsData, undefined>;
}
export const listGpsActivityRecordsRef: ListGpsActivityRecordsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGpsActivityRecordsRef:
```typescript
const name = listGpsActivityRecordsRef.operationName;
console.log(name);
```

### Variables
The `ListGpsActivityRecords` query has no variables.
### Return Type
Recall that executing the `ListGpsActivityRecords` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGpsActivityRecordsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListGpsActivityRecords`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGpsActivityRecords } from '@dataconnect/generated';


// Call the `listGpsActivityRecords()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGpsActivityRecords();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGpsActivityRecords(dataConnect);

console.log(data.gpsActivityRecords);

// Or, you can use the `Promise` API.
listGpsActivityRecords().then((response) => {
  const data = response.data;
  console.log(data.gpsActivityRecords);
});
```

### Using `ListGpsActivityRecords`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGpsActivityRecordsRef } from '@dataconnect/generated';


// Call the `listGpsActivityRecordsRef()` function to get a reference to the query.
const ref = listGpsActivityRecordsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGpsActivityRecordsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.gpsActivityRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.gpsActivityRecords);
});
```

## ListAnnouncements
You can execute the `ListAnnouncements` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAnnouncements(options?: ExecuteQueryOptions): QueryPromise<ListAnnouncementsData, undefined>;

interface ListAnnouncementsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAnnouncementsData, undefined>;
}
export const listAnnouncementsRef: ListAnnouncementsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAnnouncementsData, undefined>;

interface ListAnnouncementsRef {
  ...
  (dc: DataConnect): QueryRef<ListAnnouncementsData, undefined>;
}
export const listAnnouncementsRef: ListAnnouncementsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAnnouncementsRef:
```typescript
const name = listAnnouncementsRef.operationName;
console.log(name);
```

### Variables
The `ListAnnouncements` query has no variables.
### Return Type
Recall that executing the `ListAnnouncements` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAnnouncementsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListAnnouncements`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAnnouncements } from '@dataconnect/generated';


// Call the `listAnnouncements()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAnnouncements();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAnnouncements(dataConnect);

console.log(data.announcements);

// Or, you can use the `Promise` API.
listAnnouncements().then((response) => {
  const data = response.data;
  console.log(data.announcements);
});
```

### Using `ListAnnouncements`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAnnouncementsRef } from '@dataconnect/generated';


// Call the `listAnnouncementsRef()` function to get a reference to the query.
const ref = listAnnouncementsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAnnouncementsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.announcements);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.announcements);
});
```

## ListNotifications
You can execute the `ListNotifications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listNotifications(options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, undefined>;

interface ListNotificationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListNotificationsData, undefined>;
}
export const listNotificationsRef: ListNotificationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listNotifications(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, undefined>;

interface ListNotificationsRef {
  ...
  (dc: DataConnect): QueryRef<ListNotificationsData, undefined>;
}
export const listNotificationsRef: ListNotificationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listNotificationsRef:
```typescript
const name = listNotificationsRef.operationName;
console.log(name);
```

### Variables
The `ListNotifications` query has no variables.
### Return Type
Recall that executing the `ListNotifications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListNotifications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listNotifications } from '@dataconnect/generated';


// Call the `listNotifications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listNotifications();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listNotifications(dataConnect);

console.log(data.notifications);

// Or, you can use the `Promise` API.
listNotifications().then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

### Using `ListNotifications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listNotificationsRef } from '@dataconnect/generated';


// Call the `listNotificationsRef()` function to get a reference to the query.
const ref = listNotificationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listNotificationsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notifications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

## ListVolunteerRequests
You can execute the `ListVolunteerRequests` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listVolunteerRequests(options?: ExecuteQueryOptions): QueryPromise<ListVolunteerRequestsData, undefined>;

interface ListVolunteerRequestsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListVolunteerRequestsData, undefined>;
}
export const listVolunteerRequestsRef: ListVolunteerRequestsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listVolunteerRequests(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListVolunteerRequestsData, undefined>;

interface ListVolunteerRequestsRef {
  ...
  (dc: DataConnect): QueryRef<ListVolunteerRequestsData, undefined>;
}
export const listVolunteerRequestsRef: ListVolunteerRequestsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listVolunteerRequestsRef:
```typescript
const name = listVolunteerRequestsRef.operationName;
console.log(name);
```

### Variables
The `ListVolunteerRequests` query has no variables.
### Return Type
Recall that executing the `ListVolunteerRequests` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListVolunteerRequestsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListVolunteerRequests`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listVolunteerRequests } from '@dataconnect/generated';


// Call the `listVolunteerRequests()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listVolunteerRequests();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listVolunteerRequests(dataConnect);

console.log(data.volunteerRequests);

// Or, you can use the `Promise` API.
listVolunteerRequests().then((response) => {
  const data = response.data;
  console.log(data.volunteerRequests);
});
```

### Using `ListVolunteerRequests`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listVolunteerRequestsRef } from '@dataconnect/generated';


// Call the `listVolunteerRequestsRef()` function to get a reference to the query.
const ref = listVolunteerRequestsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listVolunteerRequestsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.volunteerRequests);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.volunteerRequests);
});
```

## GetUserByFirebaseUid
You can execute the `GetUserByFirebaseUid` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserByFirebaseUid(vars: GetUserByFirebaseUidVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;

interface GetUserByFirebaseUidRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByFirebaseUidVariables): QueryRef<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;
}
export const getUserByFirebaseUidRef: GetUserByFirebaseUidRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserByFirebaseUid(dc: DataConnect, vars: GetUserByFirebaseUidVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;

interface GetUserByFirebaseUidRef {
  ...
  (dc: DataConnect, vars: GetUserByFirebaseUidVariables): QueryRef<GetUserByFirebaseUidData, GetUserByFirebaseUidVariables>;
}
export const getUserByFirebaseUidRef: GetUserByFirebaseUidRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByFirebaseUidRef:
```typescript
const name = getUserByFirebaseUidRef.operationName;
console.log(name);
```

### Variables
The `GetUserByFirebaseUid` query requires an argument of type `GetUserByFirebaseUidVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByFirebaseUidVariables {
  firebaseUid: string;
}
```
### Return Type
Recall that executing the `GetUserByFirebaseUid` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByFirebaseUidData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByFirebaseUidData {
  users: ({
    userId: UUIDString;
    firebaseUid?: string | null;
    lineUserId?: string | null;
    displayName?: string | null;
    userType?: string | null;
  } & User_Key)[];
}
```
### Using `GetUserByFirebaseUid`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserByFirebaseUid, GetUserByFirebaseUidVariables } from '@dataconnect/generated';

// The `GetUserByFirebaseUid` query requires an argument of type `GetUserByFirebaseUidVariables`:
const getUserByFirebaseUidVars: GetUserByFirebaseUidVariables = {
  firebaseUid: ..., 
};

// Call the `getUserByFirebaseUid()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserByFirebaseUid(getUserByFirebaseUidVars);
// Variables can be defined inline as well.
const { data } = await getUserByFirebaseUid({ firebaseUid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserByFirebaseUid(dataConnect, getUserByFirebaseUidVars);

console.log(data.users);

// Or, you can use the `Promise` API.
getUserByFirebaseUid(getUserByFirebaseUidVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetUserByFirebaseUid`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByFirebaseUidRef, GetUserByFirebaseUidVariables } from '@dataconnect/generated';

// The `GetUserByFirebaseUid` query requires an argument of type `GetUserByFirebaseUidVariables`:
const getUserByFirebaseUidVars: GetUserByFirebaseUidVariables = {
  firebaseUid: ..., 
};

// Call the `getUserByFirebaseUidRef()` function to get a reference to the query.
const ref = getUserByFirebaseUidRef(getUserByFirebaseUidVars);
// Variables can be defined inline as well.
const ref = getUserByFirebaseUidRef({ firebaseUid: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByFirebaseUidRef(dataConnect, getUserByFirebaseUidVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## ListGarbagePostsForAdmin
You can execute the `ListGarbagePostsForAdmin` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGarbagePostsForAdmin(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsForAdminData, undefined>;

interface ListGarbagePostsForAdminRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePostsForAdminData, undefined>;
}
export const listGarbagePostsForAdminRef: ListGarbagePostsForAdminRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGarbagePostsForAdmin(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePostsForAdminData, undefined>;

interface ListGarbagePostsForAdminRef {
  ...
  (dc: DataConnect): QueryRef<ListGarbagePostsForAdminData, undefined>;
}
export const listGarbagePostsForAdminRef: ListGarbagePostsForAdminRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGarbagePostsForAdminRef:
```typescript
const name = listGarbagePostsForAdminRef.operationName;
console.log(name);
```

### Variables
The `ListGarbagePostsForAdmin` query has no variables.
### Return Type
Recall that executing the `ListGarbagePostsForAdmin` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGarbagePostsForAdminData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListGarbagePostsForAdmin`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGarbagePostsForAdmin } from '@dataconnect/generated';


// Call the `listGarbagePostsForAdmin()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGarbagePostsForAdmin();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGarbagePostsForAdmin(dataConnect);

console.log(data.garbagePosts);

// Or, you can use the `Promise` API.
listGarbagePostsForAdmin().then((response) => {
  const data = response.data;
  console.log(data.garbagePosts);
});
```

### Using `ListGarbagePostsForAdmin`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGarbagePostsForAdminRef } from '@dataconnect/generated';


// Call the `listGarbagePostsForAdminRef()` function to get a reference to the query.
const ref = listGarbagePostsForAdminRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGarbagePostsForAdminRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.garbagePosts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePosts);
});
```

## ListGarbagePlacesForAdmin
You can execute the `ListGarbagePlacesForAdmin` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listGarbagePlacesForAdmin(options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesForAdminData, undefined>;

interface ListGarbagePlacesForAdminRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListGarbagePlacesForAdminData, undefined>;
}
export const listGarbagePlacesForAdminRef: ListGarbagePlacesForAdminRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listGarbagePlacesForAdmin(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListGarbagePlacesForAdminData, undefined>;

interface ListGarbagePlacesForAdminRef {
  ...
  (dc: DataConnect): QueryRef<ListGarbagePlacesForAdminData, undefined>;
}
export const listGarbagePlacesForAdminRef: ListGarbagePlacesForAdminRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listGarbagePlacesForAdminRef:
```typescript
const name = listGarbagePlacesForAdminRef.operationName;
console.log(name);
```

### Variables
The `ListGarbagePlacesForAdmin` query has no variables.
### Return Type
Recall that executing the `ListGarbagePlacesForAdmin` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListGarbagePlacesForAdminData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListGarbagePlacesForAdmin`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listGarbagePlacesForAdmin } from '@dataconnect/generated';


// Call the `listGarbagePlacesForAdmin()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listGarbagePlacesForAdmin();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listGarbagePlacesForAdmin(dataConnect);

console.log(data.garbagePlaces);

// Or, you can use the `Promise` API.
listGarbagePlacesForAdmin().then((response) => {
  const data = response.data;
  console.log(data.garbagePlaces);
});
```

### Using `ListGarbagePlacesForAdmin`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listGarbagePlacesForAdminRef } from '@dataconnect/generated';


// Call the `listGarbagePlacesForAdminRef()` function to get a reference to the query.
const ref = listGarbagePlacesForAdminRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listGarbagePlacesForAdminRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.garbagePlaces);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlaces);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  lineUserId: string;
  displayName?: string | null;
  firebaseUid: string;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  lineUserId: ..., 
  displayName: ..., // optional
  firebaseUid: ..., 
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ lineUserId: ..., displayName: ..., firebaseUid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  lineUserId: ..., 
  displayName: ..., // optional
  firebaseUid: ..., 
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ lineUserId: ..., displayName: ..., firebaseUid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## CreateGarbageCategory
You can execute the `CreateGarbageCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGarbageCategory(vars: CreateGarbageCategoryVariables): MutationPromise<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;

interface CreateGarbageCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbageCategoryVariables): MutationRef<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;
}
export const createGarbageCategoryRef: CreateGarbageCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGarbageCategory(dc: DataConnect, vars: CreateGarbageCategoryVariables): MutationPromise<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;

interface CreateGarbageCategoryRef {
  ...
  (dc: DataConnect, vars: CreateGarbageCategoryVariables): MutationRef<CreateGarbageCategoryData, CreateGarbageCategoryVariables>;
}
export const createGarbageCategoryRef: CreateGarbageCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGarbageCategoryRef:
```typescript
const name = createGarbageCategoryRef.operationName;
console.log(name);
```

### Variables
The `CreateGarbageCategory` mutation requires an argument of type `CreateGarbageCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGarbageCategoryVariables {
  categoryName: string;
  description?: string | null;
}
```
### Return Type
Recall that executing the `CreateGarbageCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGarbageCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGarbageCategoryData {
  garbageCategory_insert: GarbageCategory_Key;
}
```
### Using `CreateGarbageCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGarbageCategory, CreateGarbageCategoryVariables } from '@dataconnect/generated';

// The `CreateGarbageCategory` mutation requires an argument of type `CreateGarbageCategoryVariables`:
const createGarbageCategoryVars: CreateGarbageCategoryVariables = {
  categoryName: ..., 
  description: ..., // optional
};

// Call the `createGarbageCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGarbageCategory(createGarbageCategoryVars);
// Variables can be defined inline as well.
const { data } = await createGarbageCategory({ categoryName: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGarbageCategory(dataConnect, createGarbageCategoryVars);

console.log(data.garbageCategory_insert);

// Or, you can use the `Promise` API.
createGarbageCategory(createGarbageCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.garbageCategory_insert);
});
```

### Using `CreateGarbageCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGarbageCategoryRef, CreateGarbageCategoryVariables } from '@dataconnect/generated';

// The `CreateGarbageCategory` mutation requires an argument of type `CreateGarbageCategoryVariables`:
const createGarbageCategoryVars: CreateGarbageCategoryVariables = {
  categoryName: ..., 
  description: ..., // optional
};

// Call the `createGarbageCategoryRef()` function to get a reference to the mutation.
const ref = createGarbageCategoryRef(createGarbageCategoryVars);
// Variables can be defined inline as well.
const ref = createGarbageCategoryRef({ categoryName: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGarbageCategoryRef(dataConnect, createGarbageCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbageCategory_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbageCategory_insert);
});
```

## CreateGarbagePost
You can execute the `CreateGarbagePost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGarbagePost(vars: CreateGarbagePostVariables): MutationPromise<CreateGarbagePostData, CreateGarbagePostVariables>;

interface CreateGarbagePostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbagePostVariables): MutationRef<CreateGarbagePostData, CreateGarbagePostVariables>;
}
export const createGarbagePostRef: CreateGarbagePostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGarbagePost(dc: DataConnect, vars: CreateGarbagePostVariables): MutationPromise<CreateGarbagePostData, CreateGarbagePostVariables>;

interface CreateGarbagePostRef {
  ...
  (dc: DataConnect, vars: CreateGarbagePostVariables): MutationRef<CreateGarbagePostData, CreateGarbagePostVariables>;
}
export const createGarbagePostRef: CreateGarbagePostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGarbagePostRef:
```typescript
const name = createGarbagePostRef.operationName;
console.log(name);
```

### Variables
The `CreateGarbagePost` mutation requires an argument of type `CreateGarbagePostVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateGarbagePost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGarbagePostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGarbagePostData {
  garbagePost_insert: GarbagePost_Key;
}
```
### Using `CreateGarbagePost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGarbagePost, CreateGarbagePostVariables } from '@dataconnect/generated';

// The `CreateGarbagePost` mutation requires an argument of type `CreateGarbagePostVariables`:
const createGarbagePostVars: CreateGarbagePostVariables = {
  userId: ..., 
  photoUrl: ..., // optional
  latitude: ..., 
  longitude: ..., 
  comment: ..., // optional
  garbageSize: ..., // optional
  hazardous: ..., // optional
  aiResult: ..., // optional
};

// Call the `createGarbagePost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGarbagePost(createGarbagePostVars);
// Variables can be defined inline as well.
const { data } = await createGarbagePost({ userId: ..., photoUrl: ..., latitude: ..., longitude: ..., comment: ..., garbageSize: ..., hazardous: ..., aiResult: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGarbagePost(dataConnect, createGarbagePostVars);

console.log(data.garbagePost_insert);

// Or, you can use the `Promise` API.
createGarbagePost(createGarbagePostVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_insert);
});
```

### Using `CreateGarbagePost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGarbagePostRef, CreateGarbagePostVariables } from '@dataconnect/generated';

// The `CreateGarbagePost` mutation requires an argument of type `CreateGarbagePostVariables`:
const createGarbagePostVars: CreateGarbagePostVariables = {
  userId: ..., 
  photoUrl: ..., // optional
  latitude: ..., 
  longitude: ..., 
  comment: ..., // optional
  garbageSize: ..., // optional
  hazardous: ..., // optional
  aiResult: ..., // optional
};

// Call the `createGarbagePostRef()` function to get a reference to the mutation.
const ref = createGarbagePostRef(createGarbagePostVars);
// Variables can be defined inline as well.
const ref = createGarbagePostRef({ userId: ..., photoUrl: ..., latitude: ..., longitude: ..., comment: ..., garbageSize: ..., hazardous: ..., aiResult: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGarbagePostRef(dataConnect, createGarbagePostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePost_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_insert);
});
```

## DeleteGarbagePost
You can execute the `DeleteGarbagePost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteGarbagePost(vars: DeleteGarbagePostVariables): MutationPromise<DeleteGarbagePostData, DeleteGarbagePostVariables>;

interface DeleteGarbagePostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGarbagePostVariables): MutationRef<DeleteGarbagePostData, DeleteGarbagePostVariables>;
}
export const deleteGarbagePostRef: DeleteGarbagePostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteGarbagePost(dc: DataConnect, vars: DeleteGarbagePostVariables): MutationPromise<DeleteGarbagePostData, DeleteGarbagePostVariables>;

interface DeleteGarbagePostRef {
  ...
  (dc: DataConnect, vars: DeleteGarbagePostVariables): MutationRef<DeleteGarbagePostData, DeleteGarbagePostVariables>;
}
export const deleteGarbagePostRef: DeleteGarbagePostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteGarbagePostRef:
```typescript
const name = deleteGarbagePostRef.operationName;
console.log(name);
```

### Variables
The `DeleteGarbagePost` mutation requires an argument of type `DeleteGarbagePostVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteGarbagePostVariables {
  postId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteGarbagePost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteGarbagePostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteGarbagePostData {
  notification_deleteMany: number;
  garbagePost_delete?: GarbagePost_Key | null;
}
```
### Using `DeleteGarbagePost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteGarbagePost, DeleteGarbagePostVariables } from '@dataconnect/generated';

// The `DeleteGarbagePost` mutation requires an argument of type `DeleteGarbagePostVariables`:
const deleteGarbagePostVars: DeleteGarbagePostVariables = {
  postId: ..., 
};

// Call the `deleteGarbagePost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteGarbagePost(deleteGarbagePostVars);
// Variables can be defined inline as well.
const { data } = await deleteGarbagePost({ postId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteGarbagePost(dataConnect, deleteGarbagePostVars);

console.log(data.notification_deleteMany);
console.log(data.garbagePost_delete);

// Or, you can use the `Promise` API.
deleteGarbagePost(deleteGarbagePostVars).then((response) => {
  const data = response.data;
  console.log(data.notification_deleteMany);
  console.log(data.garbagePost_delete);
});
```

### Using `DeleteGarbagePost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteGarbagePostRef, DeleteGarbagePostVariables } from '@dataconnect/generated';

// The `DeleteGarbagePost` mutation requires an argument of type `DeleteGarbagePostVariables`:
const deleteGarbagePostVars: DeleteGarbagePostVariables = {
  postId: ..., 
};

// Call the `deleteGarbagePostRef()` function to get a reference to the mutation.
const ref = deleteGarbagePostRef(deleteGarbagePostVars);
// Variables can be defined inline as well.
const ref = deleteGarbagePostRef({ postId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteGarbagePostRef(dataConnect, deleteGarbagePostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_deleteMany);
console.log(data.garbagePost_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_deleteMany);
  console.log(data.garbagePost_delete);
});
```

## MarkGarbagePostCollected
You can execute the `MarkGarbagePostCollected` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markGarbagePostCollected(vars: MarkGarbagePostCollectedVariables): MutationPromise<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;

interface MarkGarbagePostCollectedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostCollectedVariables): MutationRef<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;
}
export const markGarbagePostCollectedRef: MarkGarbagePostCollectedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markGarbagePostCollected(dc: DataConnect, vars: MarkGarbagePostCollectedVariables): MutationPromise<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;

interface MarkGarbagePostCollectedRef {
  ...
  (dc: DataConnect, vars: MarkGarbagePostCollectedVariables): MutationRef<MarkGarbagePostCollectedData, MarkGarbagePostCollectedVariables>;
}
export const markGarbagePostCollectedRef: MarkGarbagePostCollectedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markGarbagePostCollectedRef:
```typescript
const name = markGarbagePostCollectedRef.operationName;
console.log(name);
```

### Variables
The `MarkGarbagePostCollected` mutation requires an argument of type `MarkGarbagePostCollectedVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkGarbagePostCollectedVariables {
  postId: UUIDString;
  collectorId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkGarbagePostCollected` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkGarbagePostCollectedData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkGarbagePostCollectedData {
  garbagePost_update?: GarbagePost_Key | null;
  notification_insert: Notification_Key;
}
```
### Using `MarkGarbagePostCollected`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostCollected, MarkGarbagePostCollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePostCollected` mutation requires an argument of type `MarkGarbagePostCollectedVariables`:
const markGarbagePostCollectedVars: MarkGarbagePostCollectedVariables = {
  postId: ..., 
  collectorId: ..., 
};

// Call the `markGarbagePostCollected()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markGarbagePostCollected(markGarbagePostCollectedVars);
// Variables can be defined inline as well.
const { data } = await markGarbagePostCollected({ postId: ..., collectorId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markGarbagePostCollected(dataConnect, markGarbagePostCollectedVars);

console.log(data.garbagePost_update);
console.log(data.notification_insert);

// Or, you can use the `Promise` API.
markGarbagePostCollected(markGarbagePostCollectedVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
  console.log(data.notification_insert);
});
```

### Using `MarkGarbagePostCollected`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostCollectedRef, MarkGarbagePostCollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePostCollected` mutation requires an argument of type `MarkGarbagePostCollectedVariables`:
const markGarbagePostCollectedVars: MarkGarbagePostCollectedVariables = {
  postId: ..., 
  collectorId: ..., 
};

// Call the `markGarbagePostCollectedRef()` function to get a reference to the mutation.
const ref = markGarbagePostCollectedRef(markGarbagePostCollectedVars);
// Variables can be defined inline as well.
const ref = markGarbagePostCollectedRef({ postId: ..., collectorId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markGarbagePostCollectedRef(dataConnect, markGarbagePostCollectedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePost_update);
console.log(data.notification_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
  console.log(data.notification_insert);
});
```

## MarkGarbagePostUncollected
You can execute the `MarkGarbagePostUncollected` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markGarbagePostUncollected(vars: MarkGarbagePostUncollectedVariables): MutationPromise<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;

interface MarkGarbagePostUncollectedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostUncollectedVariables): MutationRef<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;
}
export const markGarbagePostUncollectedRef: MarkGarbagePostUncollectedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markGarbagePostUncollected(dc: DataConnect, vars: MarkGarbagePostUncollectedVariables): MutationPromise<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;

interface MarkGarbagePostUncollectedRef {
  ...
  (dc: DataConnect, vars: MarkGarbagePostUncollectedVariables): MutationRef<MarkGarbagePostUncollectedData, MarkGarbagePostUncollectedVariables>;
}
export const markGarbagePostUncollectedRef: MarkGarbagePostUncollectedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markGarbagePostUncollectedRef:
```typescript
const name = markGarbagePostUncollectedRef.operationName;
console.log(name);
```

### Variables
The `MarkGarbagePostUncollected` mutation requires an argument of type `MarkGarbagePostUncollectedVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkGarbagePostUncollectedVariables {
  postId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkGarbagePostUncollected` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkGarbagePostUncollectedData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkGarbagePostUncollectedData {
  garbagePost_update?: GarbagePost_Key | null;
}
```
### Using `MarkGarbagePostUncollected`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostUncollected, MarkGarbagePostUncollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePostUncollected` mutation requires an argument of type `MarkGarbagePostUncollectedVariables`:
const markGarbagePostUncollectedVars: MarkGarbagePostUncollectedVariables = {
  postId: ..., 
};

// Call the `markGarbagePostUncollected()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markGarbagePostUncollected(markGarbagePostUncollectedVars);
// Variables can be defined inline as well.
const { data } = await markGarbagePostUncollected({ postId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markGarbagePostUncollected(dataConnect, markGarbagePostUncollectedVars);

console.log(data.garbagePost_update);

// Or, you can use the `Promise` API.
markGarbagePostUncollected(markGarbagePostUncollectedVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
});
```

### Using `MarkGarbagePostUncollected`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostUncollectedRef, MarkGarbagePostUncollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePostUncollected` mutation requires an argument of type `MarkGarbagePostUncollectedVariables`:
const markGarbagePostUncollectedVars: MarkGarbagePostUncollectedVariables = {
  postId: ..., 
};

// Call the `markGarbagePostUncollectedRef()` function to get a reference to the mutation.
const ref = markGarbagePostUncollectedRef(markGarbagePostUncollectedVars);
// Variables can be defined inline as well.
const ref = markGarbagePostUncollectedRef({ postId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markGarbagePostUncollectedRef(dataConnect, markGarbagePostUncollectedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePost_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
});
```

## MarkGarbagePostCollectedByUser
You can execute the `MarkGarbagePostCollectedByUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markGarbagePostCollectedByUser(vars: MarkGarbagePostCollectedByUserVariables): MutationPromise<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;

interface MarkGarbagePostCollectedByUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePostCollectedByUserVariables): MutationRef<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;
}
export const markGarbagePostCollectedByUserRef: MarkGarbagePostCollectedByUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markGarbagePostCollectedByUser(dc: DataConnect, vars: MarkGarbagePostCollectedByUserVariables): MutationPromise<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;

interface MarkGarbagePostCollectedByUserRef {
  ...
  (dc: DataConnect, vars: MarkGarbagePostCollectedByUserVariables): MutationRef<MarkGarbagePostCollectedByUserData, MarkGarbagePostCollectedByUserVariables>;
}
export const markGarbagePostCollectedByUserRef: MarkGarbagePostCollectedByUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markGarbagePostCollectedByUserRef:
```typescript
const name = markGarbagePostCollectedByUserRef.operationName;
console.log(name);
```

### Variables
The `MarkGarbagePostCollectedByUser` mutation requires an argument of type `MarkGarbagePostCollectedByUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkGarbagePostCollectedByUserVariables {
  postId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkGarbagePostCollectedByUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkGarbagePostCollectedByUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkGarbagePostCollectedByUserData {
  garbagePost_update?: GarbagePost_Key | null;
  notification_insert: Notification_Key;
}
```
### Using `MarkGarbagePostCollectedByUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostCollectedByUser, MarkGarbagePostCollectedByUserVariables } from '@dataconnect/generated';

// The `MarkGarbagePostCollectedByUser` mutation requires an argument of type `MarkGarbagePostCollectedByUserVariables`:
const markGarbagePostCollectedByUserVars: MarkGarbagePostCollectedByUserVariables = {
  postId: ..., 
};

// Call the `markGarbagePostCollectedByUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markGarbagePostCollectedByUser(markGarbagePostCollectedByUserVars);
// Variables can be defined inline as well.
const { data } = await markGarbagePostCollectedByUser({ postId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markGarbagePostCollectedByUser(dataConnect, markGarbagePostCollectedByUserVars);

console.log(data.garbagePost_update);
console.log(data.notification_insert);

// Or, you can use the `Promise` API.
markGarbagePostCollectedByUser(markGarbagePostCollectedByUserVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
  console.log(data.notification_insert);
});
```

### Using `MarkGarbagePostCollectedByUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markGarbagePostCollectedByUserRef, MarkGarbagePostCollectedByUserVariables } from '@dataconnect/generated';

// The `MarkGarbagePostCollectedByUser` mutation requires an argument of type `MarkGarbagePostCollectedByUserVariables`:
const markGarbagePostCollectedByUserVars: MarkGarbagePostCollectedByUserVariables = {
  postId: ..., 
};

// Call the `markGarbagePostCollectedByUserRef()` function to get a reference to the mutation.
const ref = markGarbagePostCollectedByUserRef(markGarbagePostCollectedByUserVars);
// Variables can be defined inline as well.
const ref = markGarbagePostCollectedByUserRef({ postId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markGarbagePostCollectedByUserRef(dataConnect, markGarbagePostCollectedByUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePost_update);
console.log(data.notification_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePost_update);
  console.log(data.notification_insert);
});
```

## CreateGarbagePlace
You can execute the `CreateGarbagePlace` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGarbagePlace(vars: CreateGarbagePlaceVariables): MutationPromise<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;

interface CreateGarbagePlaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGarbagePlaceVariables): MutationRef<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;
}
export const createGarbagePlaceRef: CreateGarbagePlaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGarbagePlace(dc: DataConnect, vars: CreateGarbagePlaceVariables): MutationPromise<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;

interface CreateGarbagePlaceRef {
  ...
  (dc: DataConnect, vars: CreateGarbagePlaceVariables): MutationRef<CreateGarbagePlaceData, CreateGarbagePlaceVariables>;
}
export const createGarbagePlaceRef: CreateGarbagePlaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGarbagePlaceRef:
```typescript
const name = createGarbagePlaceRef.operationName;
console.log(name);
```

### Variables
The `CreateGarbagePlace` mutation requires an argument of type `CreateGarbagePlaceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGarbagePlaceVariables {
  photoUrl: string;
  latitude: number;
  longitude: number;
  placeName: string;
  designatedLatitude: number;
  designatedLongitude: number;
  note?: string | null;
}
```
### Return Type
Recall that executing the `CreateGarbagePlace` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGarbagePlaceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGarbagePlaceData {
  garbagePlace_insert: GarbagePlace_Key;
}
```
### Using `CreateGarbagePlace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGarbagePlace, CreateGarbagePlaceVariables } from '@dataconnect/generated';

// The `CreateGarbagePlace` mutation requires an argument of type `CreateGarbagePlaceVariables`:
const createGarbagePlaceVars: CreateGarbagePlaceVariables = {
  photoUrl: ..., 
  latitude: ..., 
  longitude: ..., 
  placeName: ..., 
  designatedLatitude: ..., 
  designatedLongitude: ..., 
  note: ..., // optional
};

// Call the `createGarbagePlace()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGarbagePlace(createGarbagePlaceVars);
// Variables can be defined inline as well.
const { data } = await createGarbagePlace({ photoUrl: ..., latitude: ..., longitude: ..., placeName: ..., designatedLatitude: ..., designatedLongitude: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGarbagePlace(dataConnect, createGarbagePlaceVars);

console.log(data.garbagePlace_insert);

// Or, you can use the `Promise` API.
createGarbagePlace(createGarbagePlaceVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_insert);
});
```

### Using `CreateGarbagePlace`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGarbagePlaceRef, CreateGarbagePlaceVariables } from '@dataconnect/generated';

// The `CreateGarbagePlace` mutation requires an argument of type `CreateGarbagePlaceVariables`:
const createGarbagePlaceVars: CreateGarbagePlaceVariables = {
  photoUrl: ..., 
  latitude: ..., 
  longitude: ..., 
  placeName: ..., 
  designatedLatitude: ..., 
  designatedLongitude: ..., 
  note: ..., // optional
};

// Call the `createGarbagePlaceRef()` function to get a reference to the mutation.
const ref = createGarbagePlaceRef(createGarbagePlaceVars);
// Variables can be defined inline as well.
const ref = createGarbagePlaceRef({ photoUrl: ..., latitude: ..., longitude: ..., placeName: ..., designatedLatitude: ..., designatedLongitude: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGarbagePlaceRef(dataConnect, createGarbagePlaceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePlace_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_insert);
});
```

## DeleteGarbagePlace
You can execute the `DeleteGarbagePlace` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteGarbagePlace(vars: DeleteGarbagePlaceVariables): MutationPromise<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;

interface DeleteGarbagePlaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGarbagePlaceVariables): MutationRef<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;
}
export const deleteGarbagePlaceRef: DeleteGarbagePlaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteGarbagePlace(dc: DataConnect, vars: DeleteGarbagePlaceVariables): MutationPromise<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;

interface DeleteGarbagePlaceRef {
  ...
  (dc: DataConnect, vars: DeleteGarbagePlaceVariables): MutationRef<DeleteGarbagePlaceData, DeleteGarbagePlaceVariables>;
}
export const deleteGarbagePlaceRef: DeleteGarbagePlaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteGarbagePlaceRef:
```typescript
const name = deleteGarbagePlaceRef.operationName;
console.log(name);
```

### Variables
The `DeleteGarbagePlace` mutation requires an argument of type `DeleteGarbagePlaceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteGarbagePlaceVariables {
  garbagePlaceId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteGarbagePlace` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteGarbagePlaceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteGarbagePlaceData {
  garbagePlace_delete?: GarbagePlace_Key | null;
}
```
### Using `DeleteGarbagePlace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteGarbagePlace, DeleteGarbagePlaceVariables } from '@dataconnect/generated';

// The `DeleteGarbagePlace` mutation requires an argument of type `DeleteGarbagePlaceVariables`:
const deleteGarbagePlaceVars: DeleteGarbagePlaceVariables = {
  garbagePlaceId: ..., 
};

// Call the `deleteGarbagePlace()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteGarbagePlace(deleteGarbagePlaceVars);
// Variables can be defined inline as well.
const { data } = await deleteGarbagePlace({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteGarbagePlace(dataConnect, deleteGarbagePlaceVars);

console.log(data.garbagePlace_delete);

// Or, you can use the `Promise` API.
deleteGarbagePlace(deleteGarbagePlaceVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_delete);
});
```

### Using `DeleteGarbagePlace`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteGarbagePlaceRef, DeleteGarbagePlaceVariables } from '@dataconnect/generated';

// The `DeleteGarbagePlace` mutation requires an argument of type `DeleteGarbagePlaceVariables`:
const deleteGarbagePlaceVars: DeleteGarbagePlaceVariables = {
  garbagePlaceId: ..., 
};

// Call the `deleteGarbagePlaceRef()` function to get a reference to the mutation.
const ref = deleteGarbagePlaceRef(deleteGarbagePlaceVars);
// Variables can be defined inline as well.
const ref = deleteGarbagePlaceRef({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteGarbagePlaceRef(dataConnect, deleteGarbagePlaceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePlace_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_delete);
});
```

## MarkGarbagePlaceCollected
You can execute the `MarkGarbagePlaceCollected` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markGarbagePlaceCollected(vars: MarkGarbagePlaceCollectedVariables): MutationPromise<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;

interface MarkGarbagePlaceCollectedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePlaceCollectedVariables): MutationRef<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;
}
export const markGarbagePlaceCollectedRef: MarkGarbagePlaceCollectedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markGarbagePlaceCollected(dc: DataConnect, vars: MarkGarbagePlaceCollectedVariables): MutationPromise<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;

interface MarkGarbagePlaceCollectedRef {
  ...
  (dc: DataConnect, vars: MarkGarbagePlaceCollectedVariables): MutationRef<MarkGarbagePlaceCollectedData, MarkGarbagePlaceCollectedVariables>;
}
export const markGarbagePlaceCollectedRef: MarkGarbagePlaceCollectedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markGarbagePlaceCollectedRef:
```typescript
const name = markGarbagePlaceCollectedRef.operationName;
console.log(name);
```

### Variables
The `MarkGarbagePlaceCollected` mutation requires an argument of type `MarkGarbagePlaceCollectedVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkGarbagePlaceCollectedVariables {
  garbagePlaceId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkGarbagePlaceCollected` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkGarbagePlaceCollectedData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkGarbagePlaceCollectedData {
  garbagePlace_update?: GarbagePlace_Key | null;
}
```
### Using `MarkGarbagePlaceCollected`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markGarbagePlaceCollected, MarkGarbagePlaceCollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePlaceCollected` mutation requires an argument of type `MarkGarbagePlaceCollectedVariables`:
const markGarbagePlaceCollectedVars: MarkGarbagePlaceCollectedVariables = {
  garbagePlaceId: ..., 
};

// Call the `markGarbagePlaceCollected()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markGarbagePlaceCollected(markGarbagePlaceCollectedVars);
// Variables can be defined inline as well.
const { data } = await markGarbagePlaceCollected({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markGarbagePlaceCollected(dataConnect, markGarbagePlaceCollectedVars);

console.log(data.garbagePlace_update);

// Or, you can use the `Promise` API.
markGarbagePlaceCollected(markGarbagePlaceCollectedVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_update);
});
```

### Using `MarkGarbagePlaceCollected`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markGarbagePlaceCollectedRef, MarkGarbagePlaceCollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePlaceCollected` mutation requires an argument of type `MarkGarbagePlaceCollectedVariables`:
const markGarbagePlaceCollectedVars: MarkGarbagePlaceCollectedVariables = {
  garbagePlaceId: ..., 
};

// Call the `markGarbagePlaceCollectedRef()` function to get a reference to the mutation.
const ref = markGarbagePlaceCollectedRef(markGarbagePlaceCollectedVars);
// Variables can be defined inline as well.
const ref = markGarbagePlaceCollectedRef({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markGarbagePlaceCollectedRef(dataConnect, markGarbagePlaceCollectedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePlace_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_update);
});
```

## MarkGarbagePlaceUncollected
You can execute the `MarkGarbagePlaceUncollected` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markGarbagePlaceUncollected(vars: MarkGarbagePlaceUncollectedVariables): MutationPromise<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;

interface MarkGarbagePlaceUncollectedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkGarbagePlaceUncollectedVariables): MutationRef<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;
}
export const markGarbagePlaceUncollectedRef: MarkGarbagePlaceUncollectedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markGarbagePlaceUncollected(dc: DataConnect, vars: MarkGarbagePlaceUncollectedVariables): MutationPromise<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;

interface MarkGarbagePlaceUncollectedRef {
  ...
  (dc: DataConnect, vars: MarkGarbagePlaceUncollectedVariables): MutationRef<MarkGarbagePlaceUncollectedData, MarkGarbagePlaceUncollectedVariables>;
}
export const markGarbagePlaceUncollectedRef: MarkGarbagePlaceUncollectedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markGarbagePlaceUncollectedRef:
```typescript
const name = markGarbagePlaceUncollectedRef.operationName;
console.log(name);
```

### Variables
The `MarkGarbagePlaceUncollected` mutation requires an argument of type `MarkGarbagePlaceUncollectedVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkGarbagePlaceUncollectedVariables {
  garbagePlaceId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkGarbagePlaceUncollected` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkGarbagePlaceUncollectedData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkGarbagePlaceUncollectedData {
  garbagePlace_update?: GarbagePlace_Key | null;
}
```
### Using `MarkGarbagePlaceUncollected`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markGarbagePlaceUncollected, MarkGarbagePlaceUncollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePlaceUncollected` mutation requires an argument of type `MarkGarbagePlaceUncollectedVariables`:
const markGarbagePlaceUncollectedVars: MarkGarbagePlaceUncollectedVariables = {
  garbagePlaceId: ..., 
};

// Call the `markGarbagePlaceUncollected()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markGarbagePlaceUncollected(markGarbagePlaceUncollectedVars);
// Variables can be defined inline as well.
const { data } = await markGarbagePlaceUncollected({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markGarbagePlaceUncollected(dataConnect, markGarbagePlaceUncollectedVars);

console.log(data.garbagePlace_update);

// Or, you can use the `Promise` API.
markGarbagePlaceUncollected(markGarbagePlaceUncollectedVars).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_update);
});
```

### Using `MarkGarbagePlaceUncollected`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markGarbagePlaceUncollectedRef, MarkGarbagePlaceUncollectedVariables } from '@dataconnect/generated';

// The `MarkGarbagePlaceUncollected` mutation requires an argument of type `MarkGarbagePlaceUncollectedVariables`:
const markGarbagePlaceUncollectedVars: MarkGarbagePlaceUncollectedVariables = {
  garbagePlaceId: ..., 
};

// Call the `markGarbagePlaceUncollectedRef()` function to get a reference to the mutation.
const ref = markGarbagePlaceUncollectedRef(markGarbagePlaceUncollectedVars);
// Variables can be defined inline as well.
const ref = markGarbagePlaceUncollectedRef({ garbagePlaceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markGarbagePlaceUncollectedRef(dataConnect, markGarbagePlaceUncollectedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.garbagePlace_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.garbagePlace_update);
});
```

## CreateAnnouncement
You can execute the `CreateAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAnnouncement(vars: CreateAnnouncementVariables): MutationPromise<CreateAnnouncementData, CreateAnnouncementVariables>;

interface CreateAnnouncementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAnnouncementVariables): MutationRef<CreateAnnouncementData, CreateAnnouncementVariables>;
}
export const createAnnouncementRef: CreateAnnouncementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAnnouncement(dc: DataConnect, vars: CreateAnnouncementVariables): MutationPromise<CreateAnnouncementData, CreateAnnouncementVariables>;

interface CreateAnnouncementRef {
  ...
  (dc: DataConnect, vars: CreateAnnouncementVariables): MutationRef<CreateAnnouncementData, CreateAnnouncementVariables>;
}
export const createAnnouncementRef: CreateAnnouncementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAnnouncementRef:
```typescript
const name = createAnnouncementRef.operationName;
console.log(name);
```

### Variables
The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAnnouncementVariables {
  title: string;
  body: string;
  announcementType: string;
  publishFrom?: TimestampString | null;
  publishedUntil?: TimestampString | null;
  sourcePostId?: UUIDString | null;
  sourcePhotoUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAnnouncementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAnnouncementData {
  announcement_insert: Announcement_Key;
}
```
### Using `CreateAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAnnouncement, CreateAnnouncementVariables } from '@dataconnect/generated';

// The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`:
const createAnnouncementVars: CreateAnnouncementVariables = {
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `createAnnouncement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAnnouncement(createAnnouncementVars);
// Variables can be defined inline as well.
const { data } = await createAnnouncement({ title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAnnouncement(dataConnect, createAnnouncementVars);

console.log(data.announcement_insert);

// Or, you can use the `Promise` API.
createAnnouncement(createAnnouncementVars).then((response) => {
  const data = response.data;
  console.log(data.announcement_insert);
});
```

### Using `CreateAnnouncement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAnnouncementRef, CreateAnnouncementVariables } from '@dataconnect/generated';

// The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`:
const createAnnouncementVars: CreateAnnouncementVariables = {
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `createAnnouncementRef()` function to get a reference to the mutation.
const ref = createAnnouncementRef(createAnnouncementVars);
// Variables can be defined inline as well.
const ref = createAnnouncementRef({ title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAnnouncementRef(dataConnect, createAnnouncementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.announcement_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.announcement_insert);
});
```

## UpdateAnnouncement
You can execute the `UpdateAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateAnnouncement(vars: UpdateAnnouncementVariables): MutationPromise<UpdateAnnouncementData, UpdateAnnouncementVariables>;

interface UpdateAnnouncementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAnnouncementVariables): MutationRef<UpdateAnnouncementData, UpdateAnnouncementVariables>;
}
export const updateAnnouncementRef: UpdateAnnouncementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAnnouncement(dc: DataConnect, vars: UpdateAnnouncementVariables): MutationPromise<UpdateAnnouncementData, UpdateAnnouncementVariables>;

interface UpdateAnnouncementRef {
  ...
  (dc: DataConnect, vars: UpdateAnnouncementVariables): MutationRef<UpdateAnnouncementData, UpdateAnnouncementVariables>;
}
export const updateAnnouncementRef: UpdateAnnouncementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAnnouncementRef:
```typescript
const name = updateAnnouncementRef.operationName;
console.log(name);
```

### Variables
The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `UpdateAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAnnouncementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAnnouncementData {
  announcement_update?: Announcement_Key | null;
}
```
### Using `UpdateAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAnnouncement, UpdateAnnouncementVariables } from '@dataconnect/generated';

// The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`:
const updateAnnouncementVars: UpdateAnnouncementVariables = {
  announcementId: ..., 
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `updateAnnouncement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAnnouncement(updateAnnouncementVars);
// Variables can be defined inline as well.
const { data } = await updateAnnouncement({ announcementId: ..., title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAnnouncement(dataConnect, updateAnnouncementVars);

console.log(data.announcement_update);

// Or, you can use the `Promise` API.
updateAnnouncement(updateAnnouncementVars).then((response) => {
  const data = response.data;
  console.log(data.announcement_update);
});
```

### Using `UpdateAnnouncement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAnnouncementRef, UpdateAnnouncementVariables } from '@dataconnect/generated';

// The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`:
const updateAnnouncementVars: UpdateAnnouncementVariables = {
  announcementId: ..., 
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `updateAnnouncementRef()` function to get a reference to the mutation.
const ref = updateAnnouncementRef(updateAnnouncementVars);
// Variables can be defined inline as well.
const ref = updateAnnouncementRef({ announcementId: ..., title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAnnouncementRef(dataConnect, updateAnnouncementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.announcement_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.announcement_update);
});
```

## DeleteAnnouncement
You can execute the `DeleteAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAnnouncement(vars: DeleteAnnouncementVariables): MutationPromise<DeleteAnnouncementData, DeleteAnnouncementVariables>;

interface DeleteAnnouncementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAnnouncementVariables): MutationRef<DeleteAnnouncementData, DeleteAnnouncementVariables>;
}
export const deleteAnnouncementRef: DeleteAnnouncementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAnnouncement(dc: DataConnect, vars: DeleteAnnouncementVariables): MutationPromise<DeleteAnnouncementData, DeleteAnnouncementVariables>;

interface DeleteAnnouncementRef {
  ...
  (dc: DataConnect, vars: DeleteAnnouncementVariables): MutationRef<DeleteAnnouncementData, DeleteAnnouncementVariables>;
}
export const deleteAnnouncementRef: DeleteAnnouncementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAnnouncementRef:
```typescript
const name = deleteAnnouncementRef.operationName;
console.log(name);
```

### Variables
The `DeleteAnnouncement` mutation requires an argument of type `DeleteAnnouncementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAnnouncementVariables {
  announcementId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAnnouncementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAnnouncementData {
  announcement_delete?: Announcement_Key | null;
}
```
### Using `DeleteAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAnnouncement, DeleteAnnouncementVariables } from '@dataconnect/generated';

// The `DeleteAnnouncement` mutation requires an argument of type `DeleteAnnouncementVariables`:
const deleteAnnouncementVars: DeleteAnnouncementVariables = {
  announcementId: ..., 
};

// Call the `deleteAnnouncement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAnnouncement(deleteAnnouncementVars);
// Variables can be defined inline as well.
const { data } = await deleteAnnouncement({ announcementId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAnnouncement(dataConnect, deleteAnnouncementVars);

console.log(data.announcement_delete);

// Or, you can use the `Promise` API.
deleteAnnouncement(deleteAnnouncementVars).then((response) => {
  const data = response.data;
  console.log(data.announcement_delete);
});
```

### Using `DeleteAnnouncement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAnnouncementRef, DeleteAnnouncementVariables } from '@dataconnect/generated';

// The `DeleteAnnouncement` mutation requires an argument of type `DeleteAnnouncementVariables`:
const deleteAnnouncementVars: DeleteAnnouncementVariables = {
  announcementId: ..., 
};

// Call the `deleteAnnouncementRef()` function to get a reference to the mutation.
const ref = deleteAnnouncementRef(deleteAnnouncementVars);
// Variables can be defined inline as well.
const ref = deleteAnnouncementRef({ announcementId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAnnouncementRef(dataConnect, deleteAnnouncementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.announcement_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.announcement_delete);
});
```

