# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `announcements`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*AdminListAnnouncements*](#adminlistannouncements)
  - [*PublicListAnnouncements*](#publiclistannouncements)
  - [*AdminListHazardousUncollectedPosts*](#adminlisthazardousuncollectedposts)
- [**Mutations**](#mutations)
  - [*CreateAnnouncement*](#createannouncement)
  - [*UpdateAnnouncement*](#updateannouncement)
  - [*SetAnnouncementPublished*](#setannouncementpublished)
  - [*DeleteAnnouncement*](#deleteannouncement)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `announcements`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/announcements-generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/announcements-generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/announcements-generated';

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

Below are examples of how to use the `announcements` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## AdminListAnnouncements
You can execute the `AdminListAnnouncements` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
```typescript
adminListAnnouncements(options?: ExecuteQueryOptions): QueryPromise<AdminListAnnouncementsData, undefined>;

interface AdminListAnnouncementsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AdminListAnnouncementsData, undefined>;
}
export const adminListAnnouncementsRef: AdminListAnnouncementsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
adminListAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<AdminListAnnouncementsData, undefined>;

interface AdminListAnnouncementsRef {
  ...
  (dc: DataConnect): QueryRef<AdminListAnnouncementsData, undefined>;
}
export const adminListAnnouncementsRef: AdminListAnnouncementsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminListAnnouncementsRef:
```typescript
const name = adminListAnnouncementsRef.operationName;
console.log(name);
```

### Variables
The `AdminListAnnouncements` query has no variables.
### Return Type
Recall that executing the `AdminListAnnouncements` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminListAnnouncementsData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `AdminListAnnouncements`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminListAnnouncements } from '@dataconnect/announcements-generated';


// Call the `adminListAnnouncements()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminListAnnouncements();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminListAnnouncements(dataConnect);

console.log(data.announcements);

// Or, you can use the `Promise` API.
adminListAnnouncements().then((response) => {
  const data = response.data;
  console.log(data.announcements);
});
```

### Using `AdminListAnnouncements`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, adminListAnnouncementsRef } from '@dataconnect/announcements-generated';


// Call the `adminListAnnouncementsRef()` function to get a reference to the query.
const ref = adminListAnnouncementsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminListAnnouncementsRef(dataConnect);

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

## PublicListAnnouncements
You can execute the `PublicListAnnouncements` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
```typescript
publicListAnnouncements(options?: ExecuteQueryOptions): QueryPromise<PublicListAnnouncementsData, undefined>;

interface PublicListAnnouncementsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<PublicListAnnouncementsData, undefined>;
}
export const publicListAnnouncementsRef: PublicListAnnouncementsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
publicListAnnouncements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<PublicListAnnouncementsData, undefined>;

interface PublicListAnnouncementsRef {
  ...
  (dc: DataConnect): QueryRef<PublicListAnnouncementsData, undefined>;
}
export const publicListAnnouncementsRef: PublicListAnnouncementsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the publicListAnnouncementsRef:
```typescript
const name = publicListAnnouncementsRef.operationName;
console.log(name);
```

### Variables
The `PublicListAnnouncements` query has no variables.
### Return Type
Recall that executing the `PublicListAnnouncements` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `PublicListAnnouncementsData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `PublicListAnnouncements`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, publicListAnnouncements } from '@dataconnect/announcements-generated';


// Call the `publicListAnnouncements()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await publicListAnnouncements();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await publicListAnnouncements(dataConnect);

console.log(data.announcements);

// Or, you can use the `Promise` API.
publicListAnnouncements().then((response) => {
  const data = response.data;
  console.log(data.announcements);
});
```

### Using `PublicListAnnouncements`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, publicListAnnouncementsRef } from '@dataconnect/announcements-generated';


// Call the `publicListAnnouncementsRef()` function to get a reference to the query.
const ref = publicListAnnouncementsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = publicListAnnouncementsRef(dataConnect);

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

## AdminListHazardousUncollectedPosts
You can execute the `AdminListHazardousUncollectedPosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
```typescript
adminListHazardousUncollectedPosts(options?: ExecuteQueryOptions): QueryPromise<AdminListHazardousUncollectedPostsData, undefined>;

interface AdminListHazardousUncollectedPostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AdminListHazardousUncollectedPostsData, undefined>;
}
export const adminListHazardousUncollectedPostsRef: AdminListHazardousUncollectedPostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
adminListHazardousUncollectedPosts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<AdminListHazardousUncollectedPostsData, undefined>;

interface AdminListHazardousUncollectedPostsRef {
  ...
  (dc: DataConnect): QueryRef<AdminListHazardousUncollectedPostsData, undefined>;
}
export const adminListHazardousUncollectedPostsRef: AdminListHazardousUncollectedPostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminListHazardousUncollectedPostsRef:
```typescript
const name = adminListHazardousUncollectedPostsRef.operationName;
console.log(name);
```

### Variables
The `AdminListHazardousUncollectedPosts` query has no variables.
### Return Type
Recall that executing the `AdminListHazardousUncollectedPosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminListHazardousUncollectedPostsData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminListHazardousUncollectedPostsData {
  garbagePosts: ({
    postId: UUIDString;
    photoUrl?: string | null;
    postedAt: TimestampString;
    comment?: string | null;
  } & GarbagePost_Key)[];
}
```
### Using `AdminListHazardousUncollectedPosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminListHazardousUncollectedPosts } from '@dataconnect/announcements-generated';


// Call the `adminListHazardousUncollectedPosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminListHazardousUncollectedPosts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminListHazardousUncollectedPosts(dataConnect);

console.log(data.garbagePosts);

// Or, you can use the `Promise` API.
adminListHazardousUncollectedPosts().then((response) => {
  const data = response.data;
  console.log(data.garbagePosts);
});
```

### Using `AdminListHazardousUncollectedPosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, adminListHazardousUncollectedPostsRef } from '@dataconnect/announcements-generated';


// Call the `adminListHazardousUncollectedPostsRef()` function to get a reference to the query.
const ref = adminListHazardousUncollectedPostsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminListHazardousUncollectedPostsRef(dataConnect);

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

Below are examples of how to use the `announcements` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateAnnouncement
You can execute the `CreateAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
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
The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAnnouncementData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAnnouncementData {
  announcement_insert: Announcement_Key;
}
```
### Using `CreateAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAnnouncement, CreateAnnouncementVariables } from '@dataconnect/announcements-generated';

// The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`:
const createAnnouncementVars: CreateAnnouncementVariables = {
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  isPublished: ..., // optional
  externalUrl: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `createAnnouncement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAnnouncement(createAnnouncementVars);
// Variables can be defined inline as well.
const { data } = await createAnnouncement({ title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., isPublished: ..., externalUrl: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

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
import { connectorConfig, createAnnouncementRef, CreateAnnouncementVariables } from '@dataconnect/announcements-generated';

// The `CreateAnnouncement` mutation requires an argument of type `CreateAnnouncementVariables`:
const createAnnouncementVars: CreateAnnouncementVariables = {
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  isPublished: ..., // optional
  externalUrl: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `createAnnouncementRef()` function to get a reference to the mutation.
const ref = createAnnouncementRef(createAnnouncementVars);
// Variables can be defined inline as well.
const ref = createAnnouncementRef({ title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., isPublished: ..., externalUrl: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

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
You can execute the `UpdateAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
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
The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `UpdateAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAnnouncementData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAnnouncementData {
  announcement_update?: Announcement_Key | null;
}
```
### Using `UpdateAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAnnouncement, UpdateAnnouncementVariables } from '@dataconnect/announcements-generated';

// The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`:
const updateAnnouncementVars: UpdateAnnouncementVariables = {
  announcementId: ..., 
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  externalUrl: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `updateAnnouncement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAnnouncement(updateAnnouncementVars);
// Variables can be defined inline as well.
const { data } = await updateAnnouncement({ announcementId: ..., title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., externalUrl: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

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
import { connectorConfig, updateAnnouncementRef, UpdateAnnouncementVariables } from '@dataconnect/announcements-generated';

// The `UpdateAnnouncement` mutation requires an argument of type `UpdateAnnouncementVariables`:
const updateAnnouncementVars: UpdateAnnouncementVariables = {
  announcementId: ..., 
  title: ..., 
  body: ..., 
  announcementType: ..., 
  publishFrom: ..., // optional
  publishedUntil: ..., // optional
  externalUrl: ..., // optional
  sourcePostId: ..., // optional
  sourcePhotoUrl: ..., // optional
};

// Call the `updateAnnouncementRef()` function to get a reference to the mutation.
const ref = updateAnnouncementRef(updateAnnouncementVars);
// Variables can be defined inline as well.
const ref = updateAnnouncementRef({ announcementId: ..., title: ..., body: ..., announcementType: ..., publishFrom: ..., publishedUntil: ..., externalUrl: ..., sourcePostId: ..., sourcePhotoUrl: ..., });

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

## SetAnnouncementPublished
You can execute the `SetAnnouncementPublished` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
```typescript
setAnnouncementPublished(vars: SetAnnouncementPublishedVariables): MutationPromise<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;

interface SetAnnouncementPublishedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetAnnouncementPublishedVariables): MutationRef<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;
}
export const setAnnouncementPublishedRef: SetAnnouncementPublishedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
setAnnouncementPublished(dc: DataConnect, vars: SetAnnouncementPublishedVariables): MutationPromise<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;

interface SetAnnouncementPublishedRef {
  ...
  (dc: DataConnect, vars: SetAnnouncementPublishedVariables): MutationRef<SetAnnouncementPublishedData, SetAnnouncementPublishedVariables>;
}
export const setAnnouncementPublishedRef: SetAnnouncementPublishedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the setAnnouncementPublishedRef:
```typescript
const name = setAnnouncementPublishedRef.operationName;
console.log(name);
```

### Variables
The `SetAnnouncementPublished` mutation requires an argument of type `SetAnnouncementPublishedVariables`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SetAnnouncementPublishedVariables {
  announcementId: UUIDString;
  isPublished: boolean;
}
```
### Return Type
Recall that executing the `SetAnnouncementPublished` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SetAnnouncementPublishedData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SetAnnouncementPublishedData {
  announcement_update?: Announcement_Key | null;
}
```
### Using `SetAnnouncementPublished`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, setAnnouncementPublished, SetAnnouncementPublishedVariables } from '@dataconnect/announcements-generated';

// The `SetAnnouncementPublished` mutation requires an argument of type `SetAnnouncementPublishedVariables`:
const setAnnouncementPublishedVars: SetAnnouncementPublishedVariables = {
  announcementId: ..., 
  isPublished: ..., 
};

// Call the `setAnnouncementPublished()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await setAnnouncementPublished(setAnnouncementPublishedVars);
// Variables can be defined inline as well.
const { data } = await setAnnouncementPublished({ announcementId: ..., isPublished: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await setAnnouncementPublished(dataConnect, setAnnouncementPublishedVars);

console.log(data.announcement_update);

// Or, you can use the `Promise` API.
setAnnouncementPublished(setAnnouncementPublishedVars).then((response) => {
  const data = response.data;
  console.log(data.announcement_update);
});
```

### Using `SetAnnouncementPublished`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, setAnnouncementPublishedRef, SetAnnouncementPublishedVariables } from '@dataconnect/announcements-generated';

// The `SetAnnouncementPublished` mutation requires an argument of type `SetAnnouncementPublishedVariables`:
const setAnnouncementPublishedVars: SetAnnouncementPublishedVariables = {
  announcementId: ..., 
  isPublished: ..., 
};

// Call the `setAnnouncementPublishedRef()` function to get a reference to the mutation.
const ref = setAnnouncementPublishedRef(setAnnouncementPublishedVars);
// Variables can be defined inline as well.
const ref = setAnnouncementPublishedRef({ announcementId: ..., isPublished: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = setAnnouncementPublishedRef(dataConnect, setAnnouncementPublishedVars);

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
You can execute the `DeleteAnnouncement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-announcements/index.d.ts](./index.d.ts):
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
The `DeleteAnnouncement` mutation requires an argument of type `DeleteAnnouncementVariables`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAnnouncementVariables {
  announcementId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAnnouncement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAnnouncementData`, which is defined in [dataconnect-announcements/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAnnouncementData {
  announcement_delete?: Announcement_Key | null;
}
```
### Using `DeleteAnnouncement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAnnouncement, DeleteAnnouncementVariables } from '@dataconnect/announcements-generated';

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
import { connectorConfig, deleteAnnouncementRef, DeleteAnnouncementVariables } from '@dataconnect/announcements-generated';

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

