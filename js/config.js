"use strict";
/* Course settings. Edit these two values when the college's Google sign-in is set up.
   googleClientId: the OAuth client ID (type "Web application") from Google Cloud Console,
                   with https://techntel4u.github.io added as an authorised JavaScript origin.
   allowedDomain:  the college's Google Workspace domain for student accounts, without the @.
                   Leave it empty to accept any Google account.
   While googleClientId is empty, the course asks for the learner's name instead of signing in. */
var COURSE_CONFIG = {
  googleClientId: "",
  allowedDomain: ""
};
