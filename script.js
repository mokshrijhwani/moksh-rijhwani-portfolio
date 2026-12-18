// Mercedes-inspired personal portfolio interactions
(() => {
  const boot = document.getElementById("boot");
  const fill = document.getElementById("bootFill");
  const percent = document.getElementById("bootPercent");
  const status = document.getElementById("bootStatus");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const messages = ["INITIALIZING SYSTEM","LOADING DRIVER PROFILE","CALIBRATING SKILLS","SYNCING PROJECT FILES","SYSTEM READY"];
  const duration = reduced ? 300 : 2400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const value = Math.round(p * 100);
    if (fill) fill.style.width = value + "%";
    if (percent) percent.textContent = String(value).padStart(2,"0") + "%";
    if (status) status.textContent = messages[Math.min(Math.floor(p * messages.length), messages.length - 1)];
    if (p < 1) requestAnimationFrame(tick);
    else {
      document.body.classList.add("site-ready");
      window.setTimeout(() => boot?.classList.add("done"), 250);
    }
  }
  requestAnimationFrame(tick);


  // Thin scroll progress indicator keeps long-page orientation visible.
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden","true");
  const progressFill = document.createElement("span");
  progress.appendChild(progressFill);
  document.body.appendChild(progress);
  let progressFrame = 0;
  const updateProgress = () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressFill.style.width = (ratio * 100).toFixed(2) + "%";
      progressFrame = 0;
    });
  };
  window.addEventListener("scroll", updateProgress, {passive:true});
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const menu = document.querySelector(".menu");
  const nav = document.querySelector(".nav");
  menu?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open") ?? false;
    menu.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded","false");
  }));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


  // Keep the floating reference-style navigation synchronized with the visible section.
  const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];
  const navSections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if (navSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      });
    }, {rootMargin:"-28% 0px -62% 0px",threshold:0});
    navSections.forEach(section => navObserver.observe(section));
  }

  const role = document.getElementById("typedRole");
  const roles = ["OPERATIONS ANALYST","BUSINESS INTELLIGENCE","PROCESS OPTIMIZATION","AUTOMATION & ANALYTICS"];
  if (role && !reduced) {
    let roleIndex = 0, charIndex = roles[0].length, deleting = true;
    const type = () => {
      const current = roles[roleIndex];
      if (deleting) {
        charIndex--;
        role.textContent = current.slice(0, Math.max(0,charIndex));
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(type, 250);
          return;
        }
        window.setTimeout(type, 35);
      } else {
        const next = roles[roleIndex];
        charIndex++;
        role.textContent = next.slice(0,charIndex);
        if (charIndex >= next.length) {
          deleting = true;
          window.setTimeout(type, 1700);
          return;
        }
        window.setTimeout(type, 65);
      }
    };
    window.setTimeout(type, 1800);
  }

  const projects = {
    sla: {
      title:"SLA PERFORMANCE DASHBOARD",
      category:"BUSINESS INTELLIGENCE / PERFORMANCE",
      tags:["POWER BI","DAX","KPI REPORTING"],
      summary:"A performance-monitoring dashboard concept designed to make operational service levels and team KPIs easier to review.",
      objective:"Bring key service indicators into one structured view so performance trends, exceptions and follow-up priorities are easier to identify.",
      tools:"Power BI, DAX, KPI definitions and structured reporting workflows.",
      result:"A consolidated reporting approach intended to improve visibility and support data-led operational decisions."
    },
    escalation: {
      title:"ESCALATION TRACKER SYSTEM",
      category:"OPERATIONS / CASE MANAGEMENT",
      tags:["ADVANCED EXCEL","TRACKING","ROOT CAUSE"],
      summary:"A structured tracker for monitoring escalations, ownership, status and recurring root causes.",
      objective:"Create a consistent way to record and follow escalated cases instead of relying on fragmented manual updates.",
      tools:"Advanced Excel, reporting logic, categorization and root-cause analysis.",
      result:"Clearer escalation visibility, ownership and follow-through for operational teams."
    },
    process: {
      title:"PROCESS OPTIMIZATION",
      category:"WORKFLOW / AUTOMATION",
      tags:["MAKE","ZAPIER","PROCESS MAPPING"],
      summary:"Workflow improvement and automation work focused on reducing repetitive steps and improving turnaround time.",
      objective:"Identify repeatable operational tasks and streamline hand-offs, updates and routine processing.",
      tools:"Make, Zapier, workflow mapping and process analysis.",
      result:"More consistent workflows and reduced manual effort. Specific savings depend on the process and deployment."
    },
    mis: {
      title:"OPERATIONAL REPORTING AUTOMATION",
      category:"DATA / REPORTING SYSTEMS",
      tags:["EXCEL","VBA CONCEPTS","SQL FUNDAMENTALS"],
      summary:"An approach to simplifying recurring MIS reporting and consolidating operational data.",
      objective:"Reduce repetitive report preparation and make recurring operational information easier to maintain.",
      tools:"Excel, VBA concepts, SQL fundamentals and structured reporting.",
      result:"A repeatable reporting workflow designed to improve consistency and free time for analysis."
    },
    trading: {
      title:"QUANTITATIVE TRADING ANALYTICS",
      category:"PERSONAL RESEARCH / MARKET SYSTEMS",
      tags:["TRADINGVIEW","PINE SCRIPT V5","EMA / RSI / VOLUME"],
      summary:"A rule-based market-analysis project using a systematic set of technical conditions.",
      objective:"Translate a defined trading framework into repeatable signals that can be evaluated and reviewed.",
      tools:"TradingView, Pine Script v5, EMA, RSI and volume analysis.",
      result:"A research and testing framework. Historical or illustrative signals are not guarantees of future performance."
    }
  };
  const modal = document.getElementById("projectModal");
  const close = modal?.querySelector(".modal-close");
  let lastTrigger = null;
  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }
  document.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => {
      const data = projects[button.dataset.project];
      if (!data || !modal) return;
      lastTrigger = button;
      document.getElementById("modalTitle").textContent = data.title;
      document.getElementById("modalType").textContent = data.category;
      document.getElementById("modalBannerLabel").textContent = "CASE FILE / " + button.dataset.project.toUpperCase();
      const tagHost = document.getElementById("modalTags");
      tagHost.replaceChildren(...data.tags.map(tag => {
        const chip = document.createElement("span");
        chip.textContent = tag;
        return chip;
      }));
      document.getElementById("modalSummary").textContent = data.summary;
      document.getElementById("modalObjective").textContent = data.objective;
      document.getElementById("modalTools").textContent = data.tools;
      document.getElementById("modalResult").textContent = data.result;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";
      close?.focus();
    });
  });
  close?.addEventListener("click", closeModal);
  modal?.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => {
    if (!modal?.classList.contains("open")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "Tab") {
      const focusable = [...modal.querySelectorAll('button,[href],input,textarea,select,[tabindex]:not([tabindex="-1"])')]
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });


  // TradingView market chart — restore the original BTCUSDT research panel.
  const chart = document.getElementById("tradingview_btc");
  if (chart) {
    const widget = document.createElement("script");
    widget.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    widget.type = "text/javascript";
    widget.async = true;
    widget.innerHTML = JSON.stringify({
      autosize: true,
      symbol: "BINANCE:BTCUSDT",
      interval: "60",
      timezone: "exchange",
      theme: "dark",
      style: "1",
      locale: "en",
      allow_symbol_change: false,
      hide_top_toolbar: true,
      hide_side_toolbar: true,
      hide_legend: false,
      hide_volume: true,
      withdateranges: true,
      save_image: false,
      calendar: false,
      details: false,
      hotlist: false,
      studies: [],
      support_host: "https://www.tradingview.com"
    });
    chart.appendChild(widget);
  }

  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const formStatus = document.getElementById("formStatus");
    const original = button?.innerHTML;
    if (button) { button.disabled = true; button.textContent = "TRANSMITTING..."; }
    if (formStatus) formStatus.textContent = "";
    try {
      const response = await fetch(form.action, {
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error("Message could not be sent");
      form.reset();
      if (formStatus) formStatus.textContent = "MESSAGE SENT — THANK YOU.";
      if (button) button.textContent = "TRANSMISSION COMPLETE ✓";
    } catch (error) {
      if (formStatus) formStatus.textContent = "TRANSMISSION FAILED. PLEASE EMAIL DIRECTLY.";
      if (button) button.textContent = "TRY AGAIN ↗";
      console.error(error);
    } finally {
      window.setTimeout(() => {
        if (button) { button.disabled = false; button.innerHTML = original || "SEND TRANSMISSION"; }
      }, 3200);
    }
  });
})();