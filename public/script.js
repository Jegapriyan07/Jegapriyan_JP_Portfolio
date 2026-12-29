(() => {
  "use strict";

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ========================================================================
     1. Content Data (Synced with Jegapriyan D's Latest Resume)
     ======================================================================== */

  const ABOUT_TOKENS = [
    { text: "I’m" },
    { text: "Jegapriyan D,", className: "word-bold text-gradient-name" },
    { text: "an AI engineer offering freelance automation services and an electronics student in Chennai." },
    { text: "At Zoho Analytics,", className: "word-strong" },
    { text: "I shipped a web page builder and developed a workflow that turns discovery calls into requirements for client approval. I’m building an agent to turn those approved requirements into live dashboards." },
    { text: "I bring that same review process to my studio work.", className: "word-strong" },
    { text: "I sit with the people doing the work, automate well-defined workflows and leave the decisions that matter with them." }
  ].flatMap(({ text, className }) => text.split(" ").map(word => ({ text: word, className })));

  const STACK_ROWS = [
    {
      items: [
        "LLM Integration",
        "AI Agents",
        "Agentic Workflows",
        "Prompt Engineering",
        "RAG",
        "MCP (Model Context Protocol)",
        "Workflow Automation",
        "Human-in-the-Loop Systems",
        "Claude API"
      ],
      copies: 2,
      duration: 54,
      reverse: false
    },
    {
      items: [
        "Python",
        "JavaScript",
        "Java",
        "C",
        "C++",
        "Node.js",
        "Express.js",
        "REST APIs",
        "PostgreSQL",
        "MongoDB"
      ],
      copies: 3,
      duration: 46,
      reverse: true
    },
    {
      items: [
        "Pydantic",
        "Chroma",
        "Zoho Analytics",
        "Scikit-learn",
        "OpenCV",
        "EasyOCR",
        "YOLO",
        "Real-time Object Detection",
        "Socket.IO"
      ],
      copies: 2,
      duration: 58,
      reverse: false
    },
    {
      items: [
        "Cursor",
        "Git",
        "GitHub",
        "Excel",
        "DSA",
        "OOPs",
        "BEM Architecture",
        "Zoho Puvi Design Tokens",
        "7-Breakpoint Responsive UI"
      ],
      copies: 3,
      duration: 50,
      reverse: true
    }
  ];

  const SKILLS = [
    {
      name: "AI agents & automation",
      path: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l3 3m6 6 3 3M6 18l3-3m6-6 3-3M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0",
      description: "I design agents that gather evidence, ask for missing details and stop for approval. My requirements workflow hands a client-approved specification to the dashboard agent I’m developing.",
      tools: ["Claude API", "RAG", "MCP", "Pydantic"]
    },
    {
      name: "Custom tools & integration",
      path: "M8 6H3v12h5m8-12h5v12h-5M6 12h12m-4-4 4 4-4 4",
      description: "I connect internal tools to the systems a team relies on. I map metrics to workspace metadata, prepare queries for analyst review and design data pipelines for dashboards.",
      tools: ["Python", "REST APIs", "Zoho Analytics", "Excel"]
    },
    {
      name: "Full-stack development",
      path: "m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5",
      description: "I build responsive interfaces, APIs and real-time dashboards. For EMIQ, I brought live sensor readings into a web dashboard that highlights air-quality risks.",
      tools: ["JavaScript", "Node.js", "PostgreSQL", "Socket.IO"]
    },
    {
      name: "ML & computer vision",
      path: "M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5m5-3a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
      description: "I work with live images and time-series data. I combined plate detection with optical character recognition for Parivahan and used a Random Forest model for environmental forecasts.",
      tools: ["YOLO", "OpenCV", "EasyOCR", "scikit-learn"]
    }
  ];

  const PROJECTS = [
    {
      category: "Zoho Analytics · Stage 1 of 2",
      name: "AI Requirements Intelligence & PRD Automation",
      label: "PRD workflow",
      description: "I built a workflow that separates facts from assumptions in discovery transcripts. Analysts validate field mappings and resolve gaps in Excel. The result is a testable specification for client approval, the starting point for stage two.",
      alt: "Transcripts and stakeholder answers feed metadata mapping, Excel validation and a final requirements document.",
      image: null,
      primaryLabel: "GitHub Repo",
      primaryHref: "https://github.com/Jegapriyan07/Zoho_PRD_Automation",
      secondaryLabel: "LinkedIn",
      secondaryHref: "https://www.linkedin.com/posts/jegapriyan-d-76a066340_zoho-zohoanalytics-summerintern-activity-7474852801328635904-u7GN"
    },
    {
      category: "Zoho Analytics · Stage 2 of 2 · In development",
      name: "Approved PRD to Live Dashboard",
      label: "Dashboard",
      description: "I’m building a separate AI analytics delivery agent. It will read the approved PRD from stage one, map metrics to data, generate a query pipeline and create a live dashboard in the customer’s authorized analytics workspace.",
      alt: "An approved specification feeds metric mapping and a query pipeline for a proposed live dashboard.",
      image: "assets/projects/dashboard-agent.svg",
      primaryLabel: "Case study",
      primaryHref: "consulting/#delivery",
      primaryInternal: true,
      secondaryLabel: "Stage one",
      secondaryHref: "consulting/#requirements",
      secondaryInternal: true
    },
    {
      category: "Zoho Analytics · Web development",
      name: "AI page builder",
      label: "Page builder",
      description: "I built an agent that reads a Zoho Writer brief, selects matching layouts from local templates and a catalogue of 630 pages, then assembles the HTML, CSS and JavaScript. The team uses it daily to build pages across seven screen sizes.",
      alt: "A Writer brief is split into sections, matched to reference layouts, styled with design tokens and rendered as a responsive page.",
      image: "assets/projects/zoho-page-builder.svg",
      primaryLabel: "GitHub Repo",
      primaryHref: "https://github.com/Jegapriyan07/Zoho_Website_Automation",
      secondaryLabel: "LinkedIn",
      secondaryHref:
        "https://www.linkedin.com/posts/jegapriyan-d-76a066340_zoho-zohoanalytics-summerintern-activity-7474852801328635904-u7GN"
    },
    {
      category: "Computer vision · Real time",
      name: "Parivahan Sewa",
      label: "Parivahan",
      description: "I used YOLO and EasyOCR to detect number plates and read registration numbers. A Node.js server streams the results over Socket.IO, so operators can review vehicle records as they arrive.",
      alt: "Number plate detection and recognition illustration.",
      image: "assets/projects/parivahan-sewa.svg",
      primaryLabel: "GitHub Repo",
      primaryHref: "https://github.com/Jegapriyan07/Parivahan-sewa-1",
      secondaryLabel: "Get in Touch",
      secondaryHref: "#contact",
      secondaryInternal: true
    },
    {
      category: "Team Nesavu · IIT Delhi",
      name: "Nesavu / LoomOS",
      label: "Nesavu",
      description: "I helped build a voice-guided app that lets handloom weavers plan what to weave and track expected payments. Our five-person team won silver in our theme at the National Handloom Hackathon at IIT Delhi.",
      alt: "Interlaced threads representing the Nesavu handloom project.",
      image: "assets/projects/loomos.svg",
      primaryLabel: "IIT Delhi Milestone",
      primaryHref: "#milestones",
      primaryInternal: true,
      secondaryLabel: "GitHub",
      secondaryHref: "https://github.com/Jegapriyan07/Nesavu"
    },
    {
      category: "Team Difficilis · Ecotronics",
      name: "EMIQ Platform",
      label: "EMIQ",
      description: "I built the software and web dashboard for a live air-quality monitor. Node.js and PostgreSQL collect readings, and a Random Forest model estimates pollution trends. Our prototype won third place and ₹20,000.",
      alt: "Air quality index and environmental sensor data illustration.",
      image: "assets/projects/emiq.svg",
      primaryLabel: "Live Demo",
      primaryHref: "https://eco-emiq.vercel.app/login",
      secondaryLabel: "GitHub",
      secondaryHref: "https://github.com/Jegapriyan07/eco-emiq"
    },
    {
      category: "Team KairosX · Aquaculture",
      name: "AquaSentry App",
      label: "AquaSentry",
      description: "Farmers can report changes in fish health in three languages, even offline. We combined their reports with ESP32 water readings. A FastAPI service flags potential outbreaks so fisheries officers can investigate and issue local advisories.",
      alt: "A fish surrounded by monitoring points representing an aquaculture sensor network.",
      image: "assets/projects/aquasentry.svg",
      primaryLabel: "GitHub Repo",
      primaryHref: "https://github.com/Jegapriyan07/AQUA-sentry-app",
      secondaryLabel: "Architecture",
      secondaryHref: "https://github.com/Jegapriyan07/AQUA-sentry-app#architecture-at-a-glance"
    }
  ];

  const MILESTONES = [
    {
      name: "Zoho Summer Cohort",
      category: "internship",
      date: "Jun 2026 — Present",
      venue: "Zoho Corporation · Chennai",
      stat: "Extended",
      tagline: "AI Automation Engineer Intern · Analytics",
      detail: "I joined the Zoho Analytics summer cohort on 16 June 2026 to work on AI automation and frontend development. My internship was extended after the initial three months. The team now uses my page builder in its daily work.",
      specs: ["Zoho Corp", "Zoho Analytics", "Extended"],
      badge: "INTERNSHIP",
      image: "assets/profile.jpg",
      url: "https://www.linkedin.com/posts/jegapriyan-d-76a066340_zoho-zohoanalytics-summerintern-activity-7474852801328635904-u7GN",
      cta: "View LinkedIn Post"
    },
    {
      name: "Nesavu · IIT Delhi",
      alt: "Team Nesavu wearing medals outside the Indian Institute of Technology Delhi",
      category: "hackathon",
      date: "Aug 2026",
      venue: "IIT Delhi · Govt of India",
      stat: "Silver Medal",
      tagline: "Top 10 National Finalist · LoomOS",
      detail: "Our five-person team won silver in the livelihood and financial inclusion theme at the National Handloom Hackathon. We built Nesavu, a voice-guided tool that helps weavers plan production and track payments.",
      specs: ["IIT Delhi", "100 Teams", "Govt of India"],
      badge: "SILVER",
      image: "assets/gallery/nesavu-delhi.jpg",
      url: "https://github.com/Jegapriyan07/Nesavu",
      cta: "View on GitHub"
    },
    {
      name: "Ecotronics Hackathon",
      category: "hackathon",
      date: "Feb 2026",
      venue: "SRM × BU Soft · Chennai",
      stat: "₹20,000 Prize",
      tagline: "3rd Place · 24h Air Quality Prototype",
      detail: "I handled software and web development for Team Difficilis. Our dashboard showed live pollutant levels and highlighted risk zones. We took third place at Ecotronics and won ₹20,000.",
      specs: ["24h Sprint", "SRM × BU Soft", "2nd Runner-Up"],
      badge: "PODIUM",
      image: "assets/gallery/ecotronics-card.jpg",
      url: "https://www.linkedin.com/posts/jegapriyan-d-76a066340_ecotronics-hackathon-growthjourney-ugcPost-7445527163329736704--wSO",
      cta: "View LinkedIn Post"
    },
    {
      name: "Central India Hackathon",
      category: "hackathon",
      date: "Jan 2026",
      venue: "Suryodaya College · Nagpur",
      stat: "SDG 3 Finalist",
      tagline: "Air quality and public health · CIH 3.0",
      detail: "At CIH 3.0 in Nagpur, Team Difficilis built a live air-quality dashboard in 24 hours. We mapped pollutant levels to risk zones and explained what they meant for public health. We revisited this idea at Ecotronics.",
      specs: ["2,500+ Regs", "Top 100 Finalist", "SDG-3 Health"],
      badge: "TOP 3",
      image: "assets/gallery/hackathon-card.jpg",
      url: "https://www.linkedin.com/posts/jegapriyan-d-76a066340_sometimes-outcomes-are-declared-sometimes-ugcPost-7434271361935773696-iAx4",
      cta: "View LinkedIn Post"
    },
    {
      name: "Vidyutrenz '26",
      category: "campus",
      date: "Feb 2026",
      venue: "Chennai Institute of Technology",
      stat: "Web Development Head",
      tagline: "Web Development Head · ECE Department Symposium",
      detail: "Served as Web Development Head for VIDYUTRENZ ’26, the ECE departmental technical symposium at Chennai Institute of Technology. Led the website development effort and built the event platform as the sole developer, covering student registration, schedules and event workflows.",
      specs: ["Web Development Head", "Project Management", "Solo Developer"],
      badge: "LEADERSHIP",
      image: "assets/gallery/vidyutrenz-web-head.jpg",
      alt: "Jegapriyan’s VIDYUTRENZ ’26 Web Development Head ID card",
      url: "https://vidyutrenz-26.vercel.app/",
      cta: "Open Live Site"
    },
    {
      name: "DSA & Academics",
      category: "campus",
      date: "2024 — 2028",
      venue: "B.E. ECE · CIT Chennai",
      stat: "150+ solved",
      tagline: "150+ LeetCode · 360+ SkillRack · CIT ECE",
      detail: "Consistent algorithmic problem solving with 150+ LeetCode problems solved and 360+ SkillRack challenges alongside B.E. Electronics & Communication coursework at Chennai Institute of Technology.",
      specs: ["150+ LeetCode", "360+ SkillRack", "DSA & OOPs"],
      badge: "METRICS",
      image: "assets/gallery/cp-stats.svg",
      url: "https://leetcode.com/JEGAPRIYAN_D/",
      cta: "Open LeetCode"
    }
  ];

  /* ========================================================================
     2. Populate Dynamic DOM Sections
     ======================================================================== */

  function renderAboutText() {
    const el = document.getElementById("about-scrub-text");
    if (!el) return;
    el.innerHTML = ABOUT_TOKENS.map(
      (t) => `<span class="word ${t.className || ""}">${t.text}</span>`
    ).join(" ");
  }

  function renderMarquees() {
    const container = document.getElementById("stack-marquee-container");
    if (!container) return;
    container.innerHTML = STACK_ROWS.map((row) => {
      const repeated = Array.from({ length: row.copies }, () => row.items).flat();
      const allItems = [...repeated, ...repeated];
      const pills = allItems
        .map(
          (item) =>
            `<span class="stack-pill"><span class="stack-pill__dot"></span>${item}</span>`
        )
        .join("");
      return `
        <div class="marquee-row" aria-hidden="true">
          <div class="marquee-track" style="--marquee-duration:${row.duration}s;--marquee-direction:${row.reverse ? "reverse" : "normal"}">
            ${pills}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderExperience() {
    const menu = document.getElementById("skills-menu");
    const detail = document.getElementById("skill-detail");
    menu.innerHTML = SKILLS.map(skill => `
      <button type="button" aria-pressed="false" aria-controls="skill-detail">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${skill.path}"/></svg>
        ${skill.name}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
      </button>`).join("");
    const buttons = Array.from(menu.children);
    function showSkill(index) {
      const skill = SKILLS[index];
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
      detail.innerHTML = `<p>${skill.description}</p><ul>${skill.tools.map(tool => `<li>${tool}</li>`).join("")}</ul>`;
      if (!reducedMotion()) detail.animate([{ opacity: .25, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], {duration: 300});
    }
    buttons.forEach((b, i) => b.addEventListener("click", () => showSkill(i)));
    showSkill(0);
  }

  function renderProjects() {
    const deck = document.getElementById("project");
    const stage = document.getElementById("projects-list");
    const picker = deck.querySelector(".deck-picker");
    const count = document.getElementById("slide-count");
    const announcement = document.getElementById("slide-update");
    const viewer = document.getElementById("work-viewer");
    const number = n => String(n).padStart(2, "0");
    const external = 'target="_blank" rel="noopener noreferrer"';
    const arrow = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" stroke="currentColor" fill="none" stroke-width="1.6"/></svg>';
    const total = PROJECTS.length;
    stage.innerHTML = PROJECTS.map((p,i) => `
      <article class="work-slide${p.image ? "" : " work-slide--text-only"}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${total}" inert>
        ${p.image ? `<button type="button" class="work-media" aria-label="Enlarge ${p.name} illustration"><img src="${p.image}" alt="${p.alt}" draggable="false" decoding="async" /><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5"/></svg></span></button>` : ""}
        <div class="work-copy">
          <p class="micro">${p.category}</p>
          <h3 class="${i < 2 ? "analytics-title" : ""}">${p.name}</h3>
          <p class="work-summary">${p.description}</p>
          <div class="work-links">
            <a href="${p.primaryHref}" ${p.primaryInternal ? "" : external} class="btn-pill-accent">${p.primaryLabel} ${arrow}</a>
            <a href="${p.secondaryHref}" ${p.secondaryInternal ? "" : external} class="btn-pill-outline">${p.secondaryLabel} ${arrow}</a>
            ${i === 0 ? '<a class="btn-pill-outline" href="consulting/#requirements">Case study</a>' : ""}
          </div>
        </div>
      </article>`).join("");
    picker.innerHTML = PROJECTS.map((p,i)=>`<button type="button" aria-label="Show ${p.name}"><span>${number(i+1)}</span>${p.label}</button>`).join("");
    const slides = Array.from(stage.children);
    const selectors = Array.from(picker.children);
    let index = 0;
    const autoToggle = document.getElementById("project-auto-toggle");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let autoplay = !motion.matches;
    let timer = null, inView = false, hovering = false, pressing = false;
    const focusInDeck = () => deck.contains(document.activeElement) && document.activeElement.matches(":focus-visible");
    const eligible = () => autoplay && inView && !document.hidden && !hovering && !pressing && !focusInDeck() && !viewer.open;
    function schedule() {
      clearTimeout(timer);
      timer = null;
      if (!eligible()) return;
      timer = setTimeout(() => {
        if (eligible()) show(index + 1, 1, true);
      }, 5000);
    }
    function syncToggle() {
      autoToggle.setAttribute("aria-pressed", String(!autoplay));
      autoToggle.textContent = autoplay ? "Pause auto-advance" : "Play auto-advance";
    }
    function show(next, direction = Math.sign(next - index), automatic = false) {
      const previous = slides[index];
      index = (next + total) % total;
      const current = slides[index];
      if (previous !== current && previous.contains(document.activeElement)) selectors[index].focus({preventScroll:true});
      slides.forEach((slide, i) => {
        slide.inert = i !== index;
        selectors[i].setAttribute("aria-pressed", String(i === index));
        slide.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
      });
      count.textContent = number(index + 1) + " / " + number(total);
      announcement.setAttribute("aria-live", automatic ? "off" : "polite");
      announcement.textContent = `${PROJECTS[index].name}, project ${index+1} of ${total}`;
      schedule();
      if (previous === current || reducedMotion()) return;
      const timing = { duration: 540, easing: "cubic-bezier(.2,.7,.16,1)" };
      previous.animate([{visibility:"visible", opacity:1}, {visibility:"visible", opacity:0, transform:`translateX(${-direction*12}%) scale(.97)`}], { duration: 280, easing:"ease-out" });
      current.querySelector(".work-media")?.animate([{transform:`translateX(${direction*30}%) scale(.89)`, opacity:0}, {transform:"none",opacity:1}], timing);
      Array.from(current.querySelector(".work-copy").children).forEach((el, i) => {
        el.animate([{opacity:0,transform:`translateX(${direction*65}px)`},{opacity:1,transform:"none"}], {...timing,delay:40+i*45,fill:"backwards"});
      });
    }
    selectors.forEach((b,i)=>b.addEventListener("click",()=>show(i)));
    document.getElementById("project-prev").addEventListener("click",()=>show(index-1));
    document.getElementById("project-next").addEventListener("click",()=>show(index+1));
    document.getElementById("project-edge-next").addEventListener("click",()=>show(index+1));
    autoToggle.addEventListener("click", () => { autoplay = !autoplay; syncToggle(); schedule(); });
    syncToggle();
    motion.addEventListener("change", e => { if (e.matches) { autoplay = false; syncToggle(); schedule(); } });
    const observed = deck.querySelector(".deck-stage-wrap");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= .30;
        // If a section scrolls under a stationary mouse, preserve the viewed slide.
        hovering = matchMedia("(hover: hover)").matches && deck.matches(":hover");
        schedule();
      }, {threshold: [0, .30]}).observe(observed);
    } else {
      const updateView = () => {
        const r = observed.getBoundingClientRect();
        inView = Math.max(0, Math.min(innerHeight,r.bottom) - Math.max(0,r.top)) >= .3 * r.height;
        schedule();
      };
      window.addEventListener("scroll", updateView, {passive:true});
      updateView();
    }
    deck.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hovering = true; schedule(); } });
    deck.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hovering = false; schedule(); } });
    deck.addEventListener("pointerdown", () => { pressing = true; schedule(); });
    window.addEventListener("pointerup", () => { if (pressing) { pressing = false; schedule(); } });
    window.addEventListener("pointercancel", () => { if (pressing) { pressing = false; schedule(); } });
    deck.addEventListener("focusin", schedule);
    deck.addEventListener("focusout", () => setTimeout(schedule,0));
    document.addEventListener("visibilitychange", schedule);
    viewer.addEventListener("close", schedule);
    deck.addEventListener("keydown", e=>{
      if (viewer.open || e.altKey || e.metaKey || e.ctrlKey) return;
      const keys = {ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:total-1};
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      show(keys[e.key]);
      if (picker.contains(e.target)) selectors[index].focus({preventScroll:true});
    });
    let touch;
    let swipeTime = -Infinity;
    stage.addEventListener("touchstart",e=>{touch = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
    stage.addEventListener("touchend",e=>{
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.clientX;
      const dy = e.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > Math.max(40,Math.abs(dy)*1.5)) {
        swipeTime = performance.now();
        show(index + (dx < 0 ? 1 : -1));
      }
    },{passive:true});
    stage.addEventListener("touchcancel",()=>{touch = null;});
    stage.addEventListener("click",e=>{
      if (performance.now() - swipeTime < 350) { e.preventDefault(); return; }
      if (e.target.closest('a[href="#milestones"]')) {
        const filter = document.querySelector('[data-filter="hackathon"]');
        filter?.click();
      }
      if (!e.target.closest(".work-media")) return;
      const p = PROJECTS[index];
      viewer.querySelector("img").src = p.image;
      viewer.querySelector("img").alt = p.alt;
      viewer.querySelector("h3").textContent = p.name;
      viewer.showModal();
      schedule();
      viewer.querySelector("figure").scrollLeft = 0;
    });
    viewer.querySelector("button").addEventListener("click",()=>viewer.close());
    viewer.addEventListener("click",e=>{ if (e.target === viewer) viewer.close(); });
    show(0);
  }

  /* ========================================================================
     3. Navigation & Progress Bar
     ======================================================================== */

  function initNav() {
    const nav = document.getElementById("site-nav");
    const progress = document.getElementById("nav-progress");
    const toggle = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const desktopLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileLinks = Array.from(document.querySelectorAll(".mobile-menu__link"));
    const brandLink = document.querySelector(".nav-brand");

    setTimeout(() => nav?.classList.add("is-ready"), 100);

    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(y / max, 1) : 0;
      nav?.classList.toggle("is-scrolled", y > 24);
      if (progress) progress.style.transform = `scaleX(${pct})`;
      ticking = false;
    };

    updateScroll();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );

    const sections = desktopLinks.map(link => link.dataset.nav)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            desktopLinks.forEach((link) => {
              const active = link.dataset.nav === id;
              link.classList.toggle("is-active", active);
              if (active) link.setAttribute("aria-current", "true");
              else link.removeAttribute("aria-current");
            });
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      sections.forEach((sec) => io.observe(sec));
    }

    let menuOpen = false;
    const setMenu = (open) => {
      menuOpen = open;
      toggle?.classList.toggle("is-open", open);
      toggle?.setAttribute("aria-expanded", String(open));
      toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileMenu?.classList.toggle("is-open", open);
      mobileMenu?.setAttribute("aria-hidden", String(!open));
      nav?.classList.toggle("is-menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle?.addEventListener("click", () => setMenu(!menuOpen));
    [...mobileLinks, brandLink].filter(Boolean).forEach((el) =>
      el.addEventListener("click", () => {
        if (menuOpen) setMenu(false);
      })
    );
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenu(false);
        toggle?.focus();
      }
    });
  }

  /* ========================================================================
     4. Hero Preloader (Kinetic Wordmark -> Morph -> Split + WebGL2 Mosaic)
     ======================================================================== */

  function measureGlyph(char, el, height) {
    try {
      const ctx = document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText(char);
      if (!Number.isFinite(m.actualBoundingBoxLeft)) return null;
      const base =
        (height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 +
        m.fontBoundingBoxAscent;
      return {
        cx: (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
        bottom: base + m.fontBoundingBoxDescent,
        height: m.fontBoundingBoxAscent + m.fontBoundingBoxDescent
      };
    } catch {
      return null;
    }
  }

  function initHero() {
    const hero = document.getElementById("home");
    const splitHeading = document.getElementById("hero-split-heading");
    const stage = document.getElementById("wordmark-stage");
    const wordmarkText = document.getElementById("wordmark-text");
    const dot = document.getElementById("wordmark-dot");
    const glow = document.getElementById("wordmark-glow");
    const skipIntro = reducedMotion() || location.hash || typeof gsap === "undefined";
    const mosaic = skipIntro || location.protocol === "file:" ? null : initMosaicPortrait();
    function reveal() {
      stage.hidden = true;
      stage.style.display = "none";
      splitHeading.classList.add("is-visible");
      hero.classList.add("is-portrait-ready");
      mosaic?.play();
    }
    if (skipIntro) {
      reveal();
      return;
    }
    // Keep links and scrolling usable throughout the short intro.
    const safetyUnlock = setTimeout(reveal, 2100);
    const letters = Array.from(wordmarkText.querySelectorAll(".wordmark-letter"));
    const pivotIdx = 6; // 'I' in JEGAPRIYAN
    const pivot = letters[pivotIdx];
    const others = letters.map((_, idx) => idx).filter((idx) => idx !== pivotIdx);

    gsap.set(letters, { opacity: 0 });
    gsap.set(dot, { opacity: 0 });

    Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((resolve) => setTimeout(resolve, 900))
    ]).then(() => {
      const stageRect = stage.getBoundingClientRect();
      const fontSize = parseFloat(getComputedStyle(wordmarkText).fontSize) || 16;
      const boxes = letters.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left - stageRect.left,
          top: r.top - stageRect.top,
          w: r.width,
          h: r.height,
          cx: r.left - stageRect.left + r.width / 2,
          cy: r.top - stageRect.top + r.height / 2
        };
      });

      const pBox = boxes[pivotIdx];
      const gm = measureGlyph("I", pivot, pBox.h) || {
        cx: pBox.w / 2,
        bottom: pBox.h,
        height: pBox.h * 0.78
      };
      const origin = { x: pBox.left + gm.cx, y: pBox.top + gm.bottom };
      const dotSize = fontSize * 0.22;
      const dropStart = -(stageRect.top + origin.y) - fontSize;
      const glowSize = fontSize * 2.5;

      gsap.set(pivot, {
        transformOrigin: `${(gm.cx / pBox.w) * 100}% ${(gm.bottom / pBox.h) * 100}%`
      });
      gsap.set(dot, {
        width: dotSize,
        height: dotSize,
        left: origin.x - dotSize / 2,
        top: origin.y + fontSize * 0.1
      });

      const arcPoint = (deg) => {
        const rad = (deg * Math.PI) / 180;
        return {
          x: origin.x + Math.sin(rad) * gm.height,
          y: origin.y - Math.cos(rad) * gm.height
        };
      };

      const flashGlow = (tl, pt, peak, at) => {
        tl.set(glow, { width: glowSize, height: glowSize, left: pt.x - glowSize / 2, top: pt.y - glowSize / 2 }, at)
          .to(glow, { opacity: peak, duration: 0.05, ease: "none" }, at)
          .to(glow, { opacity: 0, duration: 0.34, ease: "power2.out" }, at + 0.05);
      };

      const launchLetter = (tl, idx, launchPt, at) => {
        const el = letters[idx];
        const b = boxes[idx];
        const dx = launchPt.x - b.cx;
        const dy = launchPt.y - b.cy;
        const dur = 0.44 + Math.min(Math.abs(dx) / 950, 0.26);
        const peakY = -(Math.abs(dx) * 0.28 + fontSize * 0.22);
        const rot = (dx > 0 ? -1 : 1) * gsap.utils.random(160, 280);

        tl.set(el, { x: dx, y: dy, rotation: rot, scale: 0.3, opacity: 0, transformOrigin: "50% 50%" }, at)
          .to(el, { opacity: 1, scale: 1, duration: dur * 0.45 }, at)
          .to(el, { x: 0, duration: dur, ease: "power1.out" }, at)
          .to(el, { y: Math.min(dy, 0) + peakY, duration: dur * 0.45, ease: "power2.out" }, at)
          .to(el, { y: 0, duration: dur * 0.55, ease: "power2.in" }, at + dur * 0.45)
          .to(el, { rotation: 0, duration: dur, ease: "power2.out" }, at)
          .to(el, { y: -fontSize * 0.05, duration: 0.08, ease: "power2.out" }, at + dur)
          .to(el, { y: 0, duration: 0.14, ease: "power2.in" }, at + dur + 0.08);
        return at + dur;
      };

      const tiltAndFling = (tl, deg, idxs, at) => {
        if (!idxs.length) return at;
        const launchPt = arcPoint(deg);
        tl.to(pivot, { rotation: deg, duration: 0.34, ease: "back.out(1.4)" }, at)
          .to(pivot, { rotation: deg + (deg < 0 ? 6 : -6), duration: 0.07 }, at + 0.28)
          .to(pivot, { rotation: deg, duration: 0.26, ease: "elastic.out(1, 0.5)" }, at + 0.35);

        let end = at;
        idxs.forEach((idx, k) => {
          const t0 = at + 0.28 + k * 0.075;
          flashGlow(tl, launchPt, Math.max(0.15, 0.45 - k * 0.07), t0);
          end = Math.max(end, launchLetter(tl, idx, launchPt, t0));
        });
        return end;
      };

      const mainTl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          clearTimeout(safetyUnlock);
          reveal();
        }
      });
      mainTl.timeScale(4.3);

      const introTl = gsap.timeline({ defaults: { ease: "power2.out" } });
      const bounceH = fontSize * 0.38;
      introTl
        .set(dot, { opacity: 1, y: dropStart, scale: 1 }, 0)
        .to(dot, { y: 0, duration: 0.42, ease: "power2.in" }, 0)
        .to(dot, { scaleX: 0.82, scaleY: 1.22, duration: 0.28, ease: "power1.in" }, 0.14)
        .to(dot, { scaleX: 1.4, scaleY: 0.52, duration: 0.06 }, 0.42)
        .to(dot, { y: -bounceH, duration: 0.2 }, 0.48)
        .to(dot, { scaleX: 1, scaleY: 1, duration: 0.18 }, 0.48)
        .to(dot, { y: 0, duration: 0.18, ease: "power2.in" }, 0.68)
        .to(dot, { scaleX: 1.2, scaleY: 0.74, duration: 0.05 }, 0.86)
        .to(dot, { scaleX: 1, scaleY: 1, duration: 0.36, ease: "elastic.out(1, 0.42)" }, 0.91);

      flashGlow(introTl, origin, 0.4, 0.42);
      flashGlow(introTl, origin, 0.24, 0.86);

      const pBounce = fontSize * 0.13;
      introTl
        .set(pivot, { opacity: 1, y: dropStart, rotation: 0 }, 0.8)
        .to(pivot, { y: 0, duration: 0.34, ease: "power2.in" }, 0.8)
        .to(pivot, { scaleX: 1.32, scaleY: 0.64, duration: 0.06 }, 1.14)
        .to(pivot, { y: -pBounce, duration: 0.1 }, 1.2)
        .to(pivot, { scaleX: 1, scaleY: 1, duration: 0.12 }, 1.2)
        .to(pivot, { y: 0, duration: 0.1, ease: "power2.in" }, 1.3)
        .to(pivot, { scaleX: 1, scaleY: 1, duration: 0.36, ease: "elastic.out(1, 0.4)" }, 1.45)
        .fromTo(pivot, { rotation: -9 }, { rotation: 0, duration: 0.46, ease: "elastic.out(1, 0.36)" }, 1.19);

      flashGlow(introTl, origin, 0.6, 1.14);

      mainTl.add(introTl.timeScale(0.65), 0);

      const leftIdxs = others.filter((idx) => idx < pivotIdx).reverse();
      const rightIdxs = others.filter((idx) => idx > pivotIdx);
      let cursor = 1.4 / 0.65;
      cursor = tiltAndFling(mainTl, -63, leftIdxs, cursor);
      cursor = tiltAndFling(mainTl, 63, rightIdxs, leftIdxs.length ? cursor - 0.32 : cursor);

      mainTl
        .to(pivot, { rotation: 0, duration: 0.42, ease: "elastic.out(1, 0.55)" }, cursor - 0.14)
        .to(dot, { opacity: 0, scale: 0, duration: 0.24, ease: "power2.in" }, cursor - 0.1);
    });
  }

  /* ========================================================================
     5. WebGL2 Mosaic Particle Portrait
     ======================================================================== */

  function initMosaicPortrait() {
    const canvas = document.getElementById("hero-canvas");
    const anchor = document.getElementById("hero-portrait-anchor");
    if (!canvas || !anchor || typeof Path2D === "undefined") return null;
    const view = anchor.viewBox.baseVal;
    const outline = new Path2D(anchor.querySelector("path").getAttribute("d"));
    let startTime = null;

    const controller = {
      play() {
        if (startTime !== null) return;
        startTime = performance.now() / 1000 - (reducedMotion() ? 100 : 0);
      }
    };


    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false
    });

    const fallback = () => {
      canvas.style.display = "none";
    };

    canvas.addEventListener("webglcontextlost", fallback);
    if (!gl) {
      fallback();
      return controller;
    }

    const VERT_SRC = `#version 300 es
precision highp float;
in vec2 aHome;
in vec3 aAir;
in vec4 aInfo;
in vec3 aCell;
in vec3 aColor;

uniform vec2 uRes;
uniform vec4 uRect;
uniform float uCell;
uniform float uDpr;
uniform float uTime;
uniform float uReveal;
uniform float uScatter;
uniform vec2 uMouse;

out vec2 vCell;
out vec3 vColor;
out float vBright;
out float vLand;
out float vAlpha;
out float vPhase;

float inOut(float t) { return t < 0.5 ? 4.0*t*t*t : 1.0 - pow(-2.0*t + 2.0, 3.0) / 2.0; }

void main() {
  float bright = aInfo.x;
  float delay  = aInfo.y;
  float dur    = aInfo.z;
  float phase  = aInfo.w;
  float depth  = aAir.z;
  bool dust    = aCell.z > 0.5;

  vec2 drift = vec2(sin(uTime*0.31 + phase*6.283), cos(uTime*0.23 + phase*9.1))
             * (6.0 + 20.0*(1.0 - depth));
  vec2 air  = aAir.xy * uRes + drift;
  vec2 home = uRect.xy + aHome * uRect.zw;

  float appear = smoothstep(0.0, 0.7, uReveal - delay*0.35);
  float fly    = dust ? 0.0 : clamp((uReveal - delay) / dur, 0.0, 1.0);
  float e      = inOut(fly);

  float q = clamp(uScatter*1.7 - phase*0.7, 0.0, 1.0);
  q = q*q;

  float k = e * (1.0 - q);
  vec2 pos = mix(air, home, k);

  vec2 d = home - air;
  pos += vec2(-d.y, d.x) * 0.16 * sin(3.14159*k) * (phase - 0.5);

  vec2 m = pos - uMouse;
  float ml = length(m);
  pos += (ml > 0.001 ? m/ml : vec2(0.0)) * smoothstep(100.0, 0.0, ml) * 14.0 * k;

  float land  = smoothstep(0.55, 1.0, k);
  float speck = mix(2.0, 0.9, depth);
  float tile  = uCell * (0.86 + 0.14*bright);
  float size  = mix(speck, tile, land);

  float dustA = dust ? mix(0.55, 0.22, smoothstep(2.0, 4.0, uReveal)) : 1.0;
  vAlpha  = appear * mix(0.30 + 0.55*(1.0 - depth), 1.0, land) * dustA;
  vBright = bright;
  vLand   = land;
  vCell   = aCell.xy;
  vColor  = aColor;
  vPhase  = phase;

  vec2 clip = pos / uRes * 2.0 - 1.0;
  gl_Position  = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = max(size * uDpr, 1.0);
}`;

    const FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform vec2 uWin;
uniform float uTime;

in vec2 vCell;
in vec3 vColor;
in float vBright;
in float vLand;
in float vAlpha;
in float vPhase;
out vec4 outColor;

void main() {
  vec2 p = abs(gl_PointCoord - 0.5);
  float halfFill = mix(0.48, 0.47, vLand);
  float d = max(p.x, p.y);
  if (d > halfFill) discard;

  vec3 atlasC = texture(uAtlas, vCell + gl_PointCoord * uWin).rgb;
  float twinkle = 0.96 + 0.04*sin(uTime*1.5 + vPhase*47.0);
  // Subtle micro-bevel seam in highlights, crisp broken gap in shadows & edges (eliminates harsh 1px grid bars across skin)
  float seamMask = smoothstep(0.30, 0.47, d);
  float seamDepth = mix(0.32, 0.84, vBright);
  vec3 tile = mix(vColor, vColor * (0.94 + 0.14*atlasC), 0.05) * twinkle * mix(1.0, seamDepth, seamMask);

  vec3 speck = mix(vec3(0.92, 0.90, 0.86), vColor, 0.48);
  vec3 rgb = mix(speck, tile, vLand);
  outColor = vec4(rgb * vAlpha, vAlpha);
}`;

    const compileShader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "shader error");
      }
      return s;
    };

    let program;
    try {
      program = gl.createProgram();
      gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VERT_SRC));
      gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, FRAG_SRC));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || "link error");
      }
    } catch (err) {
      console.error(err);
      fallback();
      return controller;
    }

    gl.useProgram(program);

    const ATLAS_W = 1024;
    const ATLAS_H = 640;
    const WIN_SIZE = 56;
    const CROPS = [
      [0.08, 0.16, 0.84, 0.72],
      [0.10, 0.18, 0.80, 0.70],
      [0.10, 0.22, 0.45, 0.62],
      [0.08, 0.18, 0.82, 0.70]
    ];

    const uLoc = (n) => gl.getUniformLocation(program, n);
    const uniforms = {
      res: uLoc("uRes"),
      rect: uLoc("uRect"),
      cell: uLoc("uCell"),
      dpr: uLoc("uDpr"),
      time: uLoc("uTime"),
      reveal: uLoc("uReveal"),
      scatter: uLoc("uScatter"),
      mouse: uLoc("uMouse"),
      atlas: uLoc("uAtlas"),
      win: uLoc("uWin")
    };

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const buffers = [
      ["aHome", 2],
      ["aAir", 3],
      ["aInfo", 4],
      ["aCell", 3],
      ["aColor", 3]
    ].map(([attr, size]) => {
      const buf = gl.createBuffer();
      const loc = gl.getAttribLocation(program, attr);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buf;
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(uniforms.win, WIN_SIZE / ATLAS_W, WIN_SIZE / ATLAS_H);

    const loadImg = (src) =>
      new Promise((res, rej) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => res(img);
        img.onerror = rej;
        img.src = src;
      });

    const buildAtlas = (imgs) => {
      const c = document.createElement("canvas");
      c.width = ATLAS_W;
      c.height = ATLAS_H;
      const ctx = c.getContext("2d");
      const hw = ATLAS_W / 2;
      const hh = ATLAS_H / 2;
      imgs.slice(0, 4).forEach((img, idx) => {
        const [cx, cy, cw, ch] = CROPS[idx] || [0, 0, 1, 1];
        ctx.drawImage(
          img,
          cx * img.naturalWidth,
          cy * img.naturalHeight,
          cw * img.naturalWidth,
          ch * img.naturalHeight,
          (idx % 2) * hw,
          Math.floor(idx / 2) * hh,
          hw,
          hh
        );
      });
      return c;
    };

    const smoothstep = (e0, e1, x) => {
      const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    const samplePortraitParticles = (img, targetW, visibleRatio) => {
      const cell = Math.min(3.4, Math.max(2.6, targetW / 165));
      const cols = Math.max(30, Math.round(targetW / cell));
      const rows = Math.round(cols * view.height / view.width);
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const ctx = off.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingQuality = "high";
      ctx.scale(cols / view.width, rows / view.height);
      ctx.translate(-view.x, -view.y);
      ctx.translate(595, 240);
      ctx.rotate(7 * Math.PI / 180);
      ctx.translate(-595, -240);
      ctx.clip(outline);
      ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight);

      const data = ctx.getImageData(0, 0, cols, rows).data;
      const lum = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const p = i * 4;
        lum[i] =
          ((0.2126 * data[p] + 0.7152 * data[p + 1] + 0.0722 * data[p + 2]) / 255) *
          (data[p + 3] / 255);
      }

      const maxRow = Math.min(rows, Math.ceil(rows * visibleRatio));
      const home = [];
      const air = [];
      const info = [];
      const cellAttr = [];
      const colorAttr = [];
      const wx = WIN_SIZE / ATLAS_W;
      const wy = WIN_SIZE / ATLAS_H;

      const pushParticle = (hx, hy, bright, rC, gC, bC, isDust) => {
        home.push(hx, hy);
        air.push(Math.random() * 1.2 - 0.1, Math.random() * 1.2 - 0.1, Math.random());
        const delay = 0.08 + Math.random() * 0.35 + hy * 0.2;
        const dur = 0.72 + Math.random() * 0.32;
        info.push(bright, delay, dur, Math.random());
        cellAttr.push(Math.random() * (1 - wx), Math.random() * (1 - wy), isDust ? 1 : 0);
        colorAttr.push(rC, gC, bC);
      };

      for (let r = 0; r < maxRow; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const p = idx * 4;
          const alpha = data[p + 3] / 255 * smoothstep(0, .18, (c + .5) / cols) * (1 - smoothstep(.80, 1, (c + .5) / cols));
          const v = lum[idx];
          const hy = (r + 0.5) / rows;
          const hx = (c + 0.5) / cols;
          // Sparse pixel dissolve at very bottom edge behind PORT FOLIO
          if (hy > 0.89 && Math.random() > (1 - (hy - 0.89) / 0.11)) continue;
          if (alpha < 0.14 || (v < 0.032 && Math.random() < 0.45)) continue;

          // Preserve the original photograph's natural color in particle reveal.
          const luma = v / Math.max(data[p + 3] / 255, 0.001);
          const lifted = Math.min(1, Math.pow(Math.max(luma, 0.01), 0.9) * 1.1);
          const rawR = data[p] / 255;
          const rawG = data[p + 1] / 255;
          const rawB = data[p + 2] / 255;
          const rC = Math.min(1, rawR * 1.10) * alpha;
          const gC = Math.min(1, rawG * 1.10) * alpha;
          const bC = Math.min(1, rawB * 1.10) * alpha;
          pushParticle(hx, hy, Math.min(1, Math.max(0.20, lifted)), rC, gC, bC, false);
        }
      }

      const bodyCount = home.length / 2;
      for (let i = 0; i < Math.round(bodyCount * 0.03); i++) {
        pushParticle(0.5, 0.5, 0.3, 0.9, 0.88, 0.84, true);
      }

      return {
        cell,
        count: home.length / 2,
        home: new Float32Array(home),
        air: new Float32Array(air),
        info: new Float32Array(info),
        cellAttr: new Float32Array(cellAttr),
        colorAttr: new Float32Array(colorAttr)
      };
    };

    let portraitImg = null;
    let lastWidth = -1;
    let count = 0;
    let cellSize = 2.4;
    let running = false;
    let idleAfter = 0;
    let inView = true;
    const baseTime = performance.now() / 1000;
    const isReduced = reducedMotion();
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const uploadGeometry = () => {
      const rect = anchor.getBoundingClientRect();
      if (!portraitImg || rect.width < 10 || Math.abs(rect.width - lastWidth) < 1) return;
      lastWidth = rect.width;
      const cRect = canvas.getBoundingClientRect();
      const visRatio = Math.max(0, Math.min(1, (cRect.bottom - rect.top) / rect.height));
      const geo = samplePortraitParticles(portraitImg, rect.width, visRatio);
      count = geo.count;
      cellSize = geo.cell;
      [geo.home, geo.air, geo.info, geo.cellAttr, geo.colorAttr].forEach((arr, idx) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[idx]);
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      });
    };

    const drawFrame = () => {
      if (!count || startTime === null) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cRect = canvas.getBoundingClientRect();
      const pw = Math.round(cRect.width * dpr);
      const ph = Math.round(cRect.height * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      uploadGeometry();

      const aRect = anchor.getBoundingClientRect();
      const now = performance.now() / 1000;
      const reveal = (now - startTime) * 1.45;
      // Resolve the mosaic into the sharp photograph once the tiles land.
      canvas.style.opacity = String(1 - 0.88 * smoothstep(1.28, 2.1, reveal));
      const scatter = isReduced ? 0 : Math.min(1, Math.max(0, -cRect.top / (cRect.height * 0.7)));

      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;

      gl.viewport(0, 0, pw, ph);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.res, cRect.width, cRect.height);
      gl.uniform4f(uniforms.rect, aRect.left - cRect.left, aRect.top - cRect.top, aRect.width, aRect.height);
      gl.uniform1f(uniforms.cell, cellSize);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform1f(uniforms.time, now - baseTime);
      gl.uniform1f(uniforms.reveal, reveal);
      gl.uniform1f(uniforms.scatter, scatter);
      gl.uniform2f(uniforms.mouse, pointer.x, pointer.y);
      gl.drawArrays(gl.POINTS, 0, count);
      if (reveal > 2.2 && performance.now() > idleAfter) setTicker(false);
    };

    const setTicker = (active) => {
      if (active === running) return;
      running = active;
      if (typeof gsap !== "undefined") {
        if (active) gsap.ticker.add(drawFrame);
        else gsap.ticker.remove(drawFrame);
      } else if (active) {
        const loop = () => {
          if (!running) return;
          drawFrame();
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
      }
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        setTicker(inView && count > 0);
      }).observe(canvas);
    }

    // A still portrait needs no idle animation loop.
    const wake = () => {
      if (!inView || !count) return;
      idleAfter = performance.now() + 400;
      setTicker(true);
    };
    window.addEventListener("resize", wake, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener(
        "pointermove",
        (e) => {
          const r = canvas.getBoundingClientRect();
          wake();
          pointer.tx = e.clientX - r.left;
          pointer.ty = e.clientY - r.top;
          if (pointer.x < -999) {
            pointer.x = pointer.tx;
            pointer.y = pointer.ty;
          }
        },
        { passive: true }
      );
      document.addEventListener("pointerleave", () => {
        wake();
        pointer.tx = pointer.ty = -9999;
        pointer.x = pointer.y = -9999;
      });
    }

    const atlasSources = PROJECTS.slice(0, 4).map(p => p.image).filter(Boolean);
    Promise.all([
      loadImg(anchor.querySelector("image").getAttribute("href")),
      Promise.all(atlasSources.map(loadImg))
    ])
      .then(([pImg, thumbs]) => {
        portraitImg = pImg;
        const tex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buildAtlas(thumbs));
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.uniform1i(uniforms.atlas, 0);
        uploadGeometry();
        setTicker(inView && count > 0);
      })
      .catch((err) => {
        console.warn("Using the static portrait.", err);
        fallback();
      });

    return controller;
  }

  /* ========================================================================
     6. Filterable Milestones Grid & Spotlight Lightbox (#milestones)
     ======================================================================== */

  function initMilestonesGrid() {
    const grid = document.getElementById("milestones-grid");
    const filterBtns = Array.from(document.querySelectorAll(".m-filter"));
    const modal = document.getElementById("milestone-modal");
    if (!grid) return;

    const arrowSvg = `<svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"/></svg>`;

    grid.innerHTML = MILESTONES.map((m, idx) => {
      const targetAttr = m.internal ? "" : `target="_blank" rel="noopener noreferrer"`;
      return `
        <article class="m-card" data-category="${m.category}" data-idx="${idx}"${m.image.includes("vidyutrenz-web-head") ? ' data-portrait-card="true"' : ""}>
          <button type="button" class="m-card__media-btn" data-open-modal="${idx}" aria-label="Inspect ${m.name}">
            <img src="${m.image}" alt="${m.alt || m.name}" loading="lazy" decoding="async" />
            <span class="m-card__scrim" aria-hidden="true"></span>
            <span class="m-card__badge">${m.badge}</span>
          </button>
          <div class="m-card__body">
            <div class="m-card__meta">
              <span>${m.date}</span>
              <span class="m-card__stat">${m.stat}</span>
            </div>
            <h3 class="m-card__title">${m.name}</h3>
            <p class="m-card__desc">${m.detail}</p>
            <div class="m-card__footer">
              <button type="button" class="m-card__inspect" data-open-modal="${idx}">Inspect ${arrowSvg}</button>
              <a href="${m.url}" ${targetAttr} class="m-card__ext">${m.cta}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    const cards = Array.from(grid.querySelectorAll(".m-card"));
    let activeFilter = "all";

    const getVisibleIndices = () =>
      MILESTONES.reduce((acc, m, idx) => {
        if (activeFilter === "all" || m.category === activeFilter) acc.push(idx);
        return acc;
      }, []);

    const applyFilter = (filter) => {
      activeFilter = filter || "all";
      filterBtns.forEach((btn) => {
        const isCurrent = (btn.dataset.filter || "all") === activeFilter;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });
      cards.forEach((card) => {
        const match = activeFilter === "all" || card.dataset.category === activeFilter;
        card.classList.toggle("is-hidden", !match);
      });
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
    });

    // Spotlight Lightbox Modal
    if (!modal) return;
    const modalImg = document.getElementById("m-modal-img");
    const modalBadge = document.getElementById("m-modal-badge");
    const modalCount = document.getElementById("m-modal-count");
    const modalMeta = document.getElementById("m-modal-meta");
    const modalTitle = document.getElementById("m-modal-title");
    const modalDesc = document.getElementById("m-modal-desc");
    const modalLink = document.getElementById("m-modal-link");
    const modalPrev = document.getElementById("m-modal-prev");
    const modalNext = document.getElementById("m-modal-next");

    let currentIdx = 0;

    const renderModal = (idx) => {
      const m = MILESTONES[idx];
      if (!m) return;
      currentIdx = idx;
      const visible = getVisibleIndices();
      const pos = Math.max(0, visible.indexOf(idx));

      if (modalImg) {
        modalImg.src = m.image;
        modalImg.alt = m.alt || m.name;
      }
      if (modalBadge) modalBadge.textContent = m.badge;
      if (modalCount) modalCount.textContent = `${pos + 1} / ${visible.length || MILESTONES.length}`;
      if (modalMeta) modalMeta.textContent = `${m.date} · ${m.venue} · ${m.stat}`;
      if (modalTitle) modalTitle.textContent = m.name;
      if (modalDesc) modalDesc.textContent = `${m.tagline} — ${m.detail}`;
      if (modalLink) {
        modalLink.href = m.url;
        modalLink.innerHTML = `${m.cta} ${arrowSvg}`;
        if (m.internal) {
          modalLink.removeAttribute("target");
          modalLink.removeAttribute("rel");
        } else {
          modalLink.setAttribute("target", "_blank");
          modalLink.setAttribute("rel", "noopener noreferrer");
        }
      }
    };

    const openModal = (idx) => {
      renderModal(idx);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    const stepModal = (dir) => {
      const visible = getVisibleIndices();
      if (!visible.length) return;
      const curPos = visible.indexOf(currentIdx);
      const nextPos = curPos === -1 ? 0 : (curPos + dir + visible.length) % visible.length;
      renderModal(visible[nextPos]);
    };

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-modal]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-open-modal"));
      if (!Number.isNaN(idx)) openModal(idx);
    });

    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });
    modalLink?.addEventListener("click", () => {
      if (MILESTONES[currentIdx]?.internal) closeModal();
    });
    modalPrev?.addEventListener("click", () => stepModal(-1));
    modalNext?.addEventListener("click", () => stepModal(1));

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") stepModal(-1);
      else if (e.key === "ArrowRight") stepModal(1);
    });
  }

  /* ========================================================================
     7. GSAP Scroll Animations (Reveal, Line Mask, Scrub Word Color, Magnetic)
     ======================================================================== */

  function initScrollAnimations() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)"
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions;
        if (!motion) return;

        const ease = "power3.out";
        const startTrigger = "top 88%";

        // [data-reveal]
        const dirs = {
          up: { y: 40 },
          down: { y: -40 },
          left: { x: -48 },
          right: { x: 48 },
          scale: { scale: 0.94 },
          fade: {}
        };
        gsap.utils.toArray("[data-reveal]").forEach((el) => {
          const offset = dirs[el.dataset.reveal] || dirs.up;
          gsap.from(el, {
            ...offset,
            opacity: 0,
            duration: 0.9,
            delay: parseFloat(el.dataset.revealDelay) || 0,
            ease,
            scrollTrigger: { trigger: el, start: startTrigger, once: true }
          });
        });

        // [data-reveal-group]
        gsap.utils.toArray("[data-reveal-group]").forEach((el) => {
          const children = gsap.utils.toArray(":scope > *", el);
          if (!children.length) return;
          gsap.from(children, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease,
            stagger: parseFloat(el.dataset.revealGroup) || 0.08,
            scrollTrigger: { trigger: el, start: startTrigger, once: true }
          });
        });

        // [data-reveal-lines]
        gsap.utils.toArray("[data-reveal-lines]").forEach((el) => {
          const lines = gsap.utils.toArray(".line", el);
          if (!lines.length) return;
          gsap.from(lines, {
            yPercent: 110,
            duration: 1.1,
            ease,
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: "top 90%", once: true }
          });
        });

        // About: Intro headline + scrub word-by-word text reveal
        const introEl = document.querySelector("[data-intro]");
        if (introEl) {
          gsap.from(introEl, {
            y: 100,
            opacity: 0,
            duration: 1,
            ease,
            scrollTrigger: { trigger: "#about", start: "top 70%", once: true }
          });
        }

        const aboutText = document.getElementById("about-scrub-text");
        if (aboutText) {
          if (desktop) {
            gsap.fromTo(
              aboutText.querySelectorAll(".word"),
              { color: "#52525b", opacity: 0.2 },
              {
                color: "#ffffff",
                opacity: 1,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: aboutText,
                  start: "top 85%",
                  end: "bottom 50%",
                  scrub: true
                }
              }
            );
          } else {
            gsap.from(aboutText, {
              y: 24,
              opacity: 0,
              duration: 0.9,
              ease,
              scrollTrigger: { trigger: aboutText, start: "top 90%", once: true }
            });
          }
        }

        // Contact panel reveal + subtle parallax
        const contactPanel = document.querySelector("[data-contact-panel]");
        if (contactPanel) {
          gsap
            .timeline({
              scrollTrigger: { trigger: contactPanel, start: "top 85%", once: true }
            })
            .from(contactPanel, { y: 48, opacity: 0, duration: 1.1, ease })
            .from(
              contactPanel.querySelectorAll("[data-row-inner]"),
              { yPercent: 105, opacity: 0, duration: 0.85, ease, stagger: 0.08 },
              "-=0.75"
            );

          if (desktop) {
            gsap.fromTo(
              contactPanel,
              { yPercent: 3.5 },
              {
                yPercent: -3.5,
                ease: "none",
                scrollTrigger: {
                  trigger: "#contact",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1
                }
              }
            );
          }
        }
      }
    );

    // Magnetic pointer pull
    if (window.matchMedia("(pointer: fine)").matches && !reducedMotion()) {
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const strength = parseFloat(el.dataset.magnetic) || 0.3;
        const qx = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
        const qy = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          qx((e.clientX - (r.left + r.width / 2)) * strength);
          qy((e.clientY - (r.top + r.height / 2)) * strength);
        });
        const reset = () => {
          qx(0);
          qy(0);
        };
        el.addEventListener("pointerleave", reset);
        el.addEventListener("blur", reset);
      });
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  /* ========================================================================
     8. Interactive Architectural Kinetic Monolith (#play — JEGAPRIYAN D)
     ======================================================================== */

  function initPixelGame() {
    const stage = document.getElementById("play-stage");
    const canvas = document.getElementById("play-canvas");
    const ctx = canvas?.getContext("2d");
    const resetBtn = document.getElementById("play-btn");
    const pulseBtn = document.getElementById("play-pulse-btn");
    const telemetryEl = document.getElementById("play-telemetry");
    const liveEl = document.getElementById("play-live");
    const modeBtns = Array.from(document.querySelectorAll(".play-mode-btn"));
    if (!stage || !canvas || !ctx) return;

    const FONT = {
      A: ".###./#...#/#...#/#####/#...#/#...#/#...#",
      B: "####./#...#/#...#/####./#...#/#...#/####.",
      C: ".####/#..../#..../#..../#..../#..../.####",
      D: "####./#...#/#...#/#...#/#...#/#...#/####.",
      E: "#####/#..../#..../####./#..../#..../#####",
      F: "#####/#..../#..../####./#..../#..../#....",
      G: ".###./#...#/#..../#..##/#...#/#...#/.###.",
      H: "#...#/#...#/#...#/#####/#...#/#...#/#...#",
      I: "#####/..#../..#../..#../..#../..#../#####",
      J: "..###/...#./...#./...#./...#./#..#./.##..",
      K: "#...#/#..#./#.#../##.../#.#../#..#./#...#",
      L: "#..../#..../#..../#..../#..../#..../#####",
      M: "#...#/##.##/#.#.#/#...#/#...#/#...#/#...#",
      N: "#...#/##..#/#.#.#/#..##/#...#/#...#/#...#",
      O: ".###./#...#/#...#/#...#/#...#/#...#/.###.",
      P: "####./#...#/#...#/####./#..../#..../#....",
      Q: ".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",
      R: "####./#...#/#...#/####./#.#../#..#./#...#",
      S: ".####/#..../#..../.###./....#/....#/####.",
      T: "#####/..#../..#../..#../..#../..#../..#..",
      U: "#...#/#...#/#...#/#...#/#...#/#...#/.###.",
      V: "#...#/#...#/#...#/#...#/#...#/.#.#./..#..",
      W: "#...#/#...#/#...#/#...#/#.#.#/##.##/#...#",
      X: "#...#/#...#/.#.#./..#../.#.#./#...#/#...#",
      Y: "#...#/#...#/.#.#./..#../..#../..#../..#..",
      Z: "#####/....#/...#./..#../.#.../#..../#####"
    };

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const charUnits = (ch) => (ch === " " ? 3 : 5);
    const wordUnits = (word) => {
      if (!word.length) return 0;
      let total = 0;
      for (let i = 0; i < word.length; i++) {
        total += charUnits(word[i]);
        if (i < word.length - 1) total += 1;
      }
      return total;
    };

    let state = null;
    let raf = 0;
    let lastSize = "";
    let isVisible = true;
    let inViewport = false;
    let mode = "repel";

    const updateTelemetry = (suffix = "ACTIVE") => {
      if (!state) return;
      const label = state.compact
        ? `${mode.toUpperCase()} · ${suffix}`
        : `FIELD: ${mode.toUpperCase()} · ${state.particles.length} NODES · ${suffix}`;
      if (telemetryEl) telemetryEl.textContent = label;
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.fieldMode || "repel";
        modeBtns.forEach((b) => b.classList.toggle("is-active", (b.dataset.fieldMode || "repel") === mode));
        updateTelemetry("READY");
        if (liveEl) liveEl.textContent = `Kinetic field set to ${mode}`;
      });
    });

    const initBoard = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 40 || h < 40) return;
      lastSize = `${w}x${h}`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const compact = w < 580;
      const lines = compact ? ["JEGAPRIYAN", "D"] : ["JEGAPRIYAN D"];
      const maxUnitsW = Math.max(...lines.map(wordUnits));
      const totalUnitsH = lines.length * 7 + (lines.length - 1) * 3;
      const usableW = w * (compact ? 0.88 : 0.84);
      const usableH = h * (compact ? 0.44 : 0.38);
      const cell = clamp(Math.floor(Math.min(usableW / maxUnitsW, usableH / totalUnitsH)), 4, 15);
      const gap = Math.max(1.2, cell * 0.2);

      const particles = [];
      const groupH = totalUnitsH * cell;
      const baseTop = (h * (compact ? 0.41 : 0.44)) - groupH / 2;

      lines.forEach((line, li) => {
        const linePxW = wordUnits(line) * cell;
        let cursorX = (w - linePxW) / 2;
        const rowTop = baseTop + li * 10 * cell;
        const chars = Array.from(line);
        const spaceIdx = line.indexOf(" ");

        chars.forEach((ch, ci) => {
          const isInitial = li === 1 || (spaceIdx !== -1 && ci > spaceIdx);
          if (ch !== " " && FONT[ch]) {
            const rows = FONT[ch].split("/");
            rows.forEach((rowStr, rIdx) => {
              for (let cIdx = 0; cIdx < 5; cIdx++) {
                if (rowStr[cIdx] !== "#") continue;
                const hx = cursorX + cIdx * cell + (cell - gap) * 0.5;
                const hy = rowTop + rIdx * cell + (cell - gap) * 0.5;
                particles.push({
                  hx,
                  hy,
                  x: hx,
                  y: hy,
                  vx: 0,
                  vy: 0,
                  phase: (ci * 0.42 + rIdx * 0.25 + cIdx * 0.17),
                  energy: 0,
                  isInitial
                });
              }
            });
          }
          cursorX += (charUnits(ch) + 1) * cell;
        });
      });

      state = {
        width: w,
        height: h,
        cell,
        tileSize: Math.max(2.5, cell - gap),
        subY: baseTop + groupH + Math.max(22, cell * 2.2),
        compact,
        particles,
        waves: [],
        pointer: { x: w * 0.5, y: h * 0.44, active: false, vx: 0, vy: 0 },
        clock: 0,
        lastTs: 0,
        autoPulseTimer: 4.5
      };

      updateTelemetry("ACTIVE");
      draw();
    };

    const spawnWave = (x, y, strength = 1.0) => {
      if (!state) return;
      state.waves.push({
        x,
        y,
        r: 4,
        maxR: Math.hypot(state.width, state.height) * 0.68,
        speed: Math.max(260, state.width * 0.72),
        strength
      });
    };

    const scatterReset = () => {
      if (!state) return;
      state.particles.forEach((p) => {
        const angle = Math.random() * Math.PI * 2;
        const kick = 140 + Math.random() * 240;
        p.vx += Math.cos(angle) * kick;
        p.vy += Math.sin(angle) * kick;
        p.energy = 1;
      });
      spawnWave(state.width * 0.5, state.height * 0.45, 1.3);
      updateTelemetry("REASSEMBLING");
    };

    const step = (dt) => {
      const { width, height, particles, waves, pointer, cell } = state;
      state.clock += dt;

      if (!pointer.active && !reducedMotion()) {
        state.autoPulseTimer -= dt;
        if (state.autoPulseTimer <= 0) {
          state.autoPulseTimer = 5.2;
          spawnWave(width * (0.25 + Math.random() * 0.5), height * 0.43, 0.75);
        }
      }

      // Advance harmonic rings
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].r += waves[i].speed * dt;
        if (waves[i].r > waves[i].maxR) waves.splice(i, 1);
      }

      const radius = clamp(width * 0.16, 85, 175);
      const springK = 48;
      const damp = Math.pow(0.045, dt);
      const waveBand = Math.max(28, cell * 3.2);
      const sign = mode === "repel" ? 1 : -1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let ax = (p.hx - p.x) * springK;
        let ay = (p.hy - p.y) * springK;
        let excited = Math.min(1, Math.hypot(p.x - p.hx, p.y - p.hy) / (cell * 2.2));

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.001) {
            const falloff = 1 - dist / radius;
            const force = falloff * falloff * (mode === "repel" ? 1650 : 980);
            ax += (dx / dist) * force * sign;
            ay += (dy / dist) * force * sign;
            excited = Math.max(excited, falloff);
          }
        }

        for (let wi = 0; wi < waves.length; wi++) {
          const wv = waves[wi];
          const dx = p.x - wv.x;
          const dy = p.y - wv.y;
          const dist = Math.hypot(dx, dy) || 1;
          const band = Math.abs(dist - wv.r);
          if (band < waveBand) {
            const k = (1 - band / waveBand) * wv.strength;
            const push = k * 920;
            ax += (dx / dist) * push;
            ay += (dy / dist) * push;
            excited = Math.max(excited, k);
          }
        }

        p.vx = (p.vx + ax * dt) * damp;
        p.vy = (p.vy + ay * dt) * damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.energy += (excited - p.energy) * Math.min(1, dt * 10);
      }
    };

    const draw = () => {
      if (!state) return;
      const { width, height, tileSize, cell, subY, compact, particles, waves, pointer, clock } = state;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural baseline rule and subtitle under JEGAPRIYAN D
      const ruleW = Math.min(width * 0.72, 620);
      const rx = (width - ruleW) / 2;
      const ruleGrad = ctx.createLinearGradient(rx, 0, rx + ruleW, 0);
      ruleGrad.addColorStop(0, "rgba(232,228,220,0)");
      ruleGrad.addColorStop(0.25, "rgba(232,228,220,0.28)");
      ruleGrad.addColorStop(0.5, "rgba(232,228,220,0.48)");
      ruleGrad.addColorStop(0.75, "rgba(232,228,220,0.28)");
      ruleGrad.addColorStop(1, "rgba(232,228,220,0)");
      ctx.strokeStyle = ruleGrad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx, subY);
      ctx.lineTo(rx + ruleW, subY);
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(232, 228, 220, 0.72)";
      ctx.font = compact
        ? "600 10px 'JetBrains Mono', monospace"
        : "600 12px 'JetBrains Mono', monospace";
      const subText = compact
        ? "FORWARD DEPLOYED  ·  AI SYSTEMS"
        : "FORWARD DEPLOYED ENGINEER  ·  AI & AUTOMATION ARCHITECTURE";
      ctx.fillText(subText, width / 2, subY + 14);

      // Harmonic wave rings
      for (let i = 0; i < waves.length; i++) {
        const wv = waves[i];
        const fade = Math.max(0, 1 - wv.r / wv.maxR);
        ctx.strokeStyle = `rgba(232, 228, 220, ${(fade * 0.32).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Dynamic neural constellation filaments among displaced nodes
      const disturbed = [];
      for (let i = 0; i < particles.length; i++) {
        if (particles[i].energy > 0.14) disturbed.push(particles[i]);
      }
      if (disturbed.length > 1) {
        const linkDist = cell * 4.4;
        ctx.lineWidth = 0.8;
        for (let i = 0; i < disturbed.length && i < 140; i++) {
          const a = disturbed[i];
          for (let j = i + 1; j < disturbed.length && j < i + 14; j++) {
            const b = disturbed[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < linkDist) {
              const alpha = (1 - d / linkDist) * Math.min(a.energy, b.energy) * 0.42;
              ctx.strokeStyle = `rgba(232, 228, 220, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Render precision titanium-alabaster architectural pixel tiles
      const half = tileSize * 0.5;
      const scanPos = ((clock * 0.24) % 1.4) - 0.2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const normX = p.hx / width;
        const scanBoost = Math.max(0, 1 - Math.abs(normX - scanPos) * 7.5) * 0.22;
        const lum = Math.min(1, 0.78 + scanBoost + p.energy * 0.28 + Math.sin(clock * 1.4 + p.phase) * 0.04);

        const s = half * (1 + p.energy * 0.14);
        if (p.isInitial) {
          ctx.fillStyle = `rgba(245, 240, 228, ${lum.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(232, 228, 220, ${(lum * 0.96).toFixed(3)})`;
        }
        ctx.fillRect(p.x - s, p.y - s, s * 2, s * 2);

        if (p.energy > 0.25 || scanBoost > 0.08) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.7, (p.energy + scanBoost) * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.strokeRect(p.x - s, p.y - s, s * 2, s * 2);
        }
      }

      // Precision reticle when pointer hovers inside viewport
      if (pointer.active) {
        const rRad = clamp(width * 0.12, 46, 92);
        ctx.strokeStyle = "rgba(232, 228, 220, 0.24)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, rRad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(232, 228, 220, 0.45)";
        ctx.beginPath();
        ctx.moveTo(pointer.x - 8, pointer.y);
        ctx.lineTo(pointer.x + 8, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 8);
        ctx.lineTo(pointer.x, pointer.y + 8);
        ctx.stroke();
      }
    };

    const frame = (ts) => {
      raf = requestAnimationFrame(frame);
      if (!state) return;
      const dt = state.lastTs ? Math.min((ts - state.lastTs) / 1000, 0.04) : 0.016;
      state.lastTs = ts;
      if (!reducedMotion()) step(dt);
      draw();
    };

    const startLoop = () => {
      if (raf || !isVisible || !inViewport) return;
      if (state) state.lastTs = 0;
      raf = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    stage.addEventListener("pointermove", (e) => {
      if (!state) return;
      const r = stage.getBoundingClientRect();
      state.pointer.x = e.clientX - r.left;
      state.pointer.y = e.clientY - r.top;
      state.pointer.active = true;
      updateTelemetry("INTERACTING");
    });
    stage.addEventListener("pointerleave", () => {
      if (!state) return;
      state.pointer.active = false;
      updateTelemetry("STANDBY");
    });
    stage.addEventListener("pointerdown", (e) => {
      if (!state || e.target.closest("button")) return;
      const r = stage.getBoundingClientRect();
      spawnWave(e.clientX - r.left, e.clientY - r.top, 1.15);
      updateTelemetry("PULSE EMITTED");
    });

    pulseBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state) return;
      spawnWave(state.width * 0.5, state.height * 0.44, 1.25);
      updateTelemetry("PULSE EMITTED");
    });
    resetBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      scatterReset();
    });
    stage.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (state) spawnWave(state.width * 0.5, state.height * 0.44, 1.2);
      }
    });

    initBoard();

    let resizeTimer;
    new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const r = stage.getBoundingClientRect();
        if (`${Math.round(r.width)}x${Math.round(r.height)}` !== lastSize) initBoard();
      }, 160);
    }).observe(stage);

    new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
        if (inViewport && isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    ).observe(stage);

    document.addEventListener("visibilitychange", () => {
      isVisible = document.visibilityState === "visible";
      if (inViewport && isVisible) startLoop();
      else stopLoop();
    });
  }

  /* ========================================================================
     9. Ambient Contact Atmospheric Canvas Backdrop
     ======================================================================== */

  function initContactBackdrop() {
    const canvas = document.getElementById("contact-canvas");
    const section = document.getElementById("contact");
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = false;
    let raf = 0;
    const blobs = [
      { x: 0.25, y: 0.35, r: 0.45, vx: 0.09, vy: 0.07, phase: 0.2, color: "rgba(232,228,220,0.12)" },
      { x: 0.72, y: 0.28, r: 0.42, vx: -0.08, vy: 0.06, phase: 1.7, color: "rgba(180,175,165,0.09)" },
      { x: 0.52, y: 0.74, r: 0.5, vx: 0.06, vy: -0.07, phase: 3.1, color: "rgba(110,108,125,0.10)" }
    ];

    const resize = () => {
      canvas.width = Math.max(320, Math.floor(window.innerWidth * 0.5));
      canvas.height = Math.max(240, Math.floor(window.innerHeight * 0.5));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      const sec = t * 0.0005;
      blobs.forEach((b) => {
        const cx = (b.x + Math.sin(sec + b.phase) * b.vx) * w;
        const cy = (b.y + Math.cos(sec * 0.8 + b.phase) * b.vy) * h;
        const rad = b.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, "rgba(5,5,5,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      if (visible && !reducedMotion()) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    if (reducedMotion()) {
      draw(0);
      return;
    }

    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(draw);
        else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 }
    ).observe(section);
  }

  /* ========================================================================
     10. Boot Everything
     ======================================================================== */

  function initStudio() {
    const examples = {
      owner: {
        intro: "I run a small business.",
        task: "From enquiry to follow-up",
        copy: "An agent records enquiries in your CRM and drafts replies. You approve quotes and see which leads still need a call.",
        tasks: [["Enquiry capture", "Inbox → CRM", "18 logged"],["Quote assistant", "Sales manager", "3 to approve"],["Lead follow-up", "Sales team", "2 overdue"]]
      },
      manager: {
        intro: "I manage a team.",
        task: "From meeting to weekly report",
        copy: "An agent turns meeting notes into assigned tasks. You confirm missing owners, check deadlines and approve a weekly update.",
        tasks: [["Action tracker", "Notes → Task board", "12 assigned"],["Deadline check", "Team leads", "2 overdue"],["Weekly report", "Manager", "1 to approve"]]
      }
    };
    const options = document.querySelectorAll("[data-audience]");
    const panel = document.getElementById("ops-example");
    function select(audience) {
      const example = examples[audience];
      options.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.audience === audience)));
      panel.innerHTML = `<h4>${example.task}</h4><p>${example.copy}</p>
        <ul>${example.tasks.map(([agent, route, status])=>`
          <li><div>${agent}<small>${route}</small></div>
          <span class="${status.includes("approve") ? "pending" : status.includes("overdue") ? "late" : "done"}">${status}</span></li>`).join("")}</ul>`;
      document.getElementById("consult-email").href = "consulting/#assessment";
    }
    options.forEach(button => button.addEventListener("click", () => select(button.dataset.audience)));
    select("owner");
  }

  initStudio();
  renderAboutText();
  renderMarquees();
  renderExperience();
  renderProjects();
  initNav();
  initHero();
  initMilestonesGrid();
  initScrollAnimations();
  initContactBackdrop();
})();
