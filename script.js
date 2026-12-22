(()=>{"use strict";
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const nav=$(".dock nav"),menu=$(".nav-toggle");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$$(".dock nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation")}));
function closeMobileNav({restoreFocus=false}={}){if(!nav?.classList.contains("open"))return;nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation");if(restoreFocus)menu?.focus()}
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&nav?.classList.contains("open"))closeMobileNav({restoreFocus:true})});
document.addEventListener("click",event=>{if(nav?.classList.contains("open")&&!nav.contains(event.target)&&!menu?.contains(event.target))closeMobileNav()});

$("#year").textContent=new Date().getFullYear();
const role=$("#role");
if(role){
  const titles=["OPERATIONS & BUSINESS INTELLIGENCE ANALYST","PROCESS IMPROVEMENT","HEALTHCARE OPERATIONS","WORKFLOW AUTOMATION"];
  let titleIndex=0,position=0,removing=false;
  role.textContent="";
  const tick=()=>{
    const title=titles[titleIndex];
    position+=removing?-1:1;
    role.textContent=title.slice(0,position);
    let wait=removing?35:78;
    if(!removing&&position===title.length){removing=true;wait=1700}
    else if(removing&&position===0){removing=false;titleIndex=(titleIndex+1)%titles.length;wait=350}
    window.setTimeout(tick,wait);
  };
  window.setTimeout(tick,450);
}const sections=$$("main section[id]"),links=$$(".dock nav a");
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>{const active=link.hash==="#"+entry.target.id;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")})}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section))}
const cases={
sla:{category:"01 / BUSINESS INTELLIGENCE",title:"SLA Performance Command Center",tags:["Power BI","Excel","KPI analytics","Data modelling"],summary:"A consolidated performance cockpit designed to make service levels, workload, trends and operational exceptions easier to interpret.",challenge:"Service performance can become difficult to manage when SLA measures, workload and exception details sit in separate reports. Leaders need a consistent view of what is on track, what is slipping and where attention is needed.",approach:"Define a consistent KPI structure, organize service measures into a management view, and use dashboard pages to move from headline performance into trends and exception detail. Excel supports preparation and validation; Power BI supports visual analysis.",features:["SLA attainment and breach visibility","Workload and case-volume monitoring","Trend comparisons across reporting periods","Exception-focused review and drill-down"],outcome:"A single review experience intended to support faster performance conversations and more focused operational follow-up.",disclaimer:"INDEPENDENT PORTFOLIO CONCEPT / SAMPLE METRICS ARE ILLUSTRATIVE."},
escalation:{category:"02 / OPERATIONS MANAGEMENT",title:"Escalation Control Tower",tags:["Advanced Excel","Case tracking","Ownership","Root-cause analysis"],summary:"A structured case-control workspace for tracking priority, ageing, ownership, status and follow-through.",challenge:"Escalated cases can lose momentum when updates are fragmented or ownership is unclear. Teams need a shared record that makes the next action and responsible owner visible.",approach:"Create a standardized case register with unique references, priority and ageing fields, assigned owners, status stages and root-cause categories. Build review views around overdue actions and unresolved high-priority items.",features:["Priority and ageing indicators","Owner assignment and next-action tracking","Status and resolution-stage visibility","Root-cause categories for recurring issues"],outcome:"A repeatable escalation review process with clearer accountability and better visibility of cases requiring intervention.",disclaimer:"INDEPENDENT PORTFOLIO CONCEPT / SAMPLE CASES ARE ILLUSTRATIVE."},
process:{category:"03 / PROCESS AUTOMATION",title:"Workflow Automation Lab",tags:["Make","Zapier","Workflow mapping","Exception handling"],summary:"A no-code workflow blueprint that connects routine triggers, validation, routing and notifications while retaining human review for exceptions.",challenge:"Manual hand-offs and repetitive updates can create delays, duplicate work and inconsistent communication. Automating without exception controls can introduce new operational risk.",approach:"Map the process first, identify stable repeatable steps, then design a trigger-to-action flow with validation checks, clear ownership and an exception route for human review.",features:["Trigger and input validation","Rules-based routing and task assignment","Automated notifications and status updates","Exception queue and human approval points"],outcome:"A more consistent process blueprint that reduces avoidable manual handling while keeping decisions and exceptions visible.",disclaimer:"INDEPENDENT WORKFLOW EXPLORATION / NOT A CLAIM OF LIVE DEPLOYMENT."},
mis:{category:"04 / REPORTING SYSTEMS",title:"MIS Intelligence System",tags:["Advanced Excel","MIS reporting","SQL fundamentals","Data quality"],summary:"A reusable reporting framework for consolidating operational inputs into consistent, analysis-ready management summaries.",challenge:"Recurring MIS preparation often involves repeated consolidation, manual formatting and reconciliation. Small inconsistencies can reduce confidence in the final report.",approach:"Standardize input formats, separate raw data from reporting outputs, apply validation checks and build reusable Excel summaries. Use basic SQL concepts to support structured filtering and aggregation where relevant.",features:["Standardized source-data intake","Validation and reconciliation checks","Reusable daily and weekly report views","Management summaries and exception highlights"],outcome:"A repeatable reporting process designed to improve consistency and free up time for interpretation rather than manual preparation.",disclaimer:"INDEPENDENT PORTFOLIO CONCEPT / SAMPLE DATA IS ILLUSTRATIVE."},
trading:{category:"05 / PERSONAL RESEARCH",title:"Quantitative Trading Research",tags:["TradingView","Pine Script v5","EMA / RSI / volume","Paper trading"],summary:"An independent research framework for translating a defined trading methodology into testable rules and structured review.",challenge:"Discretionary interpretation makes it harder to compare setups consistently, evaluate rule adherence and understand how a strategy behaves across market conditions.",approach:"Translate multi-timeframe EMA, RSI and volume conditions into rule-based signals, define entry and risk parameters, then review historical behaviour and paper-trading outcomes before considering any live use.",features:["Multi-timeframe condition alignment","Rule-based entry confirmation","Defined stop, target and trailing logic","Trade journal and paper-trading review"],outcome:"A structured environment for testing strategy consistency and documenting risk. No live performance or future-return claim is made.",disclaimer:"PERSONAL RESEARCH / NOT INVESTMENT ADVICE OR A LIVE PERFORMANCE CLAIM."},
fincortex:{category:"06 / FINANCIAL TECHNOLOGY",title:"FINCORTEX — Global Market Intelligence",tags:["Market intelligence","Global markets","Financial data","AI research"],summary:"FINCORTEX is a financial market intelligence platform concept designed to bring multiple asset classes and market information into one connected research experience.",challenge:"Investors and market researchers often move between disconnected tools to follow indices, stocks, crypto, commodities, currencies and economic events. FINCORTEX is designed to make that wider market picture easier to explore from one place.",approach:"The platform brings together market discovery and monitoring across Indian and global markets, with dedicated views for indices and stocks, crypto assets, commodities and forex. Its planned intelligence layer adds an economic calendar, market-session context, visual analytics and AI-assisted research to help users move from market data toward better-informed decisions.",features:["Indian and global market coverage, including indices and equities","Crypto, commodities and forex discovery","Market status and session context","Economic calendar and market-event awareness","Visual market analytics and heatmap-style exploration","AI-assisted financial intelligence and research"],outcome:"A unified destination for exploring markets, monitoring cross-asset activity and accessing research-oriented intelligence. The website link opens the FINCORTEX project experience; any market data availability should be verified on the live site.",disclaimer:"INDEPENDENT FINANCIAL TECHNOLOGY PRODUCT / PLATFORM DESCRIPTION."}
};
const modal=$("#case-modal"),panel=$(".modal-box",modal),close=$(".modal-close",modal);let lastTrigger=null;
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(lastTrigger?.isConnected)lastTrigger.focus()}
document.addEventListener("click",event=>{const button=event.target.closest("[data-case]");if(!button)return;const caseKey=button.dataset.case;const data=cases[caseKey];if(!data)return;lastTrigger=button;$("#modal-number").textContent=String(({sla:1,escalation:2,process:3,mis:4,trading:5,fincortex:6})[caseKey]||0).padStart(2,"0");modal.className="modal open theme-"+caseKey;$("#modal-category").textContent=data.category;$("#modal-title").textContent=data.title;$("#modal-summary").textContent=data.summary;$("#modal-challenge").textContent=data.challenge;$("#modal-approach").textContent=data.approach;$("#modal-outcome").textContent=data.outcome;$("#modal-disclaimer").textContent=data.disclaimer;const visitLink=$("#project-visit-link");visitLink.hidden=caseKey!=="fincortex";if(caseKey==="fincortex")visitLink.href="https://fincortex-seven.vercel.app/";$("#modal-features").replaceChildren(...data.features.map(item=>{const li=document.createElement("li");li.textContent=item;return li}));$("#modal-tags").replaceChildren(...data.tags.map(tag=>{const span=document.createElement("span");span.textContent=tag;return span}));modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close.focus()});
close?.addEventListener("click",closeModal);$("[data-close]",modal)?.addEventListener("click",closeModal);
document.addEventListener("keydown",event=>{if(!modal?.classList.contains("open"))return;if(event.key==="Escape"){closeModal();return}if(event.key==="Tab"){const focusable=$("button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])",panel).filter(el=>el.getClientRects().length>0);const first=focusable[0],last=focusable[focusable.length-1];if(!first){event.preventDefault();return}if(event.shiftKey&&(document.activeElement===first||!panel.contains(document.activeElement))){event.preventDefault();last.focus()}else if(!event.shiftKey&&(document.activeElement===last||!panel.contains(document.activeElement))){event.preventDefault();first.focus()}}});

/* Motion system: progressive enhancement, scroll reveals and reduced-motion support */
const motionQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
if(!motionQuery.matches){
  document.documentElement.classList.add("motion-ready");
  const revealTargets=[".section-label",".section>h2",".section-intro",".driver-profile",".driver-bio",".driver-tiles",".pit-crew",".career",".career article",".education-panel",".skill-card",".impact-panel",".project-card",".contact-info.panel",".form-panel"];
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
const memoryMetric=$("#memory-metric");
const networkMetric=$("#network-metric");
function updateDiagnostics(){
  const memory=performance.memory;
  if(memory&&Number.isFinite(memory.usedJSHeapSize)){
    const used=memory.usedJSHeapSize/1048576;
    const limit=memory.jsHeapSizeLimit/1048576;
    memoryMetric.textContent=used.toFixed(1)+" MB";
  }else{
    memoryMetric.textContent="UNAVAILABLE";
  }
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  if(!navigator.onLine){
    networkMetric.textContent="OFFLINE";
  }else if(connection){
    const type=connection.effectiveType?connection.effectiveType.toUpperCase():"ONLINE";
    const speed=Number.isFinite(connection.downlink)?connection.downlink+" Mbps":"";
    networkMetric.textContent=[type,speed].filter(Boolean).join(" · ")||"ONLINE";
  }else{
    networkMetric.textContent="ONLINE";
  }
}
updateDiagnostics();
window.addEventListener("online",updateDiagnostics);
window.addEventListener("offline",updateDiagnostics);
(navigator.connection||navigator.mozConnection||navigator.webkitConnection)?.addEventListener?.("change",updateDiagnostics);
if(memoryMetric)window.setInterval(updateDiagnostics,5000);


/* Career record detail dialogs — responsibilities and outcomes sourced from the CV. */
const careerDialog=$("#career-dialog");
const careerProfiles={
  clinic:{
    number:"01",period:"MAY 2021 — PRESENT",company:"Arthritis Clinic of Cypress & Katy",
    role:"Operations & Business Intelligence Analyst · USA Remote",
    points:[
      "Led operational excellence and business intelligence across a remote healthcare operations environment, managing a cross-functional team.",
      "Recovered SLA compliance from 68% to over 90% through data-driven operational changes and Root Cause Analysis, while reducing Tier-1 escalations by 43%.",
      "Built Power BI dashboards and automated executive reporting, cutting manual data compilation by 50% and saving 20+ hours per week.",
      "Analysed operational datasets with SQL to reduce turnaround time by 25% and increase workforce productivity by 22%.",
      "Partnered with billing, clinical and executive leadership to align workflows with financial targets and improve reporting accuracy and customer experience."
    ]
  },
  yahoo:{
    number:"02",period:"SEP 2018 — APR 2021",company:"Yahoo Small Business",
    role:"Technical Subject Matter Expert · CRM Services",
    points:[
      "Owned performance analytics, operational trend reporting and workload forecasting for customer operations.",
      "Analysed historical support data using Advanced Excel and introduced process improvements that reduced recurring technical incidents by 25%.",
      "Built data-backed workload forecasting models to improve staff scheduling and workforce allocation efficiency by 15%.",
      "Developed Standard Operating Procedures around customer friction points, reducing repeat customer contacts by 20%."
    ]
  },
  flipkart:{
    number:"03",period:"JUL 2017 — AUG 2018",company:"Flipkart",
    role:"Customer Operations Executive · CRM Services",
    points:[
      "Managed high-volume logistics and transaction-verification analytics in an e-commerce operations environment.",
      "Monitored delivery performance data and performed root-cause analysis on transit delays, reducing delivery-related escalations by 20%.",
      "Supervised complex payment validation and transaction-verification workflows, maintaining operational accuracy above 95%."
    ]
  }
};
function openCareerProfile(key){
  const profile=careerProfiles[key];
  if(!profile||!careerDialog)return;
  $("#career-dialog-number").textContent=profile.number;
  $("#career-dialog-period").textContent=profile.period;
  $("#career-dialog-title").textContent=profile.company;
  $("#career-dialog-role").textContent=profile.role;
  const list=$("#career-dialog-points");
  list.replaceChildren(...profile.points.map(point=>{
    const li=document.createElement("li");
    li.textContent=point;
    return li;
  }));
  try{
    if(!careerDialog.open)careerDialog.showModal();
  }catch(error){
    console.error("Career dialog fallback:",error);
    careerDialog.setAttribute("open","");
    careerDialog.classList.add("career-dialog-fallback");
  }
}
$$(".career-entry[data-career]").forEach(entry=>{
  entry.addEventListener("click",()=>openCareerProfile(entry.dataset.career));
  entry.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){
      event.preventDefault();
      openCareerProfile(entry.dataset.career);
    }
  });
});
$(".career-dialog-close")?.addEventListener("click",()=>careerDialog?.close());
careerDialog?.addEventListener("click",event=>{
  if(event.target===careerDialog)careerDialog.close();
});

const form=$("#contact-form");
form?.addEventListener("submit",async event=>{event.preventDefault();if(!form.reportValidity())return;const button=$("button[type=submit]",form),status=$("#form-status"),original=button.innerHTML;button.disabled=true;button.textContent="SENDING…";status.textContent="";
try{const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const raw=await response.text();let data={};try{data=raw?JSON.parse(raw):{}}catch{throw new Error("The contact service returned an unreadable response.")}const rejected=data.success===false||data.success==="false"||data.success===0;if(!response.ok||rejected)throw new Error(data.message||"Message delivery could not be confirmed.");form.reset();status.textContent="Thank you. Your message has been sent.";button.textContent="MESSAGE SENT ✓"}catch(error){status.textContent="We couldn't confirm delivery. Please email mokshrijhwani@gmail.com directly.";button.textContent="PLEASE TRY AGAIN ↗";console.error("Portfolio contact form:",error)}finally{setTimeout(()=>{button.disabled=false;button.innerHTML=original},4000)}});
})();