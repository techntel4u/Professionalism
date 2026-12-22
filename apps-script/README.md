# Switching on certificate checking

Learners get a credential ID (for example `CWC-PP-7K3F9Q`) when they finish the course. It's printed on the
certificate and the digital badge. To let employers check an ID, the course saves each completion to a Google Sheet,
and `verify.html` asks the sheet whether an ID is genuine.

This takes about 10 minutes and only needs doing once.

## 1. Add the script to the sheet

1. Open the Google Sheet **Course completions** in your college Google Drive. Digital Literacy in the Age of AI and the
   Professionalism Programme share this one sheet and one Web app URL. Each row says which course it is and which
   academic year (1 August to 31 July) it was recorded in.
2. Go to **Extensions > Apps Script**.
3. Delete anything in the editor, paste in everything from `Code.gs` in this folder, and click **Save**.

## 2. Publish it as a web app

1. Click **Deploy > New deployment**.
2. Next to "Select type", click the cog and choose **Web app**.
3. Set **Execute as** to **Me**, and **Who has access** to **Anyone within City of Wolverhampton College**.
   ("Anyone" lets employers outside the college check a certificate. They only ever see a name, course area and date.)
4. Click **Deploy**, allow the permissions Google asks for, and copy the **Web app URL**. It ends in `/exec`.

If "Anyone" isn't offered, your Google Workspace admin has blocked public web apps. Ask IT Services to allow it for
this script.

## 3. Tell the course about it

Paste the Web app URL into `js/config.js` as `credentialEndpoint`, for example:

```js
credentialEndpoint: "https://script.google.com/macros/s/AKfy.../exec",
```

Optional: add the college LinkedIn Page number as `linkedinOrgId`, so LinkedIn shows the college logo next to the
certificate. Marketing can find it in the Page's admin view (it's the number in the admin page address).

## Managing records

- Each completion adds one row to the first tab, including email and person code for tracking.
  The checking page never shows those.
- To withdraw a certificate, change its **Status** from `Valid` to `Revoked`.
- Learners who finished before checking was switched on are saved the next time they open their certificate.
- The sheet holds personal data about learners, some under 18. Keep it shared only with staff who need it,
  and follow the college's data retention policy.
