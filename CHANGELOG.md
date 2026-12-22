# Release 1.0.44

e77a1fa update version in package.json to 1.0.44 (guseyn, Tue Dec 22 14:16:27 2026 +0400)
0e1e636 Answer HEAD requests like GET, without the body (guseyn, Tue Dec 22 14:16:24 2026 +0400)
f647671 emulateStreamForHttp1: a client gone mid-response doesn't crash the worker (guseyn, Tue Dec 22 14:16:24 2026 +0400)
9956db6 updateCacheVersionsInUrls: leave whole import-map keys unversioned (guseyn, Sun Dec 20 15:38:13 2026 +0400)
0b91e55 updateCacheVersionsInUrls: update inline module imports that have ?v= (guseyn, Sun Dec 20 15:26:15 2026 +0400)
5128e4f updateCacheVersionsInUrls: process each JS file once; skip import cycles (guseyn, Sun Dec 20 15:10:28 2026 +0400)
e06b0e4 Add hostRouter and tlsFilesForServername hooks; fix type check (guseyn, Mon Dec 14 11:11:26 2026 +0400)
db329f9 Serve .mjs as JavaScript (guseyn, Tue Oct 6 23:45:34 2026 +0400)
