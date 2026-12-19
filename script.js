(()=>{"use strict";
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const nav=$(".dock nav"),menu=$(".nav-toggle");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$(".dock nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation")}));
function closeMobileNav({restoreFocus=false}={}){if(!nav?.classList.contains("open"))return;nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation");if(restoreFocus)menu?.focus()}
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&nav?.classList.contains("open"))closeMobileNav({restoreFocus:true})});
document.addEventListener("click",event=>{if(nav?.classList.contains("open")&&!nav.contains(event.target)&&!menu?.contains(event.target))closeMobileNav()});

$("#year").textContent=new Date().getFullYear();
const roles=["OPERATIONS & BUSINESS INTELLIGENCE ANALYST","PROCESS IMPROVEMENT","HEALTHCARE OPERATIONS","WORKFLOW AUTOMATION"];
const role=$("#role"),reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(role&&!reduceMotion){let index=0;role.animate([{opacity:0,transform:"translateY(16px)",filter:"blur(6px)",letterSpacing:"5px"},{opacity:1,transform:"translateY(0)",filter:"blur(0)",letterSpacing:"1px"}],{duration:850,easing:"cubic-bezier(.2,.75,.25,1)",fill:"both"});setInterval(()=>{role.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-5px)"}],{duration:160}).onfinish=()=>{role.textContent=roles[index=(index+1)%roles.length];role.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:210})}},2800)}
const sections=$$("main section[id]"),links=$$(".dock nav a");
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>{const active=link.hash==="#"+entry.target.id;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")})}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section))}
const cases={
sla:{category:"01 / BUSINESS INTELLIGENCE",title:"SLA Performance Dashboard",tags:["Power BI","DAX","KPI reporting"],summary:"A dashboard concept for bringing service-level performance and operational KPIs into one clear review experience.",challenge:"Operational performance can be difficult to interpret when measures are spread across separate reports. The goal is to make trends, exceptions and follow-up priorities visible in one place.",approach:"Structure consistent KPI definitions, organize service measures into a readable dashboard and use Power BI with DAX to support drill-down analysis.",outcome:"A consolidated performance view designed to help managers spot changes earlier and make informed operational decisions."},
escalation:{category:"02 / OPERATIONS",title:"Escalation Tracker System",tags:["Advanced Excel","Case tracking","Root cause"],summary:"A structured tracking concept for managing escalated cases, ownership, status and recurring causes.",challenge:"When case updates are fragmented, ownership and follow-through can become unclear. A shared tracker creates a consistent operational picture.",approach:"Use a standardized case log, clear status categories, owner fields, priority markers and root-cause tags with Excel-based reporting.",outcome:"Improved visibility of open items, clearer accountability and a repeatable escalation review process."},
process:{category:"03 / AUTOMATION",title:"Process Optimization",tags:["Make","Zapier","Workflow mapping"],summary:"A workflow improvement exploration focused on reducing manual steps and making hand-offs more consistent.",challenge:"Routine tasks and disconnected hand-offs can introduce delays, duplicate work and avoidable errors.",approach:"Map the existing process, identify repeatable triggers and actions, then evaluate no-code automation with clear exception handling.",outcome:"A more consistent workflow with less repetitive effort. Actual savings depend on the process and implementation."},
mis:{category:"04 / REPORTING SYSTEMS",title:"Operational Reporting Automation",tags:["Excel","MIS reporting","SQL fundamentals"],summary:"An approach to simplifying recurring MIS preparation and making operational data easier to maintain.",challenge:"Repeated manual consolidation consumes time and creates opportunities for inconsistent reporting.",approach:"Standardize source data, create reusable Excel reporting structures and apply basic query logic where appropriate.",outcome:"A repeatable reporting approach intended to improve consistency and leave more time for analysis."},
trading:{category:"05 / PERSONAL RESEARCH",title:"Quantitative Trading Analytics",tags:["TradingView","Pine Script v5","EMA / RSI / volume"],summary:"An independent exploration into turning a defined technical trading framework into repeatable, testable conditions.",challenge:"Discretionary interpretation can make it difficult to compare setups consistently or review decisions objectively.",approach:"Translate defined EMA, RSI and volume conditions into rule-based indicators and evaluate signals through historical review and paper testing.",outcome:"A research framework for structured strategy evaluation. It is not a live performance claim or a promise of future returns."}
};
const modal=$("#case-modal"),panel=$(".modal-box",modal),close=$(".modal-close",modal);let lastTrigger=null;
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(lastTrigger?.isConnected)lastTrigger.focus()}
$$("[data-case]").forEach(button=>button.addEventListener("click",()=>{const data=cases[button.dataset.case];if(!data)return;lastTrigger=button;$("#modal-number").textContent=String(button.dataset.case==="sla"?1:button.dataset.case==="escalation"?2:button.dataset.case==="process"?3:button.dataset.case==="mis"?4:5).padStart(2,"0");modal.className="modal open theme-"+button.dataset.case;$("#modal-category").textContent=data.category;$("#modal-title").textContent=data.title;$("#modal-summary").textContent=data.summary;$("#modal-challenge").textContent=data.challenge;$("#modal-approach").textContent=data.approach;$("#modal-outcome").textContent=data.outcome;$("#modal-tags").replaceChildren(...data.tags.map(tag=>{const span=document.createElement("span");span.textContent=tag;return span}));modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close.focus()}));
close?.addEventListener("click",closeModal);$("[data-close]",modal)?.addEventListener("click",closeModal);
document.addEventListener("keydown",event=>{if(!modal?.classList.contains("open"))return;if(event.key==="Escape"){closeModal();return}if(event.key==="Tab"){const focusable=$("button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])",panel).filter(el=>el.getClientRects().length>0);const first=focusable[0],last=focusable[focusable.length-1];if(!first){event.preventDefault();return}if(event.shiftKey&&(document.activeElement===first||!panel.contains(document.activeElement))){event.preventDefault();last.focus()}else if(!event.shiftKey&&(document.activeElement===last||!panel.contains(document.activeElement))){event.preventDefault();first.focus()}}});

/* Motion system: progressive enhancement, scroll reveals and reduced-motion support */
const motionQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
if(!motionQuery.matches){
  document.documentElement.classList.add("motion-ready");
  const revealTargets=[".section-label",".section>h2",".section-intro",".profile-grid",".career",".education-panel",".skill-card",".impact-panel",".project-card",".contact-side>.panel",".form-panel"];
  const revealNodes=revealTargets.flatMap(selector=>$(selector));
  revealNodes.forEach((node,index)=>{
    node.classList.add("motion-reveal");
    if(node.matches(".skill-card,.project-card"))node.style.setProperty("--reveal-delay",String((index%3)*85)+"ms");
  });
  if("IntersectionObserver"in window){
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}
      });
    },{threshold:.12,rootMargin:"0px 0px -45px 0px"});
    revealNodes.forEach(node=>revealObserver.observe(node));
  }else{revealNodes.forEach(node=>node.classList.add("is-visible"))}
  const heroNodes=[".response",".pills",".hero h1",".roleline",".hero-tag",".hero-desc",".hero-stats",".telemetry",".scroll-cue"];
  heroNodes.forEach((selector,index)=>{
    const node=$(selector);
    if(node){node.classList.add("hero-enter");node.style.setProperty("--hero-delay",String(index*90)+"ms")}
  });
}else{document.documentElement.classList.remove("motion-ready")}


/* Browser-visible system diagnostics. Browsers intentionally do not expose true system CPU load. */
const memoryMetric=$("#memory-metric"),memoryDetail=$("#memory-detail");
const networkMetric=$("#network-metric"),networkDetail=$("#network-detail");
function updateDiagnostics(){
  const memory=performance.memory;
  if(memory&&Number.isFinite(memory.usedJSHeapSize)){
    const used=memory.usedJSHeapSize/1048576;
    const limit=memory.jsHeapSizeLimit/1048576;
    memoryMetric.textContent=used.toFixed(1)+" MB";
    memoryDetail.textContent="JavaScript heap · "+(Number.isFinite(limit)?limit.toFixed(0)+" MB limit":"browser-reported");
  }else{
    memoryMetric.textContent="UNAVAILABLE";
    memoryDetail.textContent="This browser does not expose JavaScript heap metrics";
  }
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  if(!navigator.onLine){
    networkMetric.textContent="OFFLINE";
    networkDetail.textContent="Browser reports no network connection";
  }else if(connection){
    const type=connection.effectiveType?connection.effectiveType.toUpperCase():"ONLINE";
    const speed=Number.isFinite(connection.downlink)?connection.downlink+" Mbps":"";
    networkMetric.textContent=[type,speed].filter(Boolean).join(" · ")||"ONLINE";
    networkDetail.textContent=Number.isFinite(connection.rtt)?"Estimated RTT · "+connection.rtt+" ms":"Browser-reported connection";
  }else{
    networkMetric.textContent="ONLINE";
    networkDetail.textContent="Connection type is not exposed by this browser";
  }
}
updateDiagnostics();
window.addEventListener("online",updateDiagnostics);
window.addEventListener("offline",updateDiagnostics);
(navigator.connection||navigator.mozConnection||navigator.webkitConnection)?.addEventListener?.("change",updateDiagnostics);
if(memoryMetric)window.setInterval(updateDiagnostics,5000);

const form=$("#contact-form");
form?.addEventListener("submit",async event=>{event.preventDefault();if(!form.reportValidity())return;const button=$("button[type=submit]",form),status=$("#form-status"),original=button.innerHTML;button.disabled=true;button.textContent="SENDING…";status.textContent="";
try{const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const raw=await response.text();let data={};try{data=raw?JSON.parse(raw):{}}catch{throw new Error("The contact service returned an unreadable response.")}const rejected=data.success===false||data.success==="false"||data.success===0;if(!response.ok||rejected)throw new Error(data.message||"Message delivery could not be confirmed.");form.reset();status.textContent="Thank you. Your message has been sent.";button.textContent="MESSAGE SENT ✓"}catch(error){status.textContent="We couldn't confirm delivery. Please email mokshrijhwani@gmail.com directly.";button.textContent="PLEASE TRY AGAIN ↗";console.error("Portfolio contact form:",error)}finally{setTimeout(()=>{button.disabled=false;button.innerHTML=original},4000)}});
})();