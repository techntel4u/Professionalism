"use strict";
/* Course settings. Edit these two values when the college's Google sign-in is set up.
   googleClientId: the OAuth client ID (type "Web application") from Google Cloud Console,
                   with https://techntel4u.github.io added as an authorised JavaScript origin.
   allowedDomain:  the college's Google Workspace domains, without the @. Separate several with commas.
                   Leave it empty to accept any Google account.
   signIn:         "test" means sign-in only appears when the address ends ?signin=test, so it can be tried
                   before learners see it. Change it to "on" when it works.
   While googleClientId is empty, the course asks for the learner's name instead of signing in. */
var COURSE_CONFIG = {
  googleClientId: "110867537581-3g7097qtvu5dudb68eo5ufnbpsr0892p.apps.googleusercontent.com",
  allowedDomain: "students.wolvcoll.ac.uk, wolvcoll.ac.uk",
  signIn: "test",
  /* Completion record and badge checking (see apps-script/README.md).
     credentialEndpoint: the Web app URL of the Apps Script attached to the completions Google Sheet.
                         While empty, badges and certificates still work but can't be checked online.
     linkedinOrgId:      the number of the college's LinkedIn Page, so LinkedIn shows the college logo.
                         While empty, LinkedIn shows the college name as text. */
  credentialEndpoint: "https://script.google.com/a/macros/wolvcoll.ac.uk/s/AKfycbwIpQKB6k-YK4u-yj54L1ltAOk-62Tc1_rtNjWAoyDjzvOY-S7M-j2aKXBnfM6KmjLw/exec",
  linkedinOrgId: "",
  siteUrl: "https://techntel4u.github.io/Professionalism-/"
};
