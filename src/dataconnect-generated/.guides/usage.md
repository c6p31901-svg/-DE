# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, createGarbageCategory, createGarbagePost, deleteGarbagePost, markGarbagePostCollected, markGarbagePostUncollected, markGarbagePostCollectedByUser, createGarbagePlace, deleteGarbagePlace, markGarbagePlaceCollected } from '@dataconnect/generated';


// Operation CreateUser:  For variables, look at type CreateUserVars in ../index.d.ts
const { data } = await CreateUser(dataConnect, createUserVars);

// Operation CreateGarbageCategory:  For variables, look at type CreateGarbageCategoryVars in ../index.d.ts
const { data } = await CreateGarbageCategory(dataConnect, createGarbageCategoryVars);

// Operation CreateGarbagePost:  For variables, look at type CreateGarbagePostVars in ../index.d.ts
const { data } = await CreateGarbagePost(dataConnect, createGarbagePostVars);

// Operation DeleteGarbagePost:  For variables, look at type DeleteGarbagePostVars in ../index.d.ts
const { data } = await DeleteGarbagePost(dataConnect, deleteGarbagePostVars);

// Operation MarkGarbagePostCollected:  For variables, look at type MarkGarbagePostCollectedVars in ../index.d.ts
const { data } = await MarkGarbagePostCollected(dataConnect, markGarbagePostCollectedVars);

// Operation MarkGarbagePostUncollected:  For variables, look at type MarkGarbagePostUncollectedVars in ../index.d.ts
const { data } = await MarkGarbagePostUncollected(dataConnect, markGarbagePostUncollectedVars);

// Operation MarkGarbagePostCollectedByUser:  For variables, look at type MarkGarbagePostCollectedByUserVars in ../index.d.ts
const { data } = await MarkGarbagePostCollectedByUser(dataConnect, markGarbagePostCollectedByUserVars);

// Operation CreateGarbagePlace:  For variables, look at type CreateGarbagePlaceVars in ../index.d.ts
const { data } = await CreateGarbagePlace(dataConnect, createGarbagePlaceVars);

// Operation DeleteGarbagePlace:  For variables, look at type DeleteGarbagePlaceVars in ../index.d.ts
const { data } = await DeleteGarbagePlace(dataConnect, deleteGarbagePlaceVars);

// Operation MarkGarbagePlaceCollected:  For variables, look at type MarkGarbagePlaceCollectedVars in ../index.d.ts
const { data } = await MarkGarbagePlaceCollected(dataConnect, markGarbagePlaceCollectedVars);


```