"use strict";
/* ================= DIGITAL BADGE =================
   Each learner who completes the course gets a credential ID (e.g. CWC-PP-7K3F9Q).
   The ID, name, course area, level and date are sent once to the college's completions
   Google Sheet (COURSE_CONFIG.credentialEndpoint), so anyone with the ID can check it on verify.html.
   The badge is a square image made in the browser. Learners can download it, share it from a phone,
   or add the certificate to LinkedIn. Sharing is optional. The badge shows only the learner's name. */
var Badge = (function(){
  var CFG = window.COURSE_CONFIG || {};
  var ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; /* no 0/O or 1/I */

  function newId(){
    var out = "", a = new Uint32Array(6);
    (window.crypto||window.msCrypto).getRandomValues(a);
    for(var i=0;i<6;i++) out += ALPHA[a[i] % ALPHA.length];
    return "CWC-PP-" + out;
  }
  function site(){ return CFG.siteUrl || (location.origin + location.pathname.replace(/[^/]*$/, "")); }
  function verifyUrl(){ return site() + "verify.html?id=" + encodeURIComponent(state.credentialId); }

  /* Save the completion record. The college script only lets in people signed in to a college Google account,
     so it opens as a page in a new tab (with a form, so no personal details go in the address). */
  function completionData(){
    var s = sector() || {}, d = {
      action:"record", id:state.credentialId, name:state.name||"", email:state.email||"",
      personCode:state.personCode||"", sector:s.label||"", level:levelLabel(), completed:state.completedISO||"",
      score:state.quizScore, commitments:chosenCommitments()};
    if(typeof startCheckSummary==="function"){ var c = startCheckSummary(); d.startCheck = c.check; d.catchUps = c.catchUps; d.recaps = c.recaps; }
    return JSON.stringify(d);
  }
  /* The three choices, in CORE order, e.g. "Resilience: I will take feedback calmly and act on it." */
  function chosenCommitments(){
    var out = [];
    CORE.forEach(function(c){ c.pledges.forEach(function(i){ if(state.pledges.indexOf(i)>=0) out.push(c.name+": "+PLEDGES[i]); }); });
    return out;
  }
  function saveToCollege(){
    if(!CFG.credentialEndpoint || !state.credentialId) return;
    var f = document.createElement("form");
    f.method = "post"; f.action = CFG.credentialEndpoint; f.target = "_blank"; f.style.display = "none";
    var i = document.createElement("input"); i.type = "hidden"; i.name = "data"; i.value = completionData();
    f.appendChild(i); document.body.appendChild(f); f.submit(); f.remove();
    state.credentialSent = true; saveProgress();
  }

  function ensureCredential(){
    if(!state.credentialId) state.credentialId = newId();
    if(!state.completedISO) state.completedISO = new Date().toISOString().slice(0,10);
  }

  /* ---------- badge image ---------- */
  var logo = null;
  function loadLogo(cb){
    if(logo){ cb(logo); return; }
    var im = new Image(); im.onload = function(){ logo = im; cb(im); }; im.onerror = function(){ cb(null); };
    im.src = "assets/images/cowc-logo.png";
  }
  function fit(ctx, text, max, size, weight, family){
    do { ctx.font = weight+" "+size+"px "+family; size -= 2; } while(ctx.measureText(text).width > max && size > 20);
  }
  function draw(cb){
    loadLogo(function(lg){
      var W = 1200, c = document.createElement("canvas"); c.width = W; c.height = W;
      var x = c.getContext("2d"), s = sector() || {}, cx = W/2;
      var SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif', SERIF = 'Georgia, "Times New Roman", serif';
      x.fillStyle = "#0b2340"; x.fillRect(0,0,W,W);
      /* soft glow */
      var g = x.createRadialGradient(cx, 520, 40, cx, 520, 620); g.addColorStop(0,"rgba(14,124,134,.55)"); g.addColorStop(1,"rgba(11,35,64,0)");
      x.fillStyle = g; x.fillRect(0,0,W,W);
      /* rings */
      x.lineWidth = 18; x.strokeStyle = "#f2a541"; x.beginPath(); x.arc(cx, 560, 470, 0, Math.PI*2); x.stroke();
      x.lineWidth = 4; x.strokeStyle = "rgba(242,165,65,.55)"; x.beginPath(); x.arc(cx, 560, 440, 0, Math.PI*2); x.stroke();
      /* inner disc */
      x.fillStyle = "#fffdf7"; x.beginPath(); x.arc(cx, 560, 425, 0, Math.PI*2); x.fill();
      /* logo */
      if(lg){ var lh = 190, lw = lh * lg.width / lg.height; x.drawImage(lg, cx - lw/2, 180, lw, lh); }
      x.textAlign = "center"; x.textBaseline = "alphabetic";
      x.fillStyle = "#0a5c64"; x.font = "800 30px "+SANS;
      x.fillText("CERTIFIED COMPLETION", cx, 430);
      x.fillStyle = "#0b2340"; fit(x, "Professionalism", 620, 92, "700", SERIF); x.fillText("Professionalism", cx, 525);
      x.font = "900 46px "+SANS; x.fillText("PROGRAMME", cx, 585);
      x.fillStyle = "#0e7c86"; fit(x, state.name || "", 640, 64, "700", SERIF); x.fillText(state.name || "", cx, 690);
      x.fillStyle = "#52667c"; fit(x, s.label || "", 600, 34, "600", SANS); x.fillText(s.label || "", cx, 745);
      var d = state.completedISO ? new Date(state.completedISO+"T12:00:00") : new Date();
      x.font = "600 32px "+SANS; x.fillText(d.toLocaleDateString("en-GB",{month:"long",year:"numeric"}), cx, 795);
      /* ribbon */
      x.fillStyle = "#f2a541"; x.beginPath();
      x.moveTo(180, 990); x.lineTo(W-180, 990); x.lineTo(W-140, 1045); x.lineTo(W-180, 1100); x.lineTo(180, 1100); x.lineTo(140, 1045); x.closePath(); x.fill();
      x.fillStyle = "#0b2340"; x.font = "900 40px "+SANS; x.fillText("FIVE PROFESSIONAL HABITS", cx, 1060);
      x.fillStyle = "#d7e5f2"; x.font = "700 28px "+SANS;
      x.fillText("Credential ID " + state.credentialId, cx, 1148);
      x.font = "500 22px "+SANS;
      x.fillText("Check it at " + site().replace(/^https?:\/\//,"") + "verify.html", cx, 1182);
      cb(c);
    });
  }

  function linkedInUrl(){
    var d = state.completedISO ? new Date(state.completedISO+"T12:00:00") : new Date();
    var p = ["startTask=CERTIFICATION_NAME", "name="+encodeURIComponent("Professionalism Programme"),
      CFG.linkedinOrgId ? "organizationId="+encodeURIComponent(CFG.linkedinOrgId) : "organizationName="+encodeURIComponent("City of Wolverhampton College"),
      "issueYear="+d.getFullYear(), "issueMonth="+(d.getMonth()+1),
      "certId="+encodeURIComponent(state.credentialId), "certUrl="+encodeURIComponent(verifyUrl())];
    return "https://www.linkedin.com/profile/add?" + p.join("&");
  }

  function renderShare(el){
    if(!el || !state.credentialId) return;
    el.innerHTML = (CFG.credentialEndpoint ? '<section class="share-panel save-panel" aria-labelledby="saveTitle">'
      + '<h3 id="saveTitle">Your college record</h3>'
      + '<p>Your certificate and your three CORE commitments go to the college\'s records, so you can prove it\'s genuine later and your tutor can talk about your commitments with you.</p>'
      + '<p id="saveMsg" role="status">'+(state.recorded?'✓ Your certificate is saved to your college record.':'Saving your certificate to your college record…')+'</p>'
      + '<div id="saveManual" hidden><p>We couldn\'t save it automatically. Press the button to save it in a new tab. If Google asks, sign in with your college account, then come back and press it again.</p>'
      + '<button type="button" class="btn amber" id="saveRecord">Save to my college record</button></div>'
      + '</section>' : '')
      + '<section class="share-panel" aria-labelledby="shareTitle">'
      + '<h3 id="shareTitle">Share your achievement (optional)</h3>'
      + '<p>Download your digital badge to post on social media, or add your certificate to LinkedIn. Employers can check it with your credential ID.</p>'
      + '<div class="share-grid"><img id="badgeImg" alt="Your Professionalism Programme digital badge" width="600" height="600">'
      + '<div class="share-actions">'
      + '<p class="cred">Credential ID <b>'+esc(state.credentialId)+'</b></p>'
      + '<button type="button" class="btn amber" id="badgeDownload">Download my badge</button>'
      + '<button type="button" class="btn secondary" id="badgeShare" hidden>Share my badge</button>'
      + '<a class="btn linkedin" id="badgeLinkedIn" target="_blank" rel="noopener noreferrer" href="'+linkedInUrl()+'">Add to LinkedIn</a>'
      + '<button type="button" class="btn secondary" id="badgeCopy">Copy my check link</button>'
      + '<p class="muted small-print" id="badgeMsg" role="status">Only share your badge if you want to. It shows your name, course area and the month you finished.</p>'
      + '</div></div></section>';
    draw(function(c){
      var url = c.toDataURL("image/png"); document.getElementById("badgeImg").src = url;
      document.getElementById("badgeDownload").addEventListener("click", function(){
        var a = document.createElement("a"); a.href = url; a.download = "Professionalism Programme badge.png"; document.body.appendChild(a); a.click(); a.remove();
      });
      c.toBlob(function(blob){
        if(!blob || !navigator.canShare) return;
        var file = new File([blob], "Professionalism Programme badge.png", {type:"image/png"});
        if(!navigator.canShare({files:[file]})) return;
        var b = document.getElementById("badgeShare"); b.hidden = false;
        b.addEventListener("click", function(){
          navigator.share({files:[file], title:"Professionalism Programme",
            text:"I've completed the Professionalism Programme at City of Wolverhampton College. Check it: "+verifyUrl()}).catch(function(){});
        });
      });
    });
    var sv = document.getElementById("saveRecord");
    if(sv) sv.addEventListener("click", function(){
      saveToCollege(); sv.textContent = "Save again";
      document.getElementById("saveMsg").textContent = "A new tab has opened. If it says \"Saved\", you're done. If it asked you to sign in, come back and press the button again.";
    });
    /* Save the record automatically. If the browser won't allow it, show the button instead. */
    if(CFG.credentialEndpoint && !state.recorded && window.Cloud){
      Cloud.record(completionData(), function(ok){
        var msg = document.getElementById("saveMsg"), man = document.getElementById("saveManual"); if(!msg) return;
        if(ok){ state.recorded = true; state.credentialSent = true; saveProgress();
          msg.textContent = "✓ Your certificate is saved to your college record."; if(man) man.hidden = true; }
        else { msg.textContent = "Your certificate isn't saved to your college record yet."; if(man) man.hidden = false; }
      });
    }
    document.getElementById("badgeCopy").addEventListener("click", function(){
      var msg = document.getElementById("badgeMsg"), link = verifyUrl();
      if(navigator.clipboard){ navigator.clipboard.writeText(link).then(function(){ msg.textContent = "Link copied: " + link; }, function(){ msg.textContent = link; }); }
      else msg.textContent = link;
    });
  }

  return {ensureCredential:ensureCredential, renderShare:renderShare, linkedInUrl:linkedInUrl, verifyUrl:verifyUrl, draw:draw};
})();
