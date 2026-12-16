(function () {
  "use strict";

  var hero = document.querySelector(".hero");
  var handle = document.querySelector(".split-handle");
  var dragging = false;
  var split = 50;

  function setSplit(value) {
    split = Math.max(0, Math.min(100, value));
    hero.style.setProperty("--split", split + "%");
    handle.setAttribute("aria-valuenow", String(Math.round(split)));
  }

  function setHeroMode(mode) {
    hero.classList.remove("design-mode", "split-mode", "code-mode");
    hero.classList.add(mode + "-mode");

    if (mode === "design") setSplit(100);
    if (mode === "code") setSplit(0);
    if (mode === "split") setSplit(50);
  }

  function splitFromPointer(event) {
    var rect = hero.getBoundingClientRect();
    setSplit(((event.clientX - rect.left) / rect.width) * 100);
  }

  if (handle) {
    handle.addEventListener("pointerdown", function (event) {
      dragging = true;
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener("pointermove", function (event) {
      if (dragging) splitFromPointer(event);
    });
    handle.addEventListener("pointerup", function () {
      dragging = false;
    });
    handle.addEventListener("dblclick", function () {
      setSplit(split < 25 ? 100 : split > 75 ? 0 : 50);
    });
    handle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSplit(split - 5);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSplit(split + 5);
      }
      if (event.key === "Home") setSplit(0);
      if (event.key === "End") setSplit(100);
    });
  }

  document.querySelectorAll("[data-theme]").forEach(function (button) {
    button.addEventListener("click", function () {
      var theme = button.dataset.theme;
      setHeroMode(theme);
      document.querySelectorAll("[data-theme]").forEach(function (item) {
        item.classList.toggle("active", item === button);
      });
      if (window.innerWidth < 900) {
        var mobileMode = theme === "code" ? "code" : "design";
        document.querySelectorAll("[data-mobile-mode]").forEach(function (item) {
          item.classList.toggle("active", item.dataset.mobileMode === mobileMode);
        });
      }
    });
  });

  document.querySelectorAll("[data-mobile-mode]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-mobile-mode]").forEach(function (item) {
        item.classList.toggle("active", item === button);
      });
      setHeroMode(button.dataset.mobileMode);
      document.querySelectorAll("[data-theme]").forEach(function (item) {
        item.classList.toggle("active", item.dataset.theme === (button.dataset.mobileMode === "code" ? "code" : "design"));
      });
    });
  });

  var stageContent = [
    {
      number: "01 / 04",
      title: "Start from Figma or a screenshot.",
      text: "Uses live Figma frames via MCP or standalone screenshots with one natural-language implementation prompt.",
      prompt: '$ Using figma-to-ui skill, implement "movie inner" screen into app/pages/MovieInner',
      visual: "input"
    },
    {
      number: "02 / 04",
      title: "Extract only what the screen needs.",
      text: "Detects embedded imagery and posters, crops assets to exact aspect ratios and wires clean relative imports.",
      prompt: "$ Extract poster assets and preserve the source aspect ratio",
      visual: "assets"
    },
    {
      number: "03 / 04",
      title: "Guard the architecture automatically.",
      text: "Enforces MUI primitives, pure SCSS BEM with design tokens, accessible form semantics and host stylesheet isolation.",
      prompt: "$ Enforce ui-skill guardrails and accessible MUI primitives",
      visual: "architecture"
    },
    {
      number: "04 / 04",
      title: "Close the loop with visual QA.",
      text: "Connects to localhost:3000, captures responsive screenshots and diffs the rendered UI against the original design.",
      prompt: "$ Capture desktop/mobile screenshots and compare visual fidelity",
      visual: "qa"
    }
  ];

  document.querySelectorAll(".pipeline-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var stage = stageContent[Number(tab.dataset.stage)];
      document.querySelectorAll(".pipeline-tab").forEach(function (item) {
        item.classList.toggle("active", item === tab);
        item.setAttribute("aria-selected", item === tab ? "true" : "false");
      });
      var copy = document.querySelector(".pipeline-copy");
      copy.querySelector(".stage-number").textContent = stage.number;
      copy.querySelector("h3").textContent = stage.title;
      copy.querySelector("p").textContent = stage.text;
      copy.querySelector(".prompt").textContent = stage.prompt;
      var visual = document.querySelector(".pipeline-visual");
      visual.className = "pipeline-visual " + stage.visual + "-visual";
    });
  });

  document.querySelectorAll(".project-filters button").forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      document.querySelectorAll(".project-filters button").forEach(function (item) {
        item.classList.toggle("active", item === button);
      });
      document.querySelectorAll(".project-card").forEach(function (card) {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  var projectData = {
    agent: {
      category: "AI & Tooling",
      title: "figma-to-ui & ui-skill Autonomous Agent Suite",
      role: "Creator / Full-Stack UI Architect",
      context: "Open-source Claude AI agent suite",
      stack: ["Claude", "Figma MCP", "React", "MUI", "SCSS BEM", "Visual QA"],
      highlights: ["Dual-mode Figma MCP and screenshot input", "Precise asset extraction and relative imports", "MUI and SCSS BEM architectural guardrails", "Responsive screenshot diff loop against live localhost", "~90% visual fidelity"],
      impact: "Accelerates design-to-code delivery while keeping component structure, accessibility and styling conventions consistent."
    },
    britbox: {
      category: "Enterprise OTT",
      title: "BritBox User Self-Care & Promotions",
      role: "Senior UI/UX Designer & Front-End Developer",
      context: "Evergent Technologies",
      stack: ["React", "Redux Toolkit", "Node.js", "Express.js", "REST APIs"],
      highlights: ["Account and billing self-care flows", "Site-wise promotion controls", "Dynamic subscription upsell workflows", "BFF/API proxy architecture"],
      impact: "Modernized subscriber account, billing and promotion experiences across complex OTT services."
    },
    viki: {
      category: "Enterprise OTT",
      title: "Rakuten Viki End-to-End UI Revamp",
      role: "Lead Front-End UI Developer",
      context: "Evergent Technologies",
      stack: ["React", "Redux Toolkit", "MUI", "SASS"],
      highlights: ["Subscriber-facing interface modernization", "Reusable component architecture", "Responsive cross-device layouts", "Accessibility improvements"],
      impact: "Improved visual consistency, maintainability and cross-device usability."
    },
    evcms: {
      category: "Enterprise OTT",
      title: "evCMS Enterprise Headless CMS",
      role: "Front-End Developer",
      context: "Evergent Technologies",
      stack: ["React", "Content Authoring", "Dynamic Layouts"],
      highlights: ["Reusable content authoring templates", "Dynamic page layout controls", "Responsive administrative interfaces"],
      impact: "Enabled enterprise content teams to compose consistent responsive pages."
    },
    bharosa: {
      category: "GovTech & Systems",
      title: "NTR Bharosa Citizen Welfare Platform",
      role: "UI/UX Designer & Front-End Developer",
      context: "APTOnline Limited",
      stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      highlights: ["End-to-end beneficiary workflows", "Real-time status tracking", "District-level reporting", "Statewide responsive implementation"],
      impact: "Supported citizen welfare operations serving millions of beneficiaries across Andhra Pradesh."
    },
    apsbcl: {
      category: "GovTech & Systems",
      title: "APSBCL & Dalit Bandhu Operations Dashboards",
      role: "UI/UX Designer & Front-End Developer",
      context: "APTOnline Limited",
      stack: ["Bootstrap 5", "JavaScript", "Reusable Components"],
      highlights: ["Role-based dashboards", "Multi-step verification forms", "Unified UI component library", "Low-bandwidth optimization"],
      impact: "Reduced new screen UI turnaround time by approximately 30%."
    }
  };

  var drawer = document.querySelector(".case-drawer");
  var backdrop = document.querySelector(".drawer-backdrop");
  var drawerContent = document.querySelector(".drawer-content");

  function openDrawer(projectKey) {
    var project = projectData[projectKey];
    drawerContent.innerHTML =
      '<span class="drawer-category">' + project.category + '</span>' +
      '<h2>' + project.title + '</h2>' +
      '<h3>Role</h3><p>' + project.role + '</p>' +
      '<h3>Company / Context</h3><p>' + project.context + '</p>' +
      '<h3>Tech Stack</h3><div class="chips">' + project.stack.map(function (item) { return "<span>" + item + "</span>"; }).join("") + "</div>" +
      '<h3>Architectural Highlights</h3><ul>' + project.highlights.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>" +
      '<h3>Impact</h3><p>' + project.impact + "</p>" +
      (projectKey === "agent" ? '<a class="button button-dark" href="https://github.com/venkataranjit/figma-to-code-claude-agent" target="_blank" rel="noreferrer">View Source on GitHub ↗</a>' : "");
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("click", function () { openDrawer(card.dataset.project); });
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDrawer(card.dataset.project);
      }
    });
  });
  document.querySelector(".drawer-close").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeDrawer(); });

  document.querySelector(".copy-email").addEventListener("click", function (event) {
    var button = event.currentTarget;
    var email = button.dataset.email;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(function () {
        button.innerHTML = "Email Copied <span>✓</span>";
      });
    } else {
      window.prompt("Copy email address", email);
    }
  });

  document.querySelector(".contact-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var status = form.querySelector(".form-status");
    if (!form.checkValidity()) {
      status.textContent = "Please complete all fields with a valid email address.";
      form.reportValidity();
      return;
    }
    var formData = new FormData(form);
    var subject = encodeURIComponent("Portfolio inquiry from " + formData.get("name"));
    var body = encodeURIComponent(formData.get("message") + "\n\nFrom: " + formData.get("email"));
    status.textContent = "Opening your email app...";
    window.location.href = "mailto:venkataranjit@live.com?subject=" + subject + "&body=" + body;
  });

  hero.classList.add(window.innerWidth < 900 ? "design-mode" : "split-mode");
  setSplit(window.innerWidth < 900 ? 100 : 50);
})();
