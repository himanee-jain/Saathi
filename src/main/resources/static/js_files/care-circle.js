document.addEventListener("DOMContentLoaded", () => {
  const API = "http://localhost:8080/api/caregiver";
  const userId = localStorage.getItem("saathiUserId");
  const accountType = (localStorage.getItem("saathiAccountType") || "").toUpperCase();
  const msg = document.getElementById("pageMessage");
  const elderSection = document.getElementById("elderSection");
  const caregiverSection = document.getElementById("caregiverSection");
  if (!userId) { window.location.href = "login.html"; return; }
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const empty = text => `<div class="empty">${esc(text)}</div>`;
  async function getJson(url) {
    const r = await fetch(url);
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.message || "Unable to load Care Circle.");
    return data;
  }
  function card(name,email,relationship,status,requestedAt,actions="") {
    return `<article class="person-card"><h3>${esc(name || "Saathi member")}</h3><p>${esc(email || "")}</p><p>Relationship: ${esc(relationship || "Not specified")}</p><span class="status ${status==="PENDING"?"pending":""}">${esc(status || "UNKNOWN")}</span>${requestedAt?`<p><small>Requested: ${esc(new Date(requestedAt).toLocaleString())}</small></p>`:""}${actions}</article>`;
  }
  async function respond(requestId, approved, button) {
    button.disabled = true;
    try {
      const r = await fetch(`${API}/respond`, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestId:Number(requestId),elderId:Number(userId),approved})});
      const data = await r.json().catch(()=>({}));
      if (!r.ok) throw new Error(data.message || "Could not update request.");
      await loadElder();
    } catch(e) { alert(e.message); button.disabled=false; }
  }
  async function loadElder() {
    elderSection.hidden=false;
    const [approvedData,pendingData] = await Promise.all([
      getJson(`${API}/approved/${encodeURIComponent(userId)}`),
      getJson(`${API}/pending/${encodeURIComponent(userId)}`)
    ]);
    const approved = Array.isArray(approvedData) ? approvedData : (approvedData.connections || approvedData.caregivers || []);
    const pending = pendingData.requests || [];
    document.getElementById("approvedList").innerHTML = approved.length ? approved.map(c=>card(c.caregiverName || c.caregiver?.fullName,c.caregiverEmail || c.caregiver?.email,c.relationship,c.status || "APPROVED",c.requestedAt)).join("") : empty("No approved caregivers yet.");
    const pendingEl=document.getElementById("pendingList");
    pendingEl.innerHTML = pending.length ? pending.map(c=>card(c.caregiverName,c.caregiverEmail,c.relationship,c.status,c.requestedAt,`<div class="actions"><button data-id="${Number(c.requestId)}" data-approved="true">Approve</button><button class="reject" data-id="${Number(c.requestId)}" data-approved="false">Reject</button></div>`)).join("") : empty("There are no pending caregiver requests.");
    pendingEl.querySelectorAll("button[data-id]").forEach(b=>b.addEventListener("click",()=>respond(b.dataset.id,b.dataset.approved==="true",b)));
  }
  async function loadCaregiver() {
    caregiverSection.hidden=false;
    const data=await getJson(`${API}/status/${encodeURIComponent(userId)}`);
    const connections=data.connections || [];
    document.getElementById("caregiverConnections").innerHTML=connections.length ? connections.map(c=>card(c.elderName,c.elderEmail,c.relationship,c.status,c.requestedAt)).join("") : empty("You haven't sent any connection requests yet.");
  }
  document.getElementById("requestForm").addEventListener("submit", async e=>{
    e.preventDefault();
    const button=e.currentTarget.querySelector("button[type=submit]");
    const formMsg=document.getElementById("formMessage");
    button.disabled=true; formMsg.textContent="Sending request…";
    try {
      const body={caregiverId:Number(userId),elderName:document.getElementById("elderName").value.trim(),elderEmail:document.getElementById("elderEmail").value.trim(),elderMobile:document.getElementById("elderMobile").value.trim(),relationship:document.getElementById("relationship").value.trim()};
      const r=await fetch(`${API}/request`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      const data=await r.json().catch(()=>({}));
      if(!r.ok) throw new Error(data.message || "Could not send request.");
      formMsg.textContent=data.message || "Request sent. Waiting for approval.";
      e.currentTarget.reset(); await loadCaregiver();
    } catch(err){formMsg.textContent=err.message;formMsg.classList.add("error");}
    finally{button.disabled=false;}
  });
  (async()=>{
    try {
      if(accountType==="CAREGIVER") await loadCaregiver();
      else if(accountType==="ELDER" || accountType==="INDIVIDUAL") await loadElder();
      else throw new Error("Your account type could not be identified. Please sign in again.");
      msg.hidden=true;
    } catch(e){msg.textContent=e.message;msg.classList.add("error");}
  })();
});
