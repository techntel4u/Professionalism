"use strict";
/* Course settings. Edit these two values when the college's Google sign-in is set up.
   googleClientId: the OAuth client ID (type "Web application") from Google Cloud Console,
                   with https://techntel4u.github.io added as an authorised JavaScript origin.
   allowedDomain:  the college's Google Workspace domain for student accounts, without the @.
                   Leave it empty to accept any Google account.
   While googleClientId is empty, the course asks for the learner's name instead of signing in. */
var COURSE_CONFIG = {
  googleClientId: "",
  allowedDomain: "",
  /* Completion record and badge checking (see apps-script/README.md).
     credentialEndpoint: the Web app URL of the Apps Script attached to the completions Google Sheet.
                         While empty, badges and certificates still work but can't be checked online.
     linkedinOrgId:      the number of the college's LinkedIn Page, so LinkedIn shows the college logo.
                         While empty, LinkedIn shows the college name as text. */
  credentialEndpoint: "",
  linkedinOrgId: "",
  siteUrl: "https://techntel4u.github.io/Professionalism-/"
};
