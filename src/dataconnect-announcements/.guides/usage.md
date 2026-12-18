# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { adminListAnnouncements, publicListAnnouncements, createAnnouncement, updateAnnouncement, setAnnouncementPublished, deleteAnnouncement, adminListHazardousUncollectedPosts } from '@dataconnect/announcements-generated';


// Operation AdminListAnnouncements: 
const { data } = await AdminListAnnouncements(dataConnect);

// Operation PublicListAnnouncements: 
const { data } = await PublicListAnnouncements(dataConnect);

// Operation CreateAnnouncement:  For variables, look at type CreateAnnouncementVars in ../index.d.ts
const { data } = await CreateAnnouncement(dataConnect, createAnnouncementVars);

// Operation UpdateAnnouncement:  For variables, look at type UpdateAnnouncementVars in ../index.d.ts
const { data } = await UpdateAnnouncement(dataConnect, updateAnnouncementVars);

// Operation SetAnnouncementPublished:  For variables, look at type SetAnnouncementPublishedVars in ../index.d.ts
const { data } = await SetAnnouncementPublished(dataConnect, setAnnouncementPublishedVars);

// Operation DeleteAnnouncement:  For variables, look at type DeleteAnnouncementVars in ../index.d.ts
const { data } = await DeleteAnnouncement(dataConnect, deleteAnnouncementVars);

// Operation AdminListHazardousUncollectedPosts: 
const { data } = await AdminListHazardousUncollectedPosts(dataConnect);


```