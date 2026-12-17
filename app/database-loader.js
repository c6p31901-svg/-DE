import {
    fetchGarbagePosts,
    fetchMyNotifications,
    markPostCollected,
    initializeMapAuth,
    subscribeMapAuth,
    logoutMapUser
} from "./database.js";

window.fetchGarbagePosts = fetchGarbagePosts;
window.fetchMyNotifications = fetchMyNotifications;
window.markPostCollected = markPostCollected;

window.initializeMapAuth = initializeMapAuth;
window.subscribeMapAuth = subscribeMapAuth;
window.logoutMapUser = logoutMapUser;

import('./database.js').then(m => window.debugMapAuth = m.debugMapAuth);
