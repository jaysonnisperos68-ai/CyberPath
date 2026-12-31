(function () {
  "use strict";

  const core = window.CyberPathCore;
  const networkingLesson = window.networkingLesson;
  const linuxLesson = window.linuxLesson;
  const securityOperationsLesson = window.securityOperationsLesson;
  const redBlueLesson = window.redBlueLesson;
  const scriptingLesson = window.scriptingLesson;
  const packetAnalysisLesson = window.packetAnalysisLesson;
  const securityFundamentalsLesson = window.securityFundamentalsLesson;
  const cybersecurityProgrammingLesson = window.cybersecurityProgrammingLesson;
  const viewContainer = document.getElementById("viewContainer");
  const sidebar = document.getElementById("sidebar");

  let progress = core.loadProgress();
  let language = core.getLanguage();
  let activeRoute = { view: "dashboard", catalog: null, section: null, lab: null };
  let packetCaptureData = [];

  const icons = {
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5h12a3 3 0 013 3v11H7a3 3 0 01-3-3V5z"/><path d="M7 16h12"/></svg>',
    network: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/></svg>',
    quiz: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17v.01"/></svg>'
  };

  function saveProgress() {
    core.saveProgress(progress);
    renderProgress();
  }

  function renderProgress() {
    const percent = Math.min(100, Math.round(progress.xp / 300 * 100));
    document.getElementById("sidebarPercent").textContent = `${percent}%`;
    document.getElementById("sidebarProgress").style.width = `${percent}%`;
    document.getElementById("sidebarXp").textContent = `${progress.xp} XP`;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function setActiveNav(view) {
    activeRoute.view = view;
    document.querySelectorAll("[data-view]").forEach(button => {
      button.classList.toggle("active", button.dataset.view === view);
    });
  }

  function setLanguageControls() {
    document.getElementById("languageCode").textContent = language === "tl" ? "TL" : "EN";
    document.getElementById("languageLabel").textContent = language === "tl" ? "Filipino" : "English";

    const labels = {
      en: { dashboard: "Dashboard", roadmap: "Roadmap", lesson: "Lessons", lab: "Labs", tools: "Tools", career: "Career", profile: "Beginner" },
      tl: { dashboard: "Dashboard", roadmap: "Landas", lesson: "Mga Lesson", lab: "Mga Lab", tools: "Mga Tool", career: "Career", profile: "Nagsisimula" }
    };
    [
      ["dashboard", "Dashboard"],
      ["roadmap", "Roadmap"],
      ["lesson", "Lessons"],
      ["lab", "Labs"],
      ["tools", "Tools"],
      ["career", "Career"]
    ].forEach(([view]) => {
      const button = document.querySelector(`[data-view="${view}"]`);
      const textNode = Array.from(button.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) textNode.textContent = labels[language][view];
    });
    document.querySelector(".profile-copy small").textContent = labels[language].profile;
  }

  function lessonContent(section, field) {
    if (language !== "tl") return section[field];
    if (section.translations?.tl?.[field]) return section.translations.tl[field];
    if (field === "content" && section.translatedContent) return section.translatedContent;
    if (field === "exercise" && section.translatedExercise) return section.translatedExercise;
    if (field === "quiz" && section.translatedQuiz) return section.translatedQuiz;
    return section[field];
  }

  function dashboard() {
    setActiveNav("dashboard");
    activeRoute = { view: "dashboard", catalog: null, section: null, lab: null };
    const completed = progress.completedSections.filter(key => key.startsWith(`${networkingLesson.id}:`)).length;
    const lessonTitle = language === "tl" ? "Mga Pangunahing Kaalaman sa Networking" : "Networking Fundamentals";
    const lessonDescription = language === "tl"
      ? "Matutunan kung paano nagkokonekta at nag-uusap ang mga device sa network."
      : "Learn the basics of how devices connect and communicate across a network.";

    const roadmapName = language === "tl"
      ? ["Cybersecurity Fundamentals", "Red Hat/Linux", "Hardening", "Packet analysis", "Web security", "SOC response", "Programming"]
      : ["Cybersecurity Fundamentals", "Red Hat/Linux", "Hardening", "Packet analysis", "Web security", "SOC response", "Programming"];
    const states = Array(7).fill(language === "tl" ? "Available" : "Available");

    viewContainer.innerHTML = `
      <div class="page-heading">
        <div><h1>${core.text("welcome")}</h1><p>${core.text("continueJourney")}</p></div>
        <button class="outline-button" data-action="roadmap">${core.text("viewRoadmap")}</button>
      </div>
      <div class="dashboard-grid">
        <section>
          <article class="card continue-card security-start-card">
            <div>
              <span class="eyebrow">${language === "tl" ? "Phase 01 · Nagsisimula" : "Phase 01 · Beginner"}</span>
              <h2>${language === "tl" ? "Cybersecurity Fundamentals" : "Cybersecurity Fundamentals"}</h2>
              <p>${language === "tl" ? "Unawain ang CIA triad, risk, threats, authentication, authorization, cryptography, at incident response." : "Understand the CIA triad, risk, threats, identity, cryptography, and incident response."}</p>
              <button class="primary-button" type="button" data-action="open-security-fundamentals">${language === "tl" ? "Simulan ang Phase 01" : "Start Phase 01"}</button>
            </div>
          </article>
          <article class="card continue-card">
            <div>
              <span class="eyebrow">${core.text("continueLearning")}</span>
              <h2>${lessonTitle}</h2>
              <p>${lessonDescription}</p>
              <div class="lesson-meta">
                <span>${icons.clock} ${language === "tl" ? "15 minuto" : "15 min"}</span>
                <span>${icons.book} ${language === "tl" ? "Lesson 1" : "Lesson 1"}</span>
              </div>
              <button class="primary-button" data-action="lesson">${completed >= networkingLesson.sections.length ? core.text("reviewLesson") : core.text("startLesson")}</button>
            </div>
            <div class="network-visual" aria-hidden="true">
              <svg viewBox="0 0 150 150" fill="none">
                <circle cx="75" cy="75" r="41" fill="#fff" stroke="#69bdbb" stroke-width="2"/>
                <circle cx="75" cy="75" r="8" fill="#3d9d9b"/>
                <circle cx="33" cy="51" r="9" fill="#eef7f7" stroke="#69bdbb" stroke-width="2"/>
                <circle cx="117" cy="51" r="9" fill="#eef7f7" stroke="#69bdbb" stroke-width="2"/>
                <circle cx="75" cy="119" r="9" fill="#eef7f7" stroke="#69bdbb" stroke-width="2"/>
                <path d="M42 55l25 16M108 55L84 71M75 83v27" stroke="#69bdbb" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
          </article>
          <article class="card roadmap-card">
            <h3>${core.text("learningRoadmap")}</h3>
            <div class="roadmap-preview">
              ${roadmapName.map((name, index) => `
                <div class="roadmap-step ${index === 0 ? "current" : ""}">
                  <div class="step-node">${index + 1}</div>
                  <div class="step-copy"><strong>${name}</strong><small>${states[index]}</small></div>
                </div>`).join("")}
            </div>
          </article>
        </section>
        <aside class="card stats-card">
          <h3>${core.text("myProgress")}</h3>
          <div class="stat-row"><div class="stat-icon">${icons.network}</div><div class="stat-copy"><strong>${completed}/${networkingLesson.sections.length}</strong><small>${core.text("lessonSections")}</small></div></div>
          <div class="stat-row"><div class="stat-icon">${icons.quiz}</div><div class="stat-copy"><strong>${progress.quizPassed ? "1" : "0"}/1</strong><small>${core.text("quizPassed")}</small></div></div>
          <div class="stat-row"><div class="stat-icon">${icons.book}</div><div class="stat-copy"><strong>${progress.labTasks.length}/9</strong><small>${core.text("labTasks")}</small></div></div>
        </aside>
      </div>
      <article class="card study-plan-card">
        <div class="study-plan-heading"><div><span class="eyebrow">7-Day Beginner Plan</span><h2>${language === "tl" ? "Ano ang gagawin ngayong linggo" : "What to do this week"}</h2></div><strong id="studyPlanCount">0/7</strong></div>
        <div class="study-plan-list">${[
          ["Day 1", "Networking basics", "Networks, IP, subnet, gateway"],
          ["Day 2", "Linux navigation", "pwd, ls, cd, cat, chmod"],
          ["Day 3", "Red Hat services", "systemctl, journalctl, users"],
          ["Day 4", "Packet analysis", "Wireshark, tcpdump, HTTP/DNS filters"],
          ["Day 5", "Firewall and SELinux", "firewall-cmd, getenforce, setenforce"],
          ["Day 6", "Mock account defense", "MFA, password policy, recovery, audit"],
          ["Day 7", "Report and review", "Build a finding report and review weak areas"]
        ].map((day, index) => `<label class="study-plan-item"><input type="checkbox" data-study-day="${index + 1}"><span><strong>${day[0]} · ${day[1]}</strong><small>${day[2]}</small></span></label>`).join("")}</div>
      </article>`;
    const savedStudyPlan = getStudyPlan();
    document.querySelectorAll("[data-study-day]").forEach(input => {
      input.checked = savedStudyPlan.includes(Number(input.dataset.studyDay));
      input.addEventListener("change", saveStudyPlan);
    });
    saveStudyPlan();
    const redHatCatalog = window.redHatCommandCatalog || [];
    const count = redHatCatalog.reduce((total, group) => total + group.commands.length, 0);
    const redHatPanel = `
      <div class="shell-reference redhat-reference">
        <h3>${language === "tl" ? "Red Hat command reference" : "Red Hat command reference"} · ${count}</h3>
        <input type="search" class="shell-search" data-redhat-search placeholder="${language === "tl" ? "Hanapin ang Red Hat command..." : "Search Red Hat command..."}">
        ${redHatCatalog.map(group => `
          <section class="command-category">
            <h4>${group.category}</h4>
            ${group.commands.map(([command, purpose, example, expected]) => `
              <article class="command-item" data-redhat-command="${command.toLowerCase()}">
                <button type="button" class="command-name" data-paste-redhat="${example.replace(/"/g, "&quot;")}"><code>${command}</code></button>
                <p>${purpose}</p>
                <div><strong>Example:</strong> <code>${example}</code></div>
                <div><strong>Expected:</strong> <code>${expected}</code></div>
              </article>`).join("")}
          </section>`).join("")}
      </div>`;
  }

  function roadmap() {
    setActiveNav("roadmap");
    activeRoute = { view: "roadmap", catalog: null, section: null, lab: null };
    const modules = language === "tl" ? [
      ["01", "Cybersecurity Fundamentals", "CIA triad, risk, threats, identity, cryptography, malware, at incident response", "AVAILABLE"],
      ["02", "Red Hat Linux Basics", "chmod, systemctl, journal/log review, at failed login analysis", "AVAILABLE"],
      ["03", "Red Hat Hardening at Podman", "firewall-cmd, SELinux, rootless containers, at secure configuration", "AVAILABLE"],
      ["04", "Wireshark at tcpdump Packet Lab", "HTTP, DNS, TCP, TLS, packet filters, at credential exposure analysis", "AVAILABLE"],
      ["05", "Web Exploitation Missions", "Guided local Juice Shop at DVWA challenges", "AVAILABLE"],
      ["06", "SOC Incident Response", "Attack logs, firewall decisions, code fixes, containment, at reporting", "AVAILABLE"],
      ["07", "Cybersecurity Programming", "Python, Bash, PowerShell, SQL, JavaScript, Go, C/C++, Ruby, at secure scripting", "AVAILABLE"]
    ] : [
      ["01", "Cybersecurity Fundamentals", "CIA triad, risk, threats, identity, cryptography, malware, and incident response", "AVAILABLE"],
      ["02", "Red Hat Linux Basics", "chmod, systemctl, journal/log review, and failed login analysis", "AVAILABLE"],
      ["03", "Red Hat Hardening and Podman", "firewall-cmd, SELinux, rootless containers, and secure configuration", "AVAILABLE"],
      ["04", "Wireshark and tcpdump Packet Lab", "HTTP, DNS, TCP, TLS, packet filters, and credential exposure analysis", "AVAILABLE"],
      ["05", "Web Exploitation Missions", "Guided local Juice Shop and DVWA challenges", "AVAILABLE"],
      ["06", "SOC Incident Response", "Attack logs, firewall decisions, code fixes, containment, and reporting", "AVAILABLE"],
      ["07", "Cybersecurity Programming", "Python, Bash, PowerShell, SQL, JavaScript, Go, C/C++, Ruby, and secure scripting", "AVAILABLE"]
    ];

    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Cybersecurity Roadmap" : "Cybersecurity Roadmap"}</h1><p>${language === "tl" ? "Mula sa zero hanggang propesyonal na cybersecurity skills. Sundan ang bawat phase." : "From zero fundamentals to professional security skills. Complete each phase in order."}</p></div></div>
      <div class="roadmap-full">
        ${modules.map(([number, title, description, status], index) => `
          <article class="roadmap-module active" ${
            index === 0 ? 'data-action="open-security-fundamentals" role="button" tabindex="0"' :
            index === 1 ? 'data-action="open-redhat-lab" role="button" tabindex="0"' :
            index === 2 ? 'data-action="open-redhat-hardening-lab" role="button" tabindex="0"' :
            index === 3 ? 'data-action="open-packet-analysis-lab" role="button" tabindex="0"' :
            index === 4 ? 'data-action="open-web-missions-lab" role="button" tabindex="0"' :
            index === 5 ? 'data-action="open-soc-lab" role="button" tabindex="0"' :
            index === 6 ? 'data-action="open-cybersecurity-programming" role="button" tabindex="0"' :
            ""
          }>
            <div class="module-number">${number}</div>
            <div class="module-copy"><strong>${title}</strong><small>${description}</small></div>
            <span class="module-status ${index < 2 ? "available" : ""}">${status}</span>
          </article>`).join("")}
      </div>`;
  }

  function genericLesson(catalog, lessonNumber, sectionId) {
    setActiveNav("lesson");
    activeRoute = { view: "lesson", catalog: catalog.id, section: sectionId, lab: null };
    const section = catalog.sections.find(item => item.id === sectionId) || catalog.sections[0];
    const sectionIndex = catalog.sections.findIndex(item => item.id === section.id);
    const title = lessonContent(section, "title");
    const content = lessonContent(section, "content");
    const exercise = lessonContent(section, "exercise");
    const quiz = lessonContent(section, "quiz");
    let body = content ? content.join("") : "";

    if (catalog.guides && catalog.guides[section.id]) {
      const guide = catalog.guides[section.id];
      const tl = language === "tl";
      body += `<div class="lesson-section network-learning-guide">
        <h2>${tl ? "Hakbang-hakbang na paliwanag" : "Step-by-step explanation"}</h2>
        <ol class="learning-steps">${(tl ? guide.tl : guide.en).map(step => `<li>${step}</li>`).join("")}</ol>
        <div class="example-box">
          <div class="mini-card"><strong>${tl ? "Halimbawa" : "Example"}</strong><p>${guide.example}</p></div>
          <div class="mini-card"><strong>${tl ? "Expected output / resulta" : "Expected output / result"}</strong><p>${guide.expected}</p></div>
        </div>
        <div class="callout"><strong>${tl ? "Bakit mahalaga:" : "Why it matters:"}</strong> ${tl
          ? "Mahalaga ito sa troubleshooting, secure configuration, at tamang pag-audit ng network."
          : "This is important for troubleshooting, secure configuration, and accurate network auditing."}</div>
      </div>`;
    }

    if (exercise) {
      body += `<div class="lesson-section"><div class="exercise" data-exercise="${exercise.answer}">
        <h3>${exercise.title}</h3><p>${exercise.prompt}</p>
        <div class="coaching-panel">
          <strong>${language === "tl" ? "Coaching: paano ito sagutin" : "Coaching: how to solve this"}</strong>
          <ol>
            <li>${language === "tl" ? "Basahin muna ang example sa itaas." : "Read the example above first."}</li>
            <li>${language === "tl" ? "Hanapin ang pattern o separator." : "Find the pattern or separator."}</li>
            <li>${language === "tl" ? "I-type ang sagot gamit maliliit na letra." : "Type the answer using lowercase letters."}</li>
          </ol>
          <button class="hint-button" type="button" data-action="show-hint">${language === "tl" ? "Gusto ko ng hint" : "Give me a hint"}</button>
          <div class="hint-text" hidden>${language === "tl"
            ? `Hint: Ang sagot ay may kaugnayan sa "${exercise.answer}".`
            : `Hint: The answer relates to "${exercise.answer}".`}</div>
        </div>
        <div class="input-row"><input type="text" aria-label="${language === "tl" ? "Sagot sa ehersisyo" : "Exercise answer"}" placeholder="${exercise.placeholder}">
        <button class="primary-button" data-action="check-exercise">${language === "tl" ? "Suriin" : "Check"}</button></div>
        <div class="feedback"></div></div></div>`;
    }
    if (quiz) {
      body += `<div class="lesson-section"><h2>${title}</h2><div class="exercise" data-answer="${quiz.answer}">
        <h3>${quiz.question}</h3>
        <div class="quiz-options">${quiz.options.map((option, index) => `<button class="quiz-option" data-option="${index}" type="button"><b>${String.fromCharCode(65 + index)}</b><span>${option}</span></button>`).join("")}</div>
        <div class="feedback"></div>
        <button class="primary-button" data-action="check-quiz" style="margin-top:12px">${language === "tl" ? "Ipasa ang sagot" : "Submit answer"}</button>
      </div></div>`;
    }

    if (catalog.id === "linux-foundations") {
      body += `<div class="lesson-section"><h2>${language === "tl" ? "Pumili at patakbuhin ang command" : "Run a command"}</h2>
        <div class="lesson-runner" data-runner="linux">
          <div class="runner-task">${language === "tl"
            ? "Task: patakbuhin ang <strong>whoami</strong>, pagkatapos ay <strong>pwd</strong>, at pagkatapos ay <strong>ls -la</strong>."
            : "Task: run <strong>whoami</strong>, then <strong>pwd</strong>, then <strong>ls -la</strong>."}</div>
          <div class="runner-input-row"><span>learner@cyberlab:~$</span><input type="text" aria-label="Linux command" placeholder="Type the command"></div>
          <button class="primary-button" type="button" data-action="run-lesson-command">${language === "tl" ? "I-execute" : "Execute"}</button>
          <pre class="runner-output">Expected:
whoami -> learner
pwd -> /home/learner
ls -la -> . .. note.txt scan_lab.sh</pre>
        </div></div>`;
    }

    if (catalog.id === "networking-basics") {
      const networkRunnerTasks = {
        concept: ["ipconfig", "Tingnan ang basic device configuration.", "IPv4 Address . . . . . : 192.168.1.10\nSubnet Mask . . . . . . : 255.255.255.0"],
        topologies: ["ipconfig", "Tukuyin kung local device ba ang iyong connection.", "Adapter: Wi-Fi\nIPv4 Address: 192.168.1.10"],
        devices: ["ipconfig", "Kunan ang gateway at tukuyin ang router.", "Default Gateway . . . . : 192.168.1.1"],
        osi: ["ping 192.168.1.1", "I-test ang Network at Transport reachability.", "Reply from 192.168.1.1: bytes=32 time<1ms"],
        ip: ["ipconfig", "Hanapin ang IPv4 address ng simulated device.", "IPv4 Address . . . . . : 192.168.1.10"],
        subnet: ["ipconfig", "I-compare ang IP at subnet mask.", "IPv4: 192.168.1.10\nMask: 255.255.255.0\nNetwork: 192.168.1.0/24"],
        gateway: ["ping 192.168.1.1", "I-verify kung reachable ang default gateway.", "Reply from 192.168.1.1: bytes=32 time<1ms"],
        services: ["nslookup example.com", "I-test ang DNS name resolution.", "Name: example.com\nAddress: 93.184.216.34"],
        mac: ["arp -a", "Ihanap ang gateway IP at kaugnay na MAC.", "192.168.1.1  aa-bb-cc-dd-ee-ff dynamic"],
        ports: ["netstat -an", "I-inspect ang listening at established ports.", "TCP 0.0.0.0:22 LISTEN\nTCP 0.0.0.0:443 LISTEN"],
        packets: ["ping 192.168.1.1", "Kumuha ng simple echo traffic sa authorized lab.", "ICMP Echo Request → ICMP Echo Reply"],
        troubleshooting: ["ping 192.168.1.1", "I-start ang troubleshooting sa gateway.", "Reply from 192.168.1.1: bytes=32 time<1ms"],
        security: ["netstat -an", "I-review ang exposed listening ports.", "TCP 127.0.0.1:8084 LISTEN"]
      };
      const [runnerCommand, runnerTask, runnerOutput] = networkRunnerTasks[section.id] || networkRunnerTasks.ip;
      const runnerText = language === "tl" ? runnerTask : runnerTask.replace("Tingnan", "View").replace("Tukuyin", "Identify").replace("Hanapin", "Find").replace("I-compare", "Compare").replace("I-verify", "Verify").replace("I-test", "Test").replace("Ihanap", "Find").replace("I-inspect", "Inspect").replace("Kumuha", "Capture").replace("I-start", "Start").replace("I-review", "Review");
      body += `<div class="lesson-section"><h2>${language === "tl" ? "Subukan ang network command" : "Try a network command"}</h2>
        <div class="lesson-runner" data-runner="network">
          <div class="runner-task">${language === "tl"
            ? `Task: patakbuhin ang <strong>${runnerCommand}</strong>. ${runnerText}`
            : `Task: run <strong>${runnerCommand}</strong>. ${runnerText.replace("ang ", "").replace("ng ", "")}`}</div>
          <div class="runner-input-row"><span>learner@cyberpath:~$</span><input type="text" aria-label="Network command" placeholder="Type the command"></div>
          <button class="primary-button" type="button" data-action="run-lesson-command">${language === "tl" ? "I-execute" : "Execute"}</button>
          <pre class="runner-output">Expected:
${runnerOutput}</pre>
        </div></div>`;
    }

    viewContainer.innerHTML = `
      <div class="lesson-layout">
        <aside class="lesson-index">
          <h3>${core.text("lessonContent")}</h3>
          ${catalog.sections.map((item, index) => `<button class="${item.id === section.id ? "active" : ""}" data-catalog="${catalog.id}" data-section="${item.id}" type="button"><span>${progress.completedSections.includes(`${catalog.id}:${item.id}`) ? "✓" : index + 1}</span>${lessonContent(item, "label")}</button>`).join("")}
        </aside>
        <article class="lesson-article">
          <span class="eyebrow">${language === "tl" ? `Lesson ${lessonNumber}` : `Lesson ${lessonNumber}`} · ${catalog.title}</span>
          <h1>${title}</h1>
          ${sectionIndex === 0 ? `<p class="lesson-summary">${language === "tl" ? catalog.translations?.tl?.description : catalog.description}</p>` : ""}
          ${body}
          <div class="lesson-actions">
            ${sectionIndex > 0 ? `<button class="outline-button" data-action="previous-${catalog.id}" data-catalog="${catalog.id}" data-index="${sectionIndex}">${core.text("previous")}</button>` : ""}
            ${sectionIndex < catalog.sections.length - 1
              ? `<button class="primary-button" data-action="next-${catalog.id}" data-catalog="${catalog.id}" data-index="${sectionIndex}">${core.text("continue")}</button>`
              : `<button class="primary-button" data-action="open-${catalog.id}-lab">${language === "tl" ? `Subukan ang ${catalog.id === "linux-foundations" ? "Linux" : "network"} lab` : `Try the ${catalog.id === "linux-foundations" ? "Linux" : "network"} lab`}</button>`}
          </div>
        </article>
      </div>`;
    const key = `${catalog.id}:${section.id}`;
    if (!progress.completedSections.includes(key)) {
      progress.completedSections.push(key);
      progress.xp += 25;
      saveProgress();
    }
  }

  function networkLesson(sectionId = "concept") {
    genericLesson(networkingLesson, 1, sectionId);
  }

  function linuxLessonView(sectionId = "terminal") {
    genericLesson(linuxLesson, 2, sectionId);
  }

  function securityOperationsView(sectionId = "cia") {
    genericLesson(securityOperationsLesson, 4, sectionId);
  }

  function redBlueView(sectionId = "rules") {
    genericLesson(redBlueLesson, 5, sectionId);
  }

  function scriptingView(sectionId = "why-scripting") {
    genericLesson(scriptingLesson, 3, sectionId);
  }

  function packetAnalysisView(sectionId = "capture") {
    genericLesson(packetAnalysisLesson, 6, sectionId);
  }

  function securityFundamentalsView(sectionId = "confidentiality") {
    genericLesson(securityFundamentalsLesson, 7, sectionId);
  }

  function cybersecurityProgrammingView(sectionId = "python") {
    genericLesson(cybersecurityProgrammingLesson, 8, sectionId);
  }

  function scriptingLabView() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "scripting" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Scripting Automation Lab" : "Scripting Automation Lab"}</h1><p>${language === "tl" ? "Magsimula sa isang log parser at gumawa ng incident evidence output." : "Start with a log parser and create incident evidence output."}</p></div></div>
      <div class="lab-layout">
        <section class="lab-terminal">
          <div class="terminal-bar"><span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span></div>
          <div class="terminal-output" id="labOutput">CyberPath Scripting Lab
${language === "tl" ? "Gawain: gumawa ng Python filter para sa high-severity events." : "Task: create a Python filter for high-severity events."}

</div>
          <div class="code-editor">
            <textarea id="scriptInput" spellcheck="false" aria-label="Python script">import json

events = [
  {"time": "09:00", "severity": "low"},
  {"time": "09:05", "severity": "high"},
]

alerts = [event for event in events if event.get("severity") == "high"]
print(json.dumps(alerts, indent=2))</textarea>
            <button class="primary-button" data-action="run-script">${language === "tl" ? "I-run ang script" : "Run script"}</button>
          </div>
        </section>
        <aside class="lab-sidebar">
          <div class="task-card">
            <h3>${language === "tl" ? "Hakbang-hakbang" : "Step-by-step"}</h3>
            <ol>
              <li>${language === "tl" ? "Basahin ang input list." : "Read the input list."}</li>
              <li>${language === "tl" ? "Hanapin ang high-severity event." : "Find the high-severity event."}</li>
              <li>${language === "tl" ? "I-run ang script." : "Run the script."}</li>
              <li>${language === "tl" ? "I-verify ang JSON output." : "Verify the JSON output."}</li>
            </ol>
          </div>
          <div class="hint-card">
            <h3>${language === "tl" ? "Expected output" : "Expected output"}</h3>
            <pre>[{"time": "09:05", "severity": "high"}]</pre>
          </div>
        </aside>
      </div>`;
  }

  function reportBuilderView() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "report" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Incident Report Builder" : "Incident Report Builder"}</h1><p>${language === "tl" ? "Gumawa ng structured finding para sa training portfolio." : "Create a structured finding for a training portfolio."}</p></div></div>
      <article class="card report-builder">
        <div class="report-grid">
          <label>${language === "tl" ? "Incident ID" : "Incident ID"}<input id="reportId" value="LAB-001"></label>
          <label>${language === "tl" ? "Severity" : "Severity"}<select id="reportSeverity"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
          <label>${language === "tl" ? "Target" : "Target"}<input id="reportTarget" value="127.0.0.1:8084"></label>
          <label>${language === "tl" ? "Petsa at oras" : "Date and time"}<input id="reportDate" type="datetime-local"></label>
          <label>${language === "tl" ? "Finding" : "Finding"}<textarea id="reportFinding" rows="4"></textarea></label>
          <label>${language === "tl" ? "Evidence" : "Evidence"}<textarea id="reportEvidence" rows="4"></textarea></label>
          <label>${language === "tl" ? "Remediation" : "Remediation"}<textarea id="reportRemediation" rows="4"></textarea></label>
        </div>
        <button class="primary-button" data-action="export-report">${language === "tl" ? "I-export ang report" : "Export report"}</button>
        <div class="feedback" id="reportFeedback"></div>
        <pre class="report-preview" id="reportPreview"></pre>
      </article>`;
  }

  function homelabView() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "homelab" };
    const tl = language === "tl";
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${tl ? "Authorized Cybersecurity Homelab" : "Authorized Cybersecurity Homelab"}</h1><p>${tl ? "Isolated local targets para sa attack, defense, detection, at recovery practice." : "Isolated local targets for attack, defense, detection, and recovery practice."}</p></div></div>
      <article class="card engagement-card">
        <span class="eyebrow">${tl ? "Explicit authorization gate" : "Explicit authorization gate"}</span>
        <h2>${tl ? "Rekord ng awtorisadong real target" : "Authorized real-target record"}</h2>
        <p>${tl ? "Pumunta lamang sa systems, accounts, at networks na iyong pagmamay-ari o may nakasulat na pahintulot. Huwag ilagay dito ang passwords, API keys, o session tokens." : "Proceed only with systems, accounts, and networks you own or are explicitly authorized to test. Never enter passwords, API keys, or session tokens here."}</p>
        <div class="engagement-grid">
          <label>${tl ? "Target / domain / IP" : "Target / domain / IP"}<input id="engagementTarget" type="text" placeholder="192.168.1.10 or lab.example.com"></label>
          <label>${tl ? "Account owner / label" : "Account owner / label"}<input id="engagementAccount" type="text" placeholder="Own account / approved test account"></label>
          <label>${tl ? "Authorization owner" : "Authorization owner"}<input id="engagementOwner" type="text" placeholder="Name or ticket/reference"></label>
          <label>${tl ? "Permitted scope" : "Permitted scope"}<input id="engagementScope" type="text" placeholder="Specific hosts, ports, and test activities"></label>
        </div>
        <label class="engagement-confirm"><input id="engagementConfirm" type="checkbox"> ${tl ? "Napatunayan ko ang ownership o nakasulat na pahintulot para sa scope sa itaas." : "I verified ownership or written authorization for the scope above."}</label>
        <div class="engagement-actions">
          <button class="primary-button" data-action="save-engagement">${tl ? "I-save ang engagement" : "Save engagement"}</button>
          <button class="outline-button" data-action="clear-engagement">${tl ? "I-clear" : "Clear"}</button>
        </div>
        <div id="engagementStatus" class="feedback"></div>
      </article>
      <div class="homelab-grid">
        <article class="card homelab-card">
          <span class="eyebrow">${tl ? "Target 1" : "Target 1"}</span>
          <h2>OWASP Juice Shop</h2>
          <p>${tl ? "Legal vulnerable web application para sa OWASP, HTTP, authentication, at reporting practice." : "Legal vulnerable web application for OWASP, HTTP, authentication, and reporting practice."}</p>
          <div class="lab-url">http://127.0.0.1:3000</div>
        </article>
        <article class="card homelab-card">
          <span class="eyebrow">${tl ? "Target 2" : "Target 2"}</span>
          <h2>Damn Vulnerable Web Application</h2>
          <p>${tl ? "Controlled web vulnerabilities para sa guided testing at defensive validation." : "Controlled web vulnerabilities for guided testing and defensive validation."}</p>
          <div class="lab-url">http://127.0.0.1:8083</div>
        </article>
        <article class="card homelab-card">
          <span class="eyebrow">${tl ? "Target 3" : "Target 3"}</span>
          <h2>CyberPath Code Lab</h2>
          <p>${tl ? "Custom practice app para sa object access, reflected HTML, weak login handling, at unsafe search." : "Custom practice app for object access, reflected HTML, weak login handling, and unsafe search."}</p>
          <div class="lab-url">http://127.0.0.1:8084</div>
        </article>
        <article class="card homelab-card">
          <span class="eyebrow">${tl ? "Red Team" : "Red Team"}</span>
          <h2>${tl ? "Atake sa authorized target" : "Attack the authorized target"}</h2>
          <ol>
            <li>${tl ? "Suriin ang Rules of Engagement." : "Review the Rules of Engagement."}</li>
            <li>${tl ? "I-inventory ang target at exposed endpoints." : "Inventory the target and exposed endpoints."}</li>
            <li>${tl ? "Bumuo ng test case at dokumentasyon." : "Create a test case and evidence log."}</li>
            <li>${tl ? "Mag-report ng findings nang responsable." : "Report findings responsibly."}</li>
          </ol>
        </article>
        <article class="card homelab-card">
          <span class="eyebrow">${tl ? "Blue Team" : "Blue Team"}</span>
          <h2>${tl ? "Mag-detect at mag-defense" : "Detect and defend"}</h2>
          <ol>
            <li>${tl ? "I-enable ang container at application logs." : "Enable container and application logs."}</li>
            <li>${tl ? "Mag-capture ng baseline network traffic." : "Capture baseline network traffic."}</li>
            <li>${tl ? "I-create ang alert criteria." : "Create alert criteria."}</li>
            <li>${tl ? "I-contain, i-recover, at i-document." : "Contain, recover, and document."}</li>
          </ol>
        </article>
      </div>
      <article class="card homelab-instructions">
        <h2>${tl ? "Paano buksan ang homelab" : "How to start the homelab"}</h2>
        <ol>
          <li>${tl ? "I-install ang Docker Desktop at i-on ang WSL 2." : "Install Docker Desktop and enable WSL 2."}</li>
          <li>${tl ? "Sa folder na homelab, patakbuhin ang setup script." : "In the homelab folder, run the setup script."}</li>
          <li><code>docker compose up -d</code></li>
          <li>${tl ? "Buksan ang 127.0.0.1:3000, 127.0.0.1:8083, at 127.0.0.1:8084." : "Open 127.0.0.1:3000, 127.0.0.1:8083, and 127.0.0.1:8084."}</li>
        </ol>
        <button class="primary-button" data-action="open-scripting-automation-lab">${language === "tl" ? "Buksan ang Scripting Lab" : "Open Scripting Lab"}</button>
        <button class="outline-button" data-action="open-report-builder">${language === "tl" ? "Gumawa ng Incident Report" : "Build Incident Report"}</button>
        <button class="outline-button" data-action="open-packet-analysis-lab">${language === "tl" ? "Buksan ang Packet Lab" : "Open Packet Lab"}</button>
      </article>
      <article class="card real-command-grid">
        <div class="real-command-card">
          <h3>${tl ? "I-start at i-verify" : "Start and verify"}</h3>
          <code>cd homelab\n.\\setup.ps1\n.\\healthcheck.ps1</code>
        </div>
        <div class="real-command-card">
          <h3>${tl ? "I-recover at i-verify" : "Recover and verify"}</h3>
          <code>cd homelab\n.\\recovery-drill.ps1\n.\\healthcheck.ps1</code>
        </div>
        <div class="real-command-card">
          <h3>${tl ? "I-stop ang lab" : "Stop the lab"}</h3>
          <code>cd homelab\ndocker compose down</code>
        </div>
        <div class="real-command-card">
          <h3>${tl ? "Totoong evidence" : "Real evidence"}</h3>
          <code>homelab\\evidence\\healthcheck-*.json\nhomelab\\incident-report-template.md</code>
        </div>
      </article>`;
    loadEngagement();
  }

  function saveEngagement() {
    const target = document.getElementById("engagementTarget")?.value.trim();
    const account = document.getElementById("engagementAccount")?.value.trim();
    const owner = document.getElementById("engagementOwner")?.value.trim();
    const scope = document.getElementById("engagementScope")?.value.trim();
    const confirmed = document.getElementById("engagementConfirm")?.checked;
    const status = document.getElementById("engagementStatus");

    if (!target || !account || !owner || !scope) {
      status.className = "feedback error";
      status.textContent = language === "tl"
        ? "Punan ang target, account label, authorization owner, at permitted scope."
        : "Complete the target, account label, authorization owner, and permitted scope.";
      return;
    }
    if (!confirmed) {
      status.className = "feedback error";
      status.textContent = language === "tl"
        ? "Kailangan ang explicit authorization confirmation."
        : "Explicit authorization confirmation is required.";
      return;
    }

    const engagement = { target, account, owner, scope, confirmed, savedAt: new Date().toISOString() };
    localStorage.setItem("cyberpath-engagement-v1", JSON.stringify(engagement));
    status.className = "feedback success";
    status.textContent = language === "tl"
      ? "Na-save ang authorized engagement scope. Walang password o token na na-store."
      : "Authorized engagement scope saved. No password or token was stored.";
  }

  function loadEngagement() {
    try {
      const engagement = JSON.parse(localStorage.getItem("cyberpath-engagement-v1") || "null");
      if (!engagement) return;
      document.getElementById("engagementTarget").value = engagement.target || "";
      document.getElementById("engagementAccount").value = engagement.account || "";
      document.getElementById("engagementOwner").value = engagement.owner || "";
      document.getElementById("engagementScope").value = engagement.scope || "";
      document.getElementById("engagementConfirm").checked = Boolean(engagement.confirmed);
    } catch {
      localStorage.removeItem("cyberpath-engagement-v1");
    }
  }

  function clearEngagement() {
    localStorage.removeItem("cyberpath-engagement-v1");
    homelabView();
    showToast(language === "tl" ? "Na-clear ang engagement." : "Engagement cleared.");
  }

  function toolsView() {
    setActiveNav("tools");
    activeRoute = { view: "tools", catalog: null, section: null, lab: null };
    const tools = [
      ["VirtualBox", "Desktop virtualization", "Create isolated Windows, Linux, and vulnerable lab machines.", "Virtual Machine", "https://www.virtualbox.org/wiki/Downloads"],
      ["Kali Linux", "Security operating system", "Preinstalled tools for authorized security testing and training.", "Linux distribution", "https://www.kali.org/get-kali/"],
      ["Wireshark", "Packet analysis", "Capture and analyze network traffic to understand protocols.", "Network tool", "https://www.wireshark.org/download.html"],
      ["tcpdump", "Packet capture CLI", "Capture and filter packets from a terminal on Linux/Red Hat systems.", "Red Hat CLI", "https://www.tcpdump.org/"],
      ["Nmap", "Network discovery", "Discover hosts and services only on systems you own or are authorized to test.", "Reconnaissance", "https://nmap.org/download.html"],
      ["Burp Suite", "Web application testing", "Inspect HTTP requests and test web applications in legal lab environments.", "Web security", "https://portswigger.net/burp/communitydownload"],
      ["OWASP ZAP", "Web security testing", "Free web scanner for practice applications and controlled testing.", "Web security", "https://www.zaproxy.org/download/"],
      ["Metasploitable 2/3", "Vulnerable practice target", "Deliberately vulnerable training systems for local homelabs.", "Practice target", "https://sourceforge.net/projects/metasploitable/files/"],
      ["OWASP Juice Shop", "Vulnerable web app", "Legal browser-based practice for OWASP security topics.", "Practice app", "http://127.0.0.1:3000"],
      ["Docker", "Container platform", "Deploy isolated practice services and repeatable lab environments.", "Lab platform", "https://www.docker.com/products/docker-desktop/"],
      ["Python", "Scripting", "Build security automation, parsers, and safe analysis tools.", "Programming", "https://www.python.org/downloads/"],
      ["Wazuh", "Security monitoring", "Collect logs and detect security events in a homelab.", "SOC / SIEM", "https://documentation.wazuh.com/current/installation-guide/index.html"],
      ["Git", "Version control", "Track scripts, reports, configurations, and portfolio projects.", "Development", "https://git-scm.com/downloads"],
      ["DVWA", "Vulnerable web app", "Controlled local web vulnerabilities for authorized testing and defense.", "Practice app", "http://127.0.0.1:8083"],
      ["CyberPath Code Lab", "Custom web lab", "Practice object access, reflected HTML, weak login handling, and unsafe search locally.", "Practice app", "http://127.0.0.1:8084"],
      ["PortSwigger Academy", "Legal web training", "Free guided SQL injection, XSS, access-control, and web-security labs.", "Training platform", "https://portswigger.net/web-security"],
      ["TryHackMe", "Legal cyber training", "Beginner-friendly guided rooms for Linux, web security, and defensive analysis.", "Training platform", "https://tryhackme.com/"],
      ["Hack The Box Academy", "Legal cyber training", "Structured modules for reconnaissance, web attacks, and penetration testing.", "Training platform", "https://academy.hackthebox.com/"],
      ["OverTheWire", "Legal wargames", "Terminal and web challenges designed for safe, explicit practice.", "Wargame", "https://overthewire.org/wargames/"],
      ["HackerOne", "Bug bounty", "Real-company vulnerability disclosure programs with an explicit scope.", "Authorized testing", "https://www.hackerone.com/"],
      ["Bugcrowd", "Bug bounty", "Legal real-world programs that publish testing rules and payout information.", "Authorized testing", "https://www.bugcrowd.com/"]
    ];

    const guided = {
      "OWASP Juice Shop": {
        purpose: "Practice a realistic vulnerable web app.",
        steps: ["Open the app", "Dismiss the welcome banner", "Choose one challenge", "Observe the browser and response", "Write the finding and fix"],
        expected: "The app should show products and a welcome banner.",
        safety: "Use only local loopback URL."
      },
      "DVWA": {
        purpose: "Practice web input weaknesses in a controlled app.",
        steps: ["Open the login page", "Use only DVWA's documented lab credentials", "Review each exercise level", "Record evidence", "Explain the remediation"],
        expected: "A local DVWA login page should appear.",
        safety: "Do not expose port 8083 publicly."
      },
      "CyberPath Code Lab": {
        purpose: "Learn object access, HTML reflection, authentication, and unsafe search.",
        steps: ["Open the lab", "Run one exercise at a time", "Change only the sample input", "Review JSON or HTML output", "Write the defense"],
        expected: "Four sample exercises should be visible.",
        safety: "The lab uses fictional local accounts only."
      },
      "Nmap": {
        purpose: "Learn authorized host and service discovery.",
        steps: ["Confirm written scope", "Inventory your lab IP", "Run a discovery command", "Compare open ports", "Document every finding"],
        expected: "Only approved local targets are listed.",
        safety: "Do not scan public or unknown systems."
      },
      "Wireshark": {
        purpose: "Learn packet capture and protocol evidence.",
        steps: ["Start a local capture", "Open a local lab URL", "Stop the capture", "Filter HTTP/DNS", "Explain one packet"],
        expected: "Packets from your own lab traffic appear.",
        safety: "Capture only networks and accounts you are authorized to inspect."
      }
    };

    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${core.text("tools")}</h1><p>${core.text("toolsDescription")}</p></div></div>
      <div class="tool-grid">
        ${tools.map(([name, category, description, type, url]) => `
          <article class="tool-card">
            <div class="tool-icon">${name.slice(0, 1)}</div>
            <span class="eyebrow">${language === "tl" ? ({
              "Desktop virtualization": "Desktop virtualization",
              "Security operating system": "Security operating system",
              "Packet analysis": "Pag-aaral ng packets",
              "Network discovery": "Pagdiskubre ng network",
              "Web application testing": "Pagsusuri ng web application",
              "Web security testing": "Pagsusuri ng web security",
              "Vulnerable practice target": "Vulnerable practice target",
              "Vulnerable web app": "Vulnerable web app",
              "Container platform": "Container platform",
              "Scripting": "Scripting",
              "Security monitoring": "Pag-monitor ng security",
              "Version control": "Version control"
            }[category] || category) : category}</span>
            <h2>${name}</h2>
            <p>${language === "tl" ? ({
              "Create isolated Windows, Linux, and vulnerable lab machines.": "Gumawa ng isolated Windows, Linux, at vulnerable practice machines.",
              "Preinstalled tools for authorized security testing and training.": "May mga preinstalled tool para sa awtorisado at legal na security training.",
              "Capture and analyze network traffic to understand protocols.": "Mag-capture at mag-analyze ng network traffic upang maintindihan ang protocols.",
              "Discover hosts and services only on systems you own or are authorized to test.": "Magdiskubre ng hosts at services sa systems lang na sa iyo o may pahintulot kang subukan.",
              "Inspect HTTP requests and test web applications in legal lab environments.": "Suriin ang HTTP requests at web applications sa legal na lab environment.",
              "Free web scanner for practice applications and controlled testing.": "Libreng web scanner para sa practice applications at kontroladong testing.",
              "Deliberately vulnerable training systems for local homelabs.": "Sinadyang vulnerable na training systems para sa local homelab.",
              "Legal browser-based practice for OWASP security topics.": "Ligal na browser-based practice para sa OWASP security topics.",
              "Deploy isolated practice services and repeatable lab environments.": "Mag-deploy ng isolated practice services at paulit-ulit na lab environments.",
              "Build security automation, parsers, and safe analysis tools.": "Gumawa ng security automation, parsers, at ligtas na analysis tools.",
              "Collect logs and detect security events in a homelab.": "Mangolekta ng logs at makakita ng security events sa homelab.",
              "Track scripts, reports, configurations, and portfolio projects.": "Itala ang scripts, reports, configurations, at portfolio projects."
            }[description] || description) : description}</p>
            ${guided[name] ? `
              <div class="tool-guide">
                <strong>${language === "tl" ? "Gawain" : "Purpose"}:</strong> ${language === "tl"
                  ? (name === "OWASP Juice Shop" ? "Mag-practice sa realistic vulnerable web app." : name === "DVWA" ? "Mag-practice ng web input weaknesses sa kontroladong app." : name === "CyberPath Code Lab" ? "Matutunan ang object access, HTML reflection, authentication, at unsafe search." : name === "Nmap" ? "Matutunan ang authorized host at service discovery." : "Matutunan ang packet capture at protocol evidence.")
                  : guided[name].purpose}
                <strong>${language === "tl" ? "Hakbang" : "Steps"}:</strong>
                <ol>${guided[name].steps.map(step => `<li>${step}</li>`).join("")}</ol>
                <strong>${language === "tl" ? "Expected result" : "Expected result"}:</strong> ${guided[name].expected}
              </div>` : ""}
            <div class="tool-footer"><span>${type}</span><strong>${url.startsWith("http://127.0.0.1")
              ? (language === "tl" ? "Lokal na lab" : "Local lab")
              : (language === "tl" ? "Official resource" : "Official resource")}</strong></div>
            ${url
              ? `<button class="tool-action primary-button" data-tool-url="${url}">${url.startsWith("http://127.0.0.1")
                ? (language === "tl" ? "Buksan ang lab" : "Open lab")
                : (language === "tl" ? "Buksan ang resource" : "Open resource")}</button>`
              : ""}
          </article>`).join("")}
      </div>`;
  }

  function buildAllShellReference() {
    const linux = window.terminalCommandCatalog || [];
    const cmd = window.cmdCommandCatalog || [];
    const powershell = window.powershellCommandCatalog || [];
    const countLinux = linux.reduce((total, group) => total + group.commands.length, 0);
    const countCmd = cmd.reduce((total, group) => total + group.commands.length, 0);
    const countPowerShell = powershell.reduce((total, group) => total + group.commands.length, 0);
    const renderCatalog = (catalog) => catalog.map(group => `
      <section class="command-category">
        <h4>${group.category}</h4>
        ${group.commands.map(([command, purpose, example, expected]) => `
          <article class="command-item" data-command-row="${command.toLowerCase()}">
            <button type="button" class="command-name" data-copy-command="${example.replace(/"/g, "&quot;")}"><code>${command}</code></button>
            <p>${purpose}</p>
            <div><strong>${language === "tl" ? "Syntax" : "Syntax"}:</strong> <code>${command} [options] [target]</code></div>
            <div><strong>${language === "tl" ? "Example" : "Example"}:</strong> <code>${example}</code></div>
            <div><strong>${language === "tl" ? "Expected" : "Expected"}:</strong> <code>${expected}</code></div>
          </article>`).join("")}
      </section>`).join("");
    return `
      <div class="shell-reference">
        <h3>${language === "tl" ? "Totoong command references" : "Real command references"}</h3>
        <div class="shell-tabs">
          <button type="button" data-shell-tab="linux" class="active">Linux · ${countLinux}</button>
          <button type="button" data-shell-tab="cmd">CMD · ${countCmd}</button>
          <button type="button" data-shell-tab="powershell">PowerShell · ${countPowerShell}</button>
        </div>
        <input type="search" class="shell-search" data-shell-search placeholder="${language === "tl" ? "Hanapin ang command..." : "Search command..."}">
        <p>${language === "tl"
          ? "Piliin ang shell, pumili ng command, at basahin ang purpose, syntax, example, at expected output bago i-execute sa tunay na terminal."
          : "Choose the shell, review the purpose, syntax, example, and expected output, then execute manually in a real terminal."}</p>
        <div class="shell-safety"><strong>${language === "tl" ? "Safety:" : "Safety:"}</strong> ${language === "tl"
          ? "I-type lamang sa iyong own lab o awtorisadong system. Mag-ingat sa sudo, rm, del, taskkill, iptables, at shutdown."
          : "Type only in your own lab or authorized system. Be careful with sudo, rm, del, taskkill, iptables, and shutdown."}</div>
        <div class="shell-panel active" data-shell-panel="linux">${renderCatalog(linux)}</div>
        <div class="shell-panel" data-shell-panel="cmd">${renderCatalog(cmd)}</div>
        <div class="shell-panel" data-shell-panel="powershell">${renderCatalog(powershell)}</div>
      </div>`;
  }

  function getCareerProgress() {
    try { return JSON.parse(localStorage.getItem("cyberpath-career-progress-v1") || "{}"); }
    catch { return {}; }
  }

  function setCareerProgress(moduleId, value) {
    const progressData = getCareerProgress();
    progressData[moduleId] = value;
    localStorage.setItem("cyberpath-career-progress-v1", JSON.stringify(progressData));
  }

  function careerSimulator() {
    setActiveNav("career");
    activeRoute = { view: "career", catalog: null, section: null, lab: "career" };
    const progressData = getCareerProgress();
    const modules = [
      { id: "redhat-linux", number: 1, title: "Red Hat & Linux Security Terminal", description: "Logs, permissions, firewall, and Podman.", action: "open-redhat-lab" },
      { id: "redhat-hardening", number: 2, title: "Red Hat Hardening & SELinux", description: "SSH hardening, SELinux, and rootless containers.", action: "open-redhat-hardening-lab" },
      { id: "packet-analysis", number: 3, title: "Wireshark & tcpdump Lab", description: "HTTP, DNS, TCP, TLS, and packet filters.", action: "open-packet-analysis-lab" },
      { id: "web-missions", number: 4, title: "Web Exploitation & Mock Account Missions", description: "Local OWASP labs plus safe mock account attack/defense.", action: "open-web-missions-lab" },
      { id: "soc-response", number: 5, title: "SOC Incident Response", description: "Attack logs, firewall rules, and code remediation.", action: "open-soc-lab" }
    ];
    const completed = modules.filter(module => progressData[module.id]).length;
    const percent = Math.round((completed / modules.length) * 100);
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Red Hat & Cybersecurity Career Simulator" : "Red Hat & Cybersecurity Career Simulator"}</h1><p>${language === "tl" ? "5 modules na nagbibigay ng guided hands-on practice." : "5 modules with guided hands-on practice."}</p></div></div>
      <div class="career-progress"><strong>${completed}/${modules.length}</strong><div class="progress-track"><span style="width:${percent}%"></span></div><span>${percent}%</span></div>
      <div class="career-grid">${modules.map(module => `
        <article class="card career-module ${progressData[module.id] ? "completed" : ""}">
          <div class="career-module-number">${progressData[module.id] ? "✓" : module.number}</div>
          <span class="eyebrow">Module ${module.number}</span>
          <h2>${module.title}</h2>
          <p>${module.description}</p>
          <button class="primary-button" type="button" data-action="${module.action}">${progressData[module.id]
            ? (language === "tl" ? "Review module" : "Review module")
            : (language === "tl" ? "Simulan" : "Start module")}</button>
        </article>`).join("")}</div>
      <div class="career-tip"><strong>${language === "tl" ? "Career Tip" : "Career Tip"}:</strong> ${language === "tl"
        ? "Mag-dokumento ng commands, evidence, impact, at remediation para makagawa ng portfolio na kapaki-pakinabang sa Red Hat, SOC, at Red Team roles."
        : "Document commands, evidence, impact, and remediation to build a portfolio useful for Red Hat, SOC, and Red Team roles."}</div>
      <section class="career-resource-grid">
        <article class="card interview-card">
          <span class="eyebrow">Interview prep</span>
          <h2>${language === "tl" ? "Top 15 Junior Cybersecurity / Red Hat Questions" : "Top 15 Junior Cybersecurity / Red Hat Questions"}</h2>
          ${[
            ["What is least privilege?","Limit users and processes only to the permissions required for their job."],
            ["How does SELinux differ from DAC?","SELinux adds mandatory, policy-based access controls beyond owner/group/permission rules."],
            ["What does chmod 600 do?","The owner can read/write; group and public have no permissions."],
            ["What is the purpose of systemctl?","It manages systemd services: status, start, stop, restart, enable, and disable."],
            ["What is firewall-cmd used for?","It manages firewalld zones, services, ports, and permanent/runtime configuration."],
            ["What is rootless Podman?","It runs containers under a normal user identity instead of a privileged Docker daemon."],
            ["What is TCP?","A connection-oriented, ordered, reliable transport protocol."],
            ["What is UDP?","A connectionless transport protocol with lower overhead and no delivery guarantee."],
            ["What is DNS?","A service that resolves names to IP addresses and other DNS records."],
            ["What is MFA?","A second proof such as an authenticator, token, or hardware key."],
            ["What should you preserve after an incident?","Logs, timestamps, affected systems, evidence copies, and the containment timeline."],
            ["What is a prepared statement?","A parameterized SQL query that separates data from executable SQL syntax."],
            ["What is a TCP retransmission?","A repeated TCP segment because the sender did not receive or confirm arrival."],
            ["What is incident containment?","Stopping further damage while preserving evidence and uptime."],
            ["How do you document a security finding?","Include scope, evidence, impact, severity, reproduction, remediation, and verification."]
          ].map(([question, answer]) => `<details class="interview-item"><summary>${question}</summary><p>${answer}</p></details>`).join("")}
        </article>
        <article class="card error-cheat-card">
          <span class="eyebrow">Linux / Podman errors</span>
          <h2>${language === "tl" ? "Common Errors & Fixes" : "Common Errors & Fixes"}</h2>
          ${[
            ["Permission denied","Check ls -l, chmod, chown, sudo, and SELinux context."],
            ["systemctl: unit not found","Verify service name, package installation, and systemd availability."],
            ["Port is already allocated","Check podman ps, ss -tulpn, and port mapping collisions."],
            ["SELinux denied","Check audit2allow/audit logs and restorecon; do not disable SELinux without review."],
            ["No route to host","Check firewall-cmd, IP, gateway, and route configuration."],
            ["Name or service not known","Check DNS, /etc/resolv.conf, and dig/nslookup."],
            ["podman pull denied","Verify registry authentication, image name, and network access."],
            ["container name already in use","Inspect podman ps -a and remove only the approved container."],
            ["Disk full","Check df -h, du -sh, journal disk use, and container storage."],
            ["Unable to connect to service","Check systemctl status, podman ps, ss -tulpn, and logs."],
            ["Firewall change not active","Use --permanent then firewall-cmd --reload."],
            ["Command not found","Check which command, PATH, package installation, or shell type."]
          ].map(([error, fix]) => `<div class="error-row"><strong>${error}</strong><span>${fix}</span></div>`).join("")}
        </article>
      </section>
      <article class="card resume-card">
        <span class="eyebrow">Resume project bullets</span>
        <h2>${language === "tl" ? "Copy-ready Project Bullets" : "Copy-ready Project Bullets"}</h2>
        <textarea id="resumeBullets" readonly>Built an offline Cybersecurity Career Simulator covering Linux, SELinux, Podman, networking, packet analysis, web security, and SOC incident response.
Documented hands-on evidence, command outputs, remediation steps, and findings from local authorized training labs.
Analyzed synthetic SSH, DNS, HTTP, TLS, firewall, and container events using Red Hat and Linux security tools.</textarea>
        <button class="primary-button" type="button" data-action="copy-resume-bullets">${language === "tl" ? "Copy Resume Bullets" : "Copy Resume Bullets"}</button>
      </article>`;
  }

  function buildRedHatCommandReference() {
    const catalog = window.redHatCommandCatalog || [];
    const count = catalog.reduce((total, group) => total + group.commands.length, 0);
    return `
      <div class="shell-reference redhat-reference">
        <h3>${language === "tl" ? "Red Hat command reference" : "Red Hat command reference"} · ${count}</h3>
        <input type="search" class="shell-search" data-redhat-search placeholder="${language === "tl" ? "Hanapin ang Red Hat command..." : "Search Red Hat command..."}">
        ${catalog.map(group => `
          <section class="command-category">
            <h4>${group.category}</h4>
            ${group.commands.map(([command, purpose, example, expected]) => `
              <article class="command-item" data-redhat-command="${command.toLowerCase()}">
                <button type="button" class="command-name" data-paste-redhat="${example.replace(/"/g, "&quot;")}"><code>${command}</code></button>
                <p>${purpose}</p>
                <div><strong>Example:</strong> <code>${example}</code></div>
                <div><strong>Expected:</strong> <code>${expected}</code></div>
              </article>`).join("")}
          </section>`).join("")}
      </div>`;
  }

  function redHatLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "redhat" };
    const missionKey = "cyberpath-redhat-missions-v1";
    let missionProgress = [];
    try { missionProgress = JSON.parse(localStorage.getItem(missionKey) || "[]"); } catch { missionProgress = []; }
    const missions = [
      {
        id: "log-investigation",
        title: "Log Investigation",
        command: "cat /var/log/secure",
        description: "Hanapin ang attacker IP na may paulit-ulit na \"Failed password\" sa SSH.",
        career: "Ginagamit ito ng SOC analyst at Linux administrator sa pagtukoy ng brute-force attempts at suspicious source IP.",
        output: "Dec 28 09:05 sshd[420]: Failed password for admin from 203.0.113.44 port 51222\nDec 28 09:06 sshd[421]: Failed password for admin from 203.0.113.44 port 51223\nDec 28 09:07 sshd[422]: Failed password for admin from 203.0.113.44 port 51224\nAttacker IP: 203.0.113.44"
      },
      {
        id: "file-hardening",
        title: "File Permissions Hardening",
        command: "chmod 600 secret.txt",
        description: "I-lock ang secret.txt para mabasa lamang ng file owner.",
        career: "Ginagamit ito ng Red Hat admin sa least privilege at secure handling ng credentials/configuration files.",
        output: "Mode changed: secret.txt -> -rw-------\nOwner: read/write\nGroup: no access\nOthers: no access"
      },
      {
        id: "firewall-defense",
        title: "Firewall Defense",
        command: "sudo firewall-cmd --add-service=https --permanent",
        description: "Payagan ang HTTPS traffic sa Red Hat firewall nang permanent.",
        career: "Ginagamit ito ng system at security admin sa secure web service exposure at documented firewall changes.",
        output: "success\nHTTPS service added permanently.\nNote: firewalld reload is required before runtime activation."
      },
      {
        id: "rootless-podman",
        title: "Rootless Container Check",
        command: "podman ps",
        description: "I-verify kung tumatakbo ang isolated lab containers.",
        career: "Ginagamit ito ng Red Hat engineers at security teams sa container inventory at rootless workload monitoring.",
        output: "CONTAINER ID  IMAGE          STATUS        PORTS\nc0ffee42      lab-web:latest Up 12 minutes 127.0.0.1:3000->3000/tcp"
      }
    ];

    const completedCount = missions.filter(mission => missionProgress.includes(mission.id)).length;
    const progressPercent = Math.round((completedCount / missions.length) * 100);
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Red Hat & Linux Security Terminal" : "Red Hat & Linux Security Terminal"}</h1><p>${language === "tl" ? "Gamitin ang realistic Red Hat-style terminal at kumpletuhin ang 4 guided missions." : "Use the realistic Red Hat-style terminal and complete 4 guided missions."}</p></div></div>
      <div class="redhat-progress">
        <div><strong>${completedCount}/${missions.length}</strong><span>${language === "tl" ? "missions complete" : "missions complete"}</span></div>
        <div class="progress-track"><span style="width:${progressPercent}%"></span></div>
      </div>
      <div class="redhat-missions">
        ${missions.map((mission, index) => `
          <article class="mission-card card ${missionProgress.includes(mission.id) ? "completed" : ""}" data-mission="${mission.id}">
            <div class="mission-number">${missionProgress.includes(mission.id) ? "✓" : index + 1}</div>
            <div>
              <span class="eyebrow">${language === "tl" ? "Mission" : "Mission"} ${index + 1}</span>
              <h2>${mission.title}</h2>
              <p>${mission.description}</p>
              <div class="career-note"><strong>${language === "tl" ? "Real-world career note" : "Real-world career note"}:</strong> ${mission.career}</div>
              <button class="paste-command" type="button" data-paste-command="${mission.command.replace(/"/g, "&quot;")}">${language === "tl" ? "Click to paste command" : "Click to paste command"} <code>${mission.command}</code></button>
            </div>
          </article>`).join("")}
      </div>
      <div class="lab-layout redhat-layout">
        <section class="lab-terminal redhat-terminal">
          <div class="terminal-bar"><span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span></div>
          <div class="terminal-output" id="labOutput">[jayson@redhat-lab ~]$ help
Available: help, clear, ls -la, cat /var/log/secure, chmod 600 secret.txt, sudo firewall-cmd --list-all, sudo firewall-cmd --add-service=https --permanent, podman ps
</div>
          <div class="lab-input-row"><span class="lab-prompt">[jayson@redhat-lab ~]$</span><input id="labInput" autocomplete="off" aria-label="Red Hat command"></div>
        </section>
        <aside class="lab-sidebar">
          <div class="hint-card"><h3>${language === "tl" ? "How to use" : "How to use"}</h3><ol><li>${language === "tl" ? "Basahin ang mission." : "Read the mission."}</li><li>${language === "tl" ? "Pindutin ang paste button." : "Click the paste button."}</li><li>${language === "tl" ? "Pindutin ang Enter." : "Press Enter."}</li><li>${language === "tl" ? "Basahin ang output." : "Read the output."}</li></ol></div>
          <div class="hint-card"><h3>${language === "tl" ? "Mission output" : "Mission output"}</h3><pre id="redhatMissionOutput">${language === "tl" ? "Walang command na natapos pa." : "No command completed yet."}</pre></div>
          ${buildRedHatCommandReference()}
        </aside>
      </div>`;
    updateRedHatMissionUI("cyberpath-redhat-missions-v1");
  }

  function redHatHardeningLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "redhat-hardening" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Hardening at Podman" : "Red Hat Hardening & Podman"}</h1><p>${language === "tl" ? "Gabay sa firewall, SELinux, at rootless container practice." : "Guided firewall, SELinux, and rootless container practice."}</p></div></div>
      <div class="hardening-grid">
        <article class="card hardening-card"><span class="eyebrow">Scenario 1</span><h2>SSH Hardening</h2><p>Edit simulated <code>/etc/ssh/sshd_config</code>.</p>
          <label class="hardening-option"><input type="checkbox" id="permitRootNo" checked> PermitRootLogin no</label>
          <label class="hardening-option"><input type="checkbox" id="passwordAuthNo" checked> PasswordAuthentication no</label>
          <button class="primary-button" data-action="apply-ssh-hardening">Apply & Reload SSHD</button><pre id="sshHardeningOutput" class="hardening-output">Waiting for configuration...</pre>
        </article>
        <article class="card hardening-card"><span class="eyebrow">Scenario 2</span><h2>SELinux Mode</h2><p>Server detected: <strong>Permissive</strong>. Choose the secure enforced command.</p>
          <button class="hardening-choice" data-selinux-answer="wrong"><code>sudo setenforce 0</code><span>Permissive</span></button>
          <button class="hardening-choice" data-selinux-answer="correct"><code>sudo setenforce 1</code><span>Enforcing</span></button>
          <pre id="selinuxOutput" class="hardening-output">getenforce: Permissive</pre>
        </article>
        <article class="card hardening-card"><span class="eyebrow">Scenario 3</span><h2>Podman Rootless Security</h2><p>Why is rootless Podman safer than a privileged Docker daemon?</p>
          <button class="hardening-choice" data-podman-answer="wrong">It runs containers without isolation</button>
          <button class="hardening-choice" data-podman-answer="correct">It limits container privileges to the user's namespace</button>
          <pre id="podmanOutput" class="hardening-output">Choose the best answer.</pre>
        </article>
        <article class="card hardening-card chmod-card"><span class="eyebrow">chmod Calculator</span><h2>${language === "tl" ? "Permission Calculator" : "Permission Calculator"}</h2>
          ${["owner","group","public"].map(group => `
            <div class="chmod-group"><strong>${group[0].toUpperCase()+group.slice(1)}</strong>
              <label><input type="checkbox" data-chmod="${group}-read"> Read (4)</label>
              <label><input type="checkbox" data-chmod="${group}-write"> Write (2)</label>
              <label><input type="checkbox" data-chmod="${group}-execute"> Execute (1)</label>
            </div>`).join("")}
          <div class="chmod-result"><span>${language === "tl" ? "Numeric code" : "Numeric code"}</span><strong id="chmodCode">000</strong></div>
          <p class="chmod-explanation" id="chmodExplanation">${language === "tl" ? "Pumili ng permissions para makita ang numeric code at gamit nito." : "Choose permissions to see the numeric code and its use."}</p>
        </article>
      </div>
      <div class="career-tip"><strong>Career Tip:</strong> ${language === "tl" ? "Sa Red Hat operations, i-test muna ang SSH at SELinux changes sa maintenance window at i-document ang rollback." : "In Red Hat operations, test SSH and SELinux changes during a maintenance window and document rollback."}</div>`;
  }

  function mockSocialAccountLab() {
    setActiveNav("career");
    activeRoute = { view: "career", catalog: null, section: null, lab: "mock-social" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Mock Social Account Lab" : "Mock Social Account Lab"}</h1><p>${language === "tl" ? "Fictional account defense lab. Walang totoong social-media account o credentials." : "Fictional account defense lab. No real social-media account or credentials."}</p></div></div>
      <div class="mock-social-grid">
        <article class="card mock-login-card">
          <span class="eyebrow">Simulated login</span>
          <h2>Demo Account</h2>
          <label>${language === "tl" ? "Username" : "Username"}<input id="mockUsername" value="demo-user"></label>
          <label>${language === "tl" ? "Password" : "Password"}<input id="mockPassword" type="password" value="" placeholder="Demo password"></label>
          <button class="primary-button" type="button" data-action="mock-login">Test login</button>
          <pre id="mockLoginOutput" class="hardening-output">No login attempt yet.</pre>
        </article>
        <article class="card mock-defense-card">
          <span class="eyebrow">Blue Team defenses</span>
          <h2>${language === "tl" ? "I-enable ang mga protection" : "Enable protections"}</h2>
          <label class="hardening-option"><input id="mockMfa" type="checkbox"> MFA enabled</label>
          <label class="hardening-option"><input id="mockRateLimit" type="checkbox"> Rate limiting enabled</label>
          <label class="hardening-option"><input id="mockStrongPassword" type="checkbox"> Strong password policy</label>
          <label class="hardening-option"><input id="mockRecovery" type="checkbox"> Verified account recovery</label>
          <button class="primary-button" type="button" data-action="apply-mock-defenses">Apply defenses</button>
          <pre id="mockDefenseOutput" class="hardening-output">Defenses not configured.</pre>
        </article>
        <article class="card mock-audit-card">
          <span class="eyebrow">Login audit</span>
          <h2>${language === "tl" ? "Attack/defense log" : "Attack/defense log"}</h2>
          <pre id="mockAuditLog">10:00 demo-user login attempt: no result
10:01 system: waiting for attacker/defense test</pre>
        </article>
      </div>
      <div class="career-tip"><strong>${language === "tl" ? "Real-world explanation" : "Real-world explanation"}:</strong> ${language === "tl"
        ? "Mga tunay na account ay dapat protektahan gamit ang MFA, unique password, secure recovery, session revocation, at login alerts. Huwag subukan ang password guessing sa real social-media accounts."
        : "Real accounts should use MFA, unique passwords, secure recovery, session revocation, and login alerts. Do not password-guess real social-media accounts."}</div>`;
  }

  function webMissionsLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "web-missions" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Web Exploitation Missions" : "Web Exploitation Missions"}</h1><p>${language === "tl" ? "Mga guided mission sa local Juice Shop at DVWA lamang." : "Guided missions on local Juice Shop and DVWA only."}</p></div></div>
      <div class="mission-grid">
        <article class="card mission-card"><span class="eyebrow">Mission 1</span><h2>Score Board Discovery</h2><ol><li>Open Juice Shop locally</li><li>Manually enter <code>/#/score-board</code></li><li>Document the hidden route</li><li>Explain why hidden UI paths need server-side access control</li></ol><button class="outline-button" data-copy-mission="/#/score-board">Copy path</button><button class="primary-button" data-action="open-juice">Open Juice Shop</button></article>
        <article class="card mission-card"><span class="eyebrow">Mission 2</span><h2>DOM XSS</h2><ol><li>Open only the local training search page</li><li>Test the supplied sample payload</li><li>Observe whether raw HTML executes</li><li>Recommend output encoding and sanitization</li></ol><button class="outline-button" data-copy-mission="&lt;iframe src='javascript:alert(\\&quot;xss\\&quot;)'&gt;">Copy payload</button></article>
        <article class="card mission-card"><span class="eyebrow">Mission 3</span><h2>SQL Injection Login Bypass</h2><ol><li>Open the local DVWA login</li><li>Use only the lab payload</li><li>Observe authentication behavior</li><li>Recommend parameterized queries</li></ol><button class="outline-button" data-copy-mission="' OR 1=1--">Copy payload</button><button class="primary-button" data-action="open-dvwa">Open DVWA</button></article>
        <article class="card mission-card"><span class="eyebrow">Mission 4</span><h2>Broken Access Control</h2><ol><li>Open Juice Shop locally</li><li>Try the known admin route only inside the lab</li><li>Document unauthorized access</li><li>Recommend server-side authorization checks</li></ol><button class="outline-button" data-copy-mission="/#/administration">Copy path</button><button class="primary-button" data-action="open-juice">Open Juice Shop</button></article>
        <article class="card mission-card"><span class="eyebrow">Safety Lab</span><h2>Mock Social Account Defense</h2><ol><li>Test a fictional login</li><li>Enable MFA and rate limiting</li><li>Review password and recovery controls</li><li>Preserve the login audit log</li></ol><button class="primary-button" data-action="open-mock-social-lab">Open mock lab</button></article>
        <article class="card mission-card"><span class="eyebrow">Mission 3</span><h2>${language === "tl" ? "Gumawa ng finding report" : "Create a finding report"}</h2><ol><li>Set severity</li><li>Preserve screenshot/evidence</li><li>Explain impact</li><li>State remediation</li></ol><button class="outline-button" data-action="open-report-builder">Build Report</button></article>
      </div>`;
  }

  function socLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "soc" };
    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "SOC Incident Response Scenario" : "SOC Incident Response Scenario"}</h1><p>${language === "tl" ? "Basahin ang attack logs at piliin ang tamang response." : "Read attack logs and choose the correct response."}</p></div></div>
      <div class="soc-scenarios">
        <article class="card soc-log"><h2>Scenario 1: SQL Injection Alert</h2><pre>Web log: POST /login email=' OR 1=1--
WAF: suspicious SQL keyword detected
Database: unexpected authentication bypass</pre>
          <div class="soc-choices"><button class="soc-choice" data-soc-answer="wrong">Block JavaScript only</button><button class="soc-choice" data-soc-answer="correct">Parameterized queries + Prepared Statements + WAF rule</button><button class="soc-choice" data-soc-answer="wrong">Disable the database</button></div><div class="feedback" data-soc-feedback="1"></div>
        </article>
        <article class="card soc-log"><h2>Scenario 2: Brute Force SSH</h2><pre>500 failed SSH logins
Source IP: 203.0.113.44
Target: 10.10.10.20:22</pre>
          <div class="soc-choices"><button class="soc-choice" data-soc-answer="wrong">Allow all traffic</button><button class="soc-choice" data-soc-answer="correct">sudo firewall-cmd --add-rich-rule='rule family=ipv4 source address=203.0.113.44 port port=22 protocol=tcp reject'</button><button class="soc-choice" data-soc-answer="wrong">Delete the SSH logs</button></div><div class="feedback" data-soc-feedback="2"></div>
        </article>
        <article class="card soc-log"><h2>Scenario 3: Unencrypted Traffic</h2><pre>Wireshark: HTTP POST /rest/user/login
Plain-text password field visible
TLS: no encryption detected</pre>
          <div class="soc-choices"><button class="soc-choice" data-soc-answer="wrong">Keep HTTP only</button><button class="soc-choice" data-soc-answer="correct">Enforce HTTPS / TLSv1.3 and rotate exposed credentials</button><button class="soc-choice" data-soc-answer="wrong">Disable packet logging</button></div><div class="feedback" data-soc-feedback="3"></div>
        </article>
      </div>
      <div class="career-tip"><strong>Career Tip:</strong> ${language === "tl" ? "Sa SOC work, i-preserve ang logs, i-contain ang threat, i-verify ang remediation, at i-document ang timeline." : "In SOC work, preserve logs, contain the threat, verify remediation, and document the timeline."}</div>`;
  }

  function packetAnalysisLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "packet-analysis" };
    setCareerProgress("packet-analysis", true);
    const packets = [
      { no: 1, time: "0.0001", source: "192.168.1.10", destination: "192.168.1.1", protocol: "DNS", length: 74, color: "dns", info: "Standard query A secure-update.badexample", details: "Suspicious domain DNS request for secure-update.badexample", fields: "Transaction ID: 0x4a21<br>Question: secure-update.badexample A" },
      { no: 2, time: "0.0020", source: "192.168.1.1", destination: "192.168.1.10", protocol: "DNS", length: 90, color: "dns", info: "Standard query response A 10.10.10.20", details: "DNS response maps login.local to 10.10.10.20", fields: "Answer: 10.10.10.20 TTL: 60" },
      { no: 3, time: "0.0100", source: "192.168.1.10", destination: "10.10.10.20", protocol: "TCP", length: 66, color: "tcp", info: "SYN 49152 > 80", details: "TCP SYN establishes an HTTP connection.", fields: "Flags: SYN<br>Sequence: 1001" },
      { no: 4, time: "0.0112", source: "10.10.10.20", destination: "192.168.1.10", protocol: "TCP", length: 66, color: "tcp", info: "SYN, ACK 80 > 49152", details: "Server acknowledges the SYN.", fields: "Flags: SYN, ACK<br>Sequence: 5001" },
      { no: 5, time: "0.0125", source: "192.168.1.10", destination: "10.10.10.20", protocol: "HTTP", length: 352, color: "http", info: "POST /rest/user/login HTTP/1.1", details: "Unencrypted login payload submitted over plain HTTP.", fields: "Method: POST<br>Host: login.local<br><strong>Synthetic credentials:</strong> username=student_demo password=CyberLab123!" },
      { no: 6, time: "0.0180", source: "10.10.10.20", destination: "192.168.1.10", protocol: "HTTP", length: 182, color: "http", info: "HTTP/1.1 200 OK", details: "Server response confirms the simulated request completed.", fields: "Status: 200 OK<br>Content-Type: text/html" },
      { no: 7, time: "0.0200", source: "192.168.1.10", destination: "10.10.10.30", protocol: "TCP", length: 60, color: "tcp-error", info: "RST, ACK retransmission", details: "A TCP reset indicates an abnormal or closed connection.", fields: "Flags: RST, ACK" },
      { no: 8, time: "0.0300", source: "192.168.1.10", destination: "10.10.10.40", protocol: "TLSv1.3", length: 140, color: "tls", info: "Application Data", details: "TLS encrypts this application payload.", fields: "Version: TLS 1.3<br>Payload: encrypted" }
    ];
    packetCaptureData = packets;

    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Wireshark at Packet Analysis" : "Wireshark & Packet Analysis Lab"}</h1><p>${language === "tl" ? "Synthetic capture para sa HTTP, DNS, TCP, at TLS practice. Walang totoong user credentials." : "Synthetic capture for HTTP, DNS, TCP, and TLS practice. No real user credentials."}</p></div></div>
      <div class="packet-lab">
        <div class="packet-toolbar">
          <label for="packetFilter">${language === "tl" ? "Display filter" : "Display filter"}</label>
          <input id="packetFilter" type="text" value="all" placeholder="http, dns, tcp">
          <button class="primary-button" type="button" data-action="apply-packet-filter">${language === "tl" ? "I-apply" : "Apply"}</button>
          <button class="outline-button" type="button" data-action="clear-packet-filter">${language === "tl" ? "I-clear" : "Clear"}</button>
        </div>
        <div class="tcpdump-builder">
          <h3><code>tcpdump</code> ${language === "tl" ? "Command Builder" : "Command Builder"}</h3>
          <div class="tcpdump-command"><code>sudo tcpdump -i any -c 20 -w capture.pcap</code></div>
          <div class="tcpdump-explain">
            <span><strong>-i any</strong> — ${language === "tl" ? "i-capture sa lahat ng interfaces" : "capture on all interfaces"}</span>
            <span><strong>-c 20</strong> — ${language === "tl" ? "ihinto pagkatapos ng 20 packets" : "stop after 20 packets"}</span>
            <span><strong>-w capture.pcap</strong> — ${language === "tl" ? "i-save sa pcap file" : "save to a pcap file"}</span>
          </div>
        </div>
        <div class="packet-legend">
          <span class="packet-key http">HTTP</span><span class="packet-key dns">DNS</span><span class="packet-key tcp-error">TCP error</span><span class="packet-key tls">TLS</span>
        </div>
        <div class="packet-table-wrap">
          <table class="packet-table">
            <thead><tr><th>No.</th><th>Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th>Length</th><th>Info</th></tr></thead>
            <tbody id="packetRows"></tbody>
          </table>
        </div>
        <aside class="packet-details" id="packetDetails">
          <h3>${language === "tl" ? "Packet details" : "Packet details"}</h3>
          <p>${language === "tl" ? "Pindutin ang isang packet upang makita ang detalye." : "Click a packet to inspect its details."}</p>
        </aside>
        <article class="callout packet-coaching">
          <strong>${language === "tl" ? "Tagalog coaching" : "Tagalog coaching"}</strong>
          <p>${language === "tl"
            ? "Sa totoong trabaho, ginagamit ang packet analysis para i-trace ang source, destination, protocol, at timing. Kapag HTTP POST ang nakita at plain text ang credentials, i-report ang risk at i-recommend ang HTTPS/TLS at credential rotation."
            : "Sa totoong trabaho, ginagamit ang packet analysis para i-trace ang source, destination, protocol, at timing. Kapag HTTP POST ang nakita at plain text ang credentials, i-report ang risk at i-recommend ang HTTPS/TLS at credential rotation."}</p>
        </article>
      </div>`;

    renderPacketRows(packets, "all");
  }

  function renderPacketRows(packets, filter) {
    const normalized = String(filter).trim().toLowerCase();
    const filtered = normalized === "" || normalized === "all"
      ? packets
      : packets.filter(packet => String(packet.protocol).toLowerCase() === normalized || (normalized === "tcp" && packet.protocol === "TCP"));

    const rows = document.getElementById("packetRows");
    if (!rows) return;
    rows.innerHTML = filtered.map(packet => `
      <tr class="packet-row ${packet.color}" data-packet="${packet.no}">
        <td>${packet.no}</td><td>${packet.time}</td><td>${packet.source}</td><td>${packet.destination}</td>
        <td><strong>${packet.protocol}</strong></td><td>${packet.length}</td><td>${packet.info}</td>
      </tr>`).join("");

    rows.querySelectorAll("[data-packet]").forEach(row => {
      row.addEventListener("click", () => {
        const packet = packets.find(item => item.no === Number(row.dataset.packet));
        if (!packet) return;
        document.querySelectorAll(".packet-row").forEach(item => item.classList.remove("selected"));
        row.classList.add("selected");
        document.getElementById("packetDetails").innerHTML = `
          <h3>${language === "tl" ? "Packet details" : "Packet details"} #${packet.no}</h3>
          <p><strong>Protocol:</strong> ${packet.protocol}</p>
          <p>${packet.details}</p>
          <div class="packet-fields">${packet.fields}</div>`;
      });
    });

    showToast(normalized === "all"
      ? (language === "tl" ? "Ipinapakita ang lahat ng packet." : "Showing all packets.")
      : (language === "tl" ? `Filter: ${normalized}` : `Filter: ${normalized}`));
  }

  function networkLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "network" };
    const networkReference = buildCommandReference(["Networking", "System information"]);
    const tasks = language === "tl" ? [
      ["help", "Alamin ang available na lab commands"],
      ["ip", "Hanapin ang IPv4 address ng device"],
      ["ping", "Suriin ang reachability ng gateway"],
      ["trace", "Sundan ang route papunta sa gateway"]
    ] : [
      ["help", "Discover available lab commands"],
      ["ip", "Find the device IPv4 address"],
      ["ping", "Test gateway reachability"],
      ["trace", "Trace the route to the gateway"]
    ];

    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Network Discovery Lab" : "Network Discovery Lab"}</h1><p>${language === "tl" ? "Ligtas na browser simulation. Hindi nito sinusuri o binabago ang totoong network." : "Safe browser simulation. You are not scanning or changing real networks."}</p></div></div>
      <div class="lab-layout">
        <section class="lab-terminal">
          <div class="terminal-bar"><span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span></div>
          <div class="terminal-output" id="labOutput">CyberPath Lab Environment
${language === "tl" ? "I-type ang" : "Type"} <strong>help</strong> ${language === "tl" ? "para makita ang mga available na command." : "to see available commands."}

</div>
          <div class="lab-input-row"><span class="lab-prompt">learner@cyberpath:~$</span><input id="labInput" autocomplete="off" aria-label="Lab command"></div>
        </section>
        <aside class="lab-sidebar">
          <div class="task-card"><h3>${language === "tl" ? "Mga Lab Task" : "Lab tasks"}</h3><div class="task-list">${tasks.map(([id, text]) => `<div class="task-item ${progress.labTasks.includes(id) ? "done" : ""}" data-task="${id}"><span class="task-check">${progress.labTasks.includes(id) ? "✓" : ""}</span><span>${text}</span></div>`).join("")}</div></div>
          <div class="hint-card"><h3>${language === "tl" ? "Hakbang-hakbang" : "Step-by-step"}</h3><p>1. <strong>help</strong><br>2. <strong>ipconfig</strong><br>3. <strong>ping 192.168.1.1</strong><br>4. <strong>tracert 192.168.1.1</strong></p></div>
          ${networkReference}
          ${buildAllShellReference()}
        </aside>
      </div>`;
    document.getElementById("labInput").focus();
  }

  function linuxLab() {
    setActiveNav("lab");
    activeRoute = { view: "lab", catalog: null, section: null, lab: "linux" };
    const linuxReference = buildCommandReference([
      "System information", "Files and directories", "Users and permissions",
      "Processes and services", "Text and data", "Environment and packages"
    ]);
    const tasks = [
      ["whoami", language === "tl" ? "Alamin ang kasalukuyang user" : "Identify the current user"],
      ["pwd", language === "tl" ? "Hanapin ang kasalukuyang directory" : "Find the current directory"],
      ["ls", language === "tl" ? "Ilista ang files at hidden entries" : "List files and hidden entries"],
      ["permissions", language === "tl" ? "Tingnan ang file permissions" : "Inspect file permissions"],
      ["processes", language === "tl" ? "Ilista ang tumatakbong processes" : "View running processes"]
    ];

    viewContainer.innerHTML = `
      <div class="page-heading"><div><h1>${language === "tl" ? "Linux Fundamentals Lab" : "Linux Fundamentals Lab"}</h1><p>${language === "tl" ? "Mag-practice ng ligtas na Linux commands sa browser simulation." : "Practice safe commands inside a browser simulation."}</p></div></div>
      <div class="lab-layout">
        <section class="lab-terminal">
          <div class="terminal-bar"><span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span></div>
          <div class="terminal-output" id="labOutput">CyberPath Linux Lab
${language === "tl" ? "I-type ang" : "Type"} <strong>help</strong> ${language === "tl" ? "para magsimula." : "to begin."}

</div>
          <div class="lab-input-row"><span class="lab-prompt">learner@cyberlab:~$</span><input id="labInput" autocomplete="off" aria-label="Lab command"></div>
        </section>
        <aside class="lab-sidebar">
          <div class="task-card"><h3>${language === "tl" ? "Mga Guided Task" : "Guided tasks"}</h3><div class="task-list">${tasks.map(([id, text]) => `<div class="task-item ${progress.labTasks.includes(id) ? "done" : ""}" data-task="${id}"><span class="task-check">${progress.labTasks.includes(id) ? "✓" : ""}</span><span>${text}</span></div>`).join("")}</div></div>
          <div class="hint-card"><h3>${language === "tl" ? "Hakbang-hakbang" : "Step-by-step"}</h3><p>1. <strong>whoami</strong><br>2. <strong>pwd</strong><br>3. <strong>ls -la</strong><br>4. <strong>ls -l note.txt</strong><br>5. <strong>ps aux</strong></p></div>
          ${linuxReference}
          ${buildAllShellReference()}
        </aside>
      </div>`;
    document.getElementById("labInput").focus();
  }

  function buildCommandReference(categories) {
    const catalog = window.terminalCommandCatalog || [];
    const selected = catalog.filter(group => categories.includes(group.category));
    return `
      <div class="command-reference">
        <div class="command-reference-head">
          <h3>${language === "tl" ? "Command Reference" : "Command Reference"}</h3>
          <input type="search" aria-label="${language === "tl" ? "Hanapin ang command" : "Search command"}" data-command-search placeholder="${language === "tl" ? "Hanapin..." : "Search..."}">
        </div>
        ${selected.map(group => `
          <section class="command-category" data-category="${group.category}">
            <h4>${group.category}</h4>
            ${group.commands.map(([command, purpose, example, expected]) => `
              <article class="command-item" data-command-row="${command.toLowerCase()}">
                <button type="button" class="command-name" data-copy-command="${example.replace(/"/g, "&quot;")}"><code>${command}</code></button>
                <p>${purpose}</p>
                <div><strong>${language === "tl" ? "Example" : "Example"}:</strong> <code>${example}</code></div>
                <div><strong>${language === "tl" ? "Expected" : "Expected"}:</strong> <code>${expected}</code></div>
              </article>`).join("")}
          </section>`).join("")}
        <div class="command-footer">
          <button type="button" class="outline-button" data-action="open-real-terminal">${language === "tl" ? "Buksan ang Ubuntu Terminal" : "Open Ubuntu Terminal"}</button>
        </div>
      </div>`;
  }

  function openRealTerminal() {
    const terminalHint = language === "tl"
      ? "Sa Windows, buksan ang Ubuntu Terminal at i-type ang command na na-copy mo."
      : "On Windows, open Ubuntu Terminal and type the command you copied.";
    showToast(terminalHint);
  }

  function updateRedHatMissionUI(missionKey) {
    let missionProgress = [];
    try { missionProgress = JSON.parse(localStorage.getItem(missionKey) || "[]"); } catch { missionProgress = []; }
    missionProgress.forEach(id => {
      const card = document.querySelector(`[data-mission="${id}"]`);
      if (!card) return;
      card.classList.add("completed");
      const number = card.querySelector(".mission-number");
      if (number) number.textContent = "✓";
    });
    const progressBar = document.querySelector(".redhat-progress .progress-track span");
    const progressText = document.querySelector(".redhat-progress strong");
    if (progressBar) progressBar.style.width = `${Math.round((missionProgress.length / 4) * 100)}%`;
    if (progressText) progressText.textContent = `${missionProgress.length}/4`;
  }

  function getStudyPlan() {
    try { return JSON.parse(localStorage.getItem("cyberpath-study-plan-v1") || "[]"); }
    catch { return []; }
  }

  function saveStudyPlan() {
    const checked = Array.from(document.querySelectorAll("[data-study-day]:checked")).map(input => Number(input.dataset.studyDay));
    localStorage.setItem("cyberpath-study-plan-v1", JSON.stringify(checked));
    const count = document.getElementById("studyPlanCount");
    if (count) count.textContent = `${checked.length}/7`;
  }

  function calculateChmod() {
    const groups = ["owner", "group", "public"];
    let numeric = "";
    groups.forEach(group => {
      let value = 0;
      if (document.querySelector(`[data-chmod="${group}-read"]`)?.checked) value += 4;
      if (document.querySelector(`[data-chmod="${group}-write"]`)?.checked) value += 2;
      if (document.querySelector(`[data-chmod="${group}-execute"]`)?.checked) value += 1;
      numeric += String(value);
    });
    const output = document.getElementById("chmodCode");
    if (output) output.textContent = numeric;
    const explanation = document.getElementById("chmodExplanation");
    if (explanation) {
      const meanings = {
        "600": "Secret file: owner can read/write; group and public cannot access.",
        "644": "Text file: owner reads/writes; group and public can read.",
        "755": "Executable: owner has full control; group and public can read/execute.",
        "700": "Private directory/script: owner has full control; no others.",
        "777": "Unrestricted access: generally unsafe and rarely recommended."
      };
      explanation.textContent = meanings[numeric] || `${language === "tl" ? "Numeric permission" : "Numeric permission"} ${numeric}: ${language === "tl" ? "surin kung sino ang dapat makabasa, makasulat, o makapag-execute." : "review who should read, write, or execute."}`;
    }
  }

  function completeLabTask(taskId) {
    if (progress.labTasks.includes(taskId)) return;
    progress.labTasks.push(taskId);
    progress.xp += 40;
    saveProgress();
    const item = document.querySelector(`[data-task="${taskId}"]`);
    if (item) {
      item.classList.add("done");
      item.querySelector(".task-check").textContent = "✓";
    }
    showToast(language === "tl" ? "Nakumpleto ang lab task! +40 XP" : "Lab task completed! +40 XP");
  }

  function executeLabCommand(command) {
    const output = document.getElementById("labOutput");
    if (!output) return;

    const raw = command.trim();
    const clean = raw.toLowerCase();
    if (!clean) return;

    if (clean === "clear" || clean === "linisin") {
      output.textContent = "";
      return;
    }

    let response = "";
    if (activeRoute.lab === "redhat") {
      const missionKey = "cyberpath-redhat-missions-v1";
      let missionProgress = [];
      try { missionProgress = JSON.parse(localStorage.getItem(missionKey) || "[]"); } catch { missionProgress = []; }
      const completeMission = (id) => {
        if (!missionProgress.includes(id)) {
          missionProgress.push(id);
          localStorage.setItem(missionKey, JSON.stringify(missionProgress));
          setCareerProgress("redhat-linux", true);
          completeLabTask(`redhat-${id}`);
          updateRedHatMissionUI(missionKey);
        }
      };
      if (clean === "help") response = "Available: help, clear, ls -la, cat /var/log/secure, chmod 600 secret.txt, sudo firewall-cmd --list-all, sudo firewall-cmd --add-service=https --permanent, podman ps";
      else if (clean === "ls -la") response = "-rw------- 1 jayson jayson 128 secret.txt\n-rw-r--r-- 1 jayson jayson 256 evidence.txt";
      else if (clean === "cat /var/log/secure") {
        response = "Dec 28 09:05 sshd[420]: Failed password for admin from 203.0.113.44\nDec 28 09:06 sshd[421]: Failed password for admin from 203.0.113.44\nDec 28 09:07 sshd[422]: Failed password for admin from 203.0.113.44\nAttacker IP: 203.0.113.44";
        completeMission("log-investigation");
      } else if (clean === "chmod 600 secret.txt") {
        response = "Mode changed: secret.txt -> -rw-------\nOwner: read/write\nGroup: no access\nOthers: no access";
        completeMission("file-hardening");
      } else if (clean === "sudo firewall-cmd --list-all") {
        response = "public (active)\nservices: ssh dhcpv6-client\nports:";
      } else if (clean === "sudo firewall-cmd --add-service=https --permanent") {
        response = "success\nHTTPS service added permanently.\nRun: sudo firewall-cmd --reload";
        completeMission("firewall-defense");
      } else if (clean === "podman ps") {
        response = "CONTAINER ID  IMAGE          STATUS        PORTS\nc0ffee42      lab-web:latest Up 12 minutes 127.0.0.1:3000->3000/tcp";
        completeMission("rootless-podman");
      } else {
        const catalog = window.redHatCommandCatalog || [];
        let match = null;
        for (const group of catalog) {
          match = group.commands.find(([name]) => clean === name || clean.startsWith(`${name} `));
          if (match) break;
        }
        response = match
          ? `Purpose: ${match[1]}\nExample: ${match[2]}\nExpected: ${match[3]}`
          : "Command not found in the Red Hat reference. Use help or search the command reference.";
      }
      output.textContent += `${raw}\n${response}\n\n`;
      const missionOutput = document.getElementById("redhatMissionOutput");
      if (missionOutput) missionOutput.textContent = response;
      output.scrollTop = output.scrollHeight;
      return;
    }
    if (activeRoute.lab === "redhat-hardening") {
      if (clean === "help") response = "Available: firewall-cmd --list-all, getenforce, podman ps, podman run --rm alpine";
      else if (clean === "firewall-cmd --list-all") response = "public (active)\nservices: ssh dhcpv6-client\nports:";
      else if (clean === "getenforce") response = "Enforcing";
      else if (clean === "podman ps") response = "CONTAINER ID  IMAGE  STATUS  PORTS\n3c1e7a0  cyberlab  Up  health checked";
      else if (clean === "podman run --rm alpine uname -a") response = "Linux alpine 6.8.0 generic x86_64";
      else response = "Command not recognized. Type help.";
      output.textContent += `${raw}\n${response}\n\n`;
      output.scrollTop = output.scrollHeight;
      return;
    }
    if (activeRoute.lab === "linux") {
      const aliases = {
        help: "help", tulong: "help",
        whoami: "whoami", "sino ako": "whoami",
        pwd: "pwd", saan: "pwd",
        ls: "ls", ilista: "ls",
        "ls -la": "ls",
        "ls -l note.txt": "permissions",
        permiso: "permissions",
        "ps aux": "processes", proseso: "processes"
      };
      const action = aliases[clean];
      if (clean === "help" || clean === "tulong") {
        response = language === "tl"
          ? "Mga available na command:\n  help / tulong\n  whoami / sino ako\n  pwd / saan\n  ls / ilista\n  ls -la\n  ls -l note.txt / permiso\n  ps aux / proseso\n  clear / linisin"
          : "Available commands:\n  help\n  whoami\n  pwd\n  ls\n  ls -la\n  ls -l note.txt\n  ps aux\n  clear";
      } else if (action === "whoami") {
        response = "learner";
        completeLabTask("whoami");
      } else if (action === "pwd") {
        response = "/home/learner";
        completeLabTask("pwd");
      } else if (action === "ls") {
        response = "drwxr-xr-x  .\ndrwxr-xr-x  ..\n-rw-r--r--  note.txt\n-rwxr-xr-x  scan_lab.sh";
        completeLabTask("ls");
      } else if (action === "permissions") {
        response = "-rw-r--r-- 1 learner learner 128 Dec 27 18:00 note.txt";
        completeLabTask("permissions");
      } else if (action === "processes") {
        response = "USER       PID  COMMAND\nlearner    420  bash\nlearner    510  security-lab\nroot       610  sshd";
        completeLabTask("processes");
      } else {
        response = language === "tl"
          ? `Hindi natukoy ang command: ${raw}\nI-type ang "help" o "tulong" para makita ang mga command.`
          : `Command not found: ${raw}\nType "help" to see available commands.`;
      }
      output.textContent += `learner@cyberlab:~$ ${raw}\n${response}\n\n`;
      output.scrollTop = output.scrollHeight;
      return;
    }

    if (clean === "help" || clean === "tulong") {
      response = language === "tl"
        ? "Mga available na command:\n  help / tulong\n  ipconfig\n  ping 192.168.1.1 / subok 192.168.1.1\n  tracert 192.168.1.1 / ruta 192.168.1.1\n  clear / linisin"
        : "Available commands:\n  help\n  ipconfig\n  ping 192.168.1.1\n  tracert 192.168.1.1\n  clear";
      completeLabTask("help");
    } else if (clean === "ipconfig") {
      response = "Windows IP Configuration\n\nIPv4 Address. . . . . . . . . . . : 192.168.1.10\nSubnet Mask . . . . . . . . . . : 255.255.255.0\nDefault Gateway . . . . . . . . : 192.168.1.1";
      completeLabTask("ip");
    } else if (clean.startsWith("ping ") || clean.startsWith("subok ")) {
      const target = clean.startsWith("subok ") ? clean.slice(6).trim() : clean.slice(5).trim();
      if (target === "192.168.1.1") {
        response = "Pinging 192.168.1.1 with 32 bytes of data:\nReply from 192.168.1.1: bytes=32 time=12ms TTL=64\nReply from 192.168.1.1: bytes=32 time=9ms TTL=64\n\nPackets: Sent = 2, Received = 2, Lost = 0";
        completeLabTask("ping");
      } else {
        response = language === "tl"
          ? `Validation: gumamit lamang ng lab target 192.168.1.1. Hindi tinukoy ang ${target || "walang target"}.`
          : `Validation: use only the lab target 192.168.1.1. ${target || "No target"} was not tested.`;
      }
    } else if (clean.startsWith("tracert ") || clean.startsWith("traceroute ") || clean.startsWith("ruta ")) {
      const target = clean.replace(/^(tracert|traceroute|ruta)\s*/, "").trim();
      if (target === "192.168.1.1") {
        response = "Tracing route to 192.168.1.1\n  1    8 ms    192.168.1.1";
        completeLabTask("trace");
      } else {
        response = language === "tl"
          ? `Validation: gumamit lamang ng lab target 192.168.1.1. Hindi tinukoy ang ${target || "walang target"}.`
          : `Validation: use only the lab target 192.168.1.1. ${target || "No target"} was not tested.`;
      }
    } else {
      response = language === "tl"
        ? `Hindi natukoy ang command: ${raw}\nI-type ang "help" o "tulong" para makita ang mga command.`
        : `Command not found: ${raw}\nType "help" to see available commands.`;
    }

    output.textContent += `learner@cyberpath:~$ ${raw}\n${response}\n\n`;
    output.scrollTop = output.scrollHeight;
  }

  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-view]");
    if (nav) {
      const view = nav.dataset.view;
      sidebar.classList.remove("open");
      if (view === "dashboard") dashboard();
      if (view === "roadmap") roadmap();
      if (view === "lesson") networkLesson();
      if (view === "lab") homelabView();
      if (view === "tools") toolsView();
      if (view === "career") careerSimulator();
      setActiveNav(view);
    }

    const catalogSection = event.target.closest("[data-catalog][data-section]");
    if (catalogSection) {
      if (catalogSection.dataset.catalog === linuxLesson.id) linuxLessonView(catalogSection.dataset.section);
      else if (catalogSection.dataset.catalog === securityOperationsLesson.id) securityOperationsView(catalogSection.dataset.section);
      else if (catalogSection.dataset.catalog === redBlueLesson.id) redBlueView(catalogSection.dataset.section);
      else if (catalogSection.dataset.catalog === scriptingLesson.id) scriptingView(catalogSection.dataset.section);
      else if (catalogSection.dataset.catalog === securityFundamentalsLesson.id) securityFundamentalsView(catalogSection.dataset.section);
      else if (catalogSection.dataset.catalog === cybersecurityProgrammingLesson.id) cybersecurityProgrammingView(catalogSection.dataset.section);
      else networkLesson(catalogSection.dataset.section);
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      const actionName = action.dataset.action;
      if (actionName === "roadmap") roadmap();
      if (actionName === "lesson") networkLesson();
      if (actionName === "open-networking-basics-lab") networkLab();
      if (actionName === "open-linux-foundations-lab") linuxLab();
      if (actionName === "open-security-operations-lab") homelabView();
      if (actionName === "open-red-blue-lab") homelabView();
      if (actionName === "open-linux-lesson") linuxLessonView();
      if (actionName === "open-security-operations-lesson") securityOperationsView();
      if (actionName === "open-red-blue-lesson") redBlueView();
      if (actionName === "open-scripting-lesson") scriptingView();
      if (actionName === "open-packet-analysis-lesson") packetAnalysisView();
      if (actionName === "open-packet-analysis-lab") packetAnalysisLab();
      if (actionName === "open-security-fundamentals") securityFundamentalsView();
      if (actionName === "open-cybersecurity-programming") cybersecurityProgrammingView();
      if (actionName === "apply-ssh-hardening") applySshHardening();
      if (actionName === "mock-login") testMockLogin();
      if (actionName === "apply-mock-defenses") applyMockDefenses();
      if (actionName === "open-redhat-lab") redHatLab();
      if (actionName === "open-redhat-hardening-lab") redHatHardeningLab();
      if (actionName === "open-web-missions-lab") webMissionsLab();
      if (actionName === "open-soc-lab") socLab();
      if (actionName === "open-mock-social-lab") mockSocialAccountLab();
      if (actionName === "copy-resume-bullets") {
        const text = document.getElementById("resumeBullets")?.value || "";
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
        showToast(language === "tl" ? "Na-kopya ang resume bullets." : "Resume bullets copied.");
      }
      if (actionName === "open-dvwa") { setCareerProgress("web-missions", true); window.open("http://127.0.0.1:8083", "_blank", "noopener,noreferrer"); }
      if (actionName === "open-juice") { setCareerProgress("web-missions", true); window.open("http://127.0.0.1:3000", "_blank", "noopener,noreferrer"); }
      if (actionName === "apply-packet-filter") {
        const input = document.getElementById("packetFilter");
        renderPacketRows(packetCaptureData, input?.value || "all");
      }
      if (actionName === "clear-packet-filter") {
        const input = document.getElementById("packetFilter");
        if (input) input.value = "all";
        renderPacketRows(packetCaptureData, "all");
      }
      if (actionName === "open-scripting-automation-lab") scriptingLabView();
      if (actionName === "open-report-builder") reportBuilderView();
      if (actionName === "open-real-terminal") openRealTerminal();
      if (actionName === "run-script") runScriptingLab();
      if (actionName === "export-report") exportIncidentReport();
      if (actionName === "open-homelab") homelabView();
      if (actionName === "save-engagement") saveEngagement();
      if (actionName === "clear-engagement") clearEngagement();
      if (actionName === "next-networking-basics") {
        const index = Number(action.dataset.index);
        networkLesson(networkingLesson.sections[index + 1].id);
      }
      if (actionName === "previous-networking-basics") {
        const index = Number(action.dataset.index);
        networkLesson(networkingLesson.sections[index - 1].id);
      }
      if (actionName === "next-linux-foundations") {
        const index = Number(action.dataset.index);
        linuxLessonView(linuxLesson.sections[index + 1].id);
      }
      if (actionName === "previous-linux-foundations") {
        const index = Number(action.dataset.index);
        linuxLessonView(linuxLesson.sections[index - 1].id);
      }
      if (actionName === "next-security-operations") {
        const index = Number(action.dataset.index);
        securityOperationsView(securityOperationsLesson.sections[index + 1].id);
      }
      if (actionName === "previous-security-operations") {
        const index = Number(action.dataset.index);
        securityOperationsView(securityOperationsLesson.sections[index - 1].id);
      }
      if (actionName === "next-red-blue") {
        const index = Number(action.dataset.index);
        redBlueView(redBlueLesson.sections[index + 1].id);
      }
      if (actionName === "previous-red-blue") {
        const index = Number(action.dataset.index);
        redBlueView(redBlueLesson.sections[index - 1].id);
      }
      if (actionName === "next-scripting-automation") {
        const index = Number(action.dataset.index);
        scriptingView(scriptingLesson.sections[index + 1].id);
      }
      if (actionName === "previous-scripting-automation") {
        const index = Number(action.dataset.index);
        scriptingView(scriptingLesson.sections[index - 1].id);
      }
      if (actionName === "next-security-fundamentals") {
        const index = Number(action.dataset.index);
        securityFundamentalsView(securityFundamentalsLesson.sections[index + 1].id);
      }
      if (actionName === "previous-security-fundamentals") {
        const index = Number(action.dataset.index);
        securityFundamentalsView(securityFundamentalsLesson.sections[index - 1].id);
      }
      if (actionName === "next-cybersecurity-programming") {
        const index = Number(action.dataset.index);
        cybersecurityProgrammingView(cybersecurityProgrammingLesson.sections[index + 1].id);
      }
      if (actionName === "previous-cybersecurity-programming") {
        const index = Number(action.dataset.index);
        cybersecurityProgrammingView(cybersecurityProgrammingLesson.sections[index - 1].id);
      }
      if (actionName === "show-hint") {
        const hint = action.closest(".coaching-panel")?.querySelector(".hint-text");
        if (hint) hint.hidden = false;
      }
      if (actionName === "run-lesson-command") runLessonCommand(action);
      if (actionName === "check-exercise") checkExercise(action);
      if (actionName === "check-quiz") checkQuiz(action);
    }

    const shellTab = event.target.closest("[data-shell-tab]");
    if (shellTab) {
      document.querySelectorAll("[data-shell-tab]").forEach(tab => tab.classList.remove("active"));
      shellTab.classList.add("active");
      document.querySelectorAll("[data-shell-panel]").forEach(panel => {
        panel.classList.toggle("active", panel.dataset.shellPanel === shellTab.dataset.shellTab);
      });
    }

    const toolUrl = event.target.closest("[data-tool-url]");
    if (toolUrl) {
      window.open(toolUrl.dataset.toolUrl, "_blank", "noopener,noreferrer");
    }

    const toolCommand = event.target.closest("[data-tool-command]");
    if (toolCommand) {
      const command = toolCommand.dataset.toolCommand;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(command).catch(() => {});
      }
      showToast(language === "tl" ? "Na-kopya ang setup command." : "Setup command copied.");
    }

    const copyCommand = event.target.closest("[data-copy-command]");
    if (copyCommand) {
      const command = copyCommand.dataset.copyCommand;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(command).catch(() => {});
      }
      showToast(language === "tl" ? "Na-kopya ang command." : "Command copied.");
    }

    const copyMission = event.target.closest("[data-copy-mission]");
    if (copyMission) {
      const payload = copyMission.dataset.copyMission;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(payload).catch(() => {});
      showToast(language === "tl" ? "Na-kopya ang training payload." : "Training payload copied.");
    }

    const pasteCommand = event.target.closest("[data-paste-command]");
    if (pasteCommand) {
      const input = document.getElementById("labInput");
      if (input) {
        input.value = pasteCommand.dataset.pasteCommand;
        input.focus();
      }
    }

    const pasteRedHat = event.target.closest("[data-paste-redhat]");
    if (pasteRedHat) {
      const input = document.getElementById("labInput");
      if (input) {
        input.value = pasteRedHat.dataset.pasteRedhat;
        input.focus();
      }
    }

    const quizOption = event.target.closest(".quiz-option");
    if (quizOption) {
      quizOption.parentElement.querySelectorAll(".quiz-option").forEach(option => option.classList.remove("selected"));
      quizOption.classList.add("selected");
    }

    const selinuxChoice = event.target.closest("[data-selinux-answer]");
    if (selinuxChoice) {
      document.querySelectorAll("[data-selinux-answer]").forEach(choice => choice.classList.remove("correct", "wrong"));
      selinuxChoice.classList.add(selinuxChoice.dataset.selinuxAnswer);
      document.getElementById("selinuxOutput").textContent = selinuxChoice.dataset.selinuxAnswer === "correct"
        ? "Enforcing mode selected. SELinux policy now enforces access controls."
        : "Incorrect. Permissive mode logs policy violations but does not enforce all blocks.";
      if (selinuxChoice.dataset.selinuxAnswer === "correct") setCareerProgress("redhat-hardening", true);
    }

    const podmanChoice = event.target.closest("[data-podman-answer]");
    if (podmanChoice) {
      document.querySelectorAll("[data-podman-answer]").forEach(choice => choice.classList.remove("correct", "wrong"));
      podmanChoice.classList.add(podmanChoice.dataset.podmanAnswer);
      document.getElementById("podmanOutput").textContent = podmanChoice.dataset.podmanAnswer === "correct"
        ? "Correct. Rootless Podman limits container privileges to the user's namespace."
        : "Incorrect. Isolation and least privilege are the key security benefits.";
      if (podmanChoice.dataset.podmanAnswer === "correct") setCareerProgress("redhat-hardening", true);
    }

    const socChoice = event.target.closest("[data-soc-answer]");
    if (socChoice) {
      document.querySelectorAll("[data-soc-answer]").forEach(choice => choice.classList.remove("correct", "wrong"));
      socChoice.classList.add(socChoice.dataset.socAnswer);
      const feedback = socChoice.closest(".soc-log")?.querySelector(".feedback");
      if (!feedback) return;
      if (socChoice.dataset.socAnswer === "correct") {
        setCareerProgress("soc-response", true);
        const scenario = socChoice.closest(".soc-log")?.querySelector("h2")?.textContent || "";
        feedback.className = "feedback success";
        feedback.textContent = scenario.includes("SQL")
          ? "Tama. Gumamit ng prepared/parameterized queries at WAF rule upang i-block ang malicious SQL."
          : scenario.includes("Brute Force")
            ? "Tama. I-block ang malicious source IP gamit ang firewalld rich rule at i-preserve ang SSH logs."
            : "Tama. Enforce HTTPS/TLS at i-rotate ang exposed credentials.";
      } else {
        feedback.className = "feedback error";
        feedback.textContent = "Hindi ito ang tamang remediation. I-review ang log at piliin ang defensive fix.";
      }
    }
  });

  function applySshHardening() {
    const rootNo = document.getElementById("permitRootNo")?.checked;
    const passwordNo = document.getElementById("passwordAuthNo")?.checked;
    const output = document.getElementById("sshHardeningOutput");
    if (rootNo && passwordNo) {
      output.textContent = "PermitRootLogin no\nPasswordAuthentication no\nsshd configuration valid. Reload complete: sshd reloaded.";
      setCareerProgress("redhat-hardening", true);
    } else {
      output.textContent = "Hardening incomplete. Enable both secure settings before applying.";
    }
  }

  function applyMockDefenses() {
    const mfa = document.getElementById("mockMfa")?.checked;
    const rateLimit = document.getElementById("mockRateLimit")?.checked;
    const strongPassword = document.getElementById("mockStrongPassword")?.checked;
    const recovery = document.getElementById("mockRecovery")?.checked;
    const output = document.getElementById("mockDefenseOutput");
    const audit = document.getElementById("mockAuditLog");
    const enabled = [mfa, rateLimit, strongPassword, recovery].filter(Boolean).length;

    output.textContent = `${enabled}/4 defenses enabled\nMFA: ${mfa ? "enabled" : "missing"}\nRate limit: ${rateLimit ? "enabled" : "missing"}\nStrong password: ${strongPassword ? "enabled" : "missing"}\nRecovery: ${recovery ? "verified" : "missing"}`;
    if (audit) audit.textContent = `10:00 account defense review\nEnabled protections: ${enabled}/4\nMissing controls: ${4 - enabled}`;
    if (enabled === 4) setCareerProgress("mock-social-account", true);
  }

  function testMockLogin() {
    const username = document.getElementById("mockUsername")?.value.trim();
    const password = document.getElementById("mockPassword")?.value;
    const output = document.getElementById("mockLoginOutput");
    const audit = document.getElementById("mockAuditLog");
    const mfa = document.getElementById("mockMfa")?.checked;
    const rateLimit = document.getElementById("mockRateLimit")?.checked;
    const now = new Date().toLocaleTimeString();

    if (!username) {
      output.textContent = "Enter the demo username.";
      return;
    }
    if (password === "DemoPass123!") {
      output.textContent = mfa
        ? "Login accepted. MFA challenge required."
        : "Login accepted. WARNING: MFA is not enabled.";
    } else if (password) {
      output.textContent = rateLimit
        ? "Login denied. Rate limiting is active."
        : "Login denied. WARNING: repeated attempts are not rate-limited.";
    } else {
      output.textContent = "Enter a demo password.";
      return;
    }
    if (audit) audit.textContent = `${now} user=${username} login=attempted\nDefense state: MFA=${mfa ? "on" : "off"}, rateLimit=${rateLimit ? "on" : "off"}`;
  }

  function runLessonCommand(button) {
    const runner = button.closest(".lesson-runner");
    const input = runner.querySelector("input");
    const output = runner.querySelector(".runner-output");
    const command = input.value.trim().toLowerCase();
    const type = runner.dataset.runner;

    if (type === "linux") {
      const results = {
        whoami: "learner",
        pwd: "/home/learner",
        "ls -la": "drwxr-xr-x  .\ndrwxr-xr-x  ..\n-rw-r--r--  note.txt\n-rwxr-xr-x  scan_lab.sh",
        hostname: "cyberlab",
        "uname -a": "Linux cyberlab 6.8.0-101-generic #101-Ubuntu SMP x86_64 GNU/Linux",
        uptime: " 10:30:00 up 2 hours, 1 user, load average: 0.10, 0.08, 0.02",
        id: "uid=1000(learner) gid=1000(learner) groups=1000(learner),27(sudo)",
        date: "Mon Dec 29 10:30:00 UTC 2026",
        "cd /home/learner": "/home/learner",
        "mkdir practice": "practice/",
        "touch evidence.txt": "evidence.txt",
        "cp note.txt note-backup.txt": "note-backup.txt",
        "mv note.txt notes.txt": "notes.txt",
        "rm note.txt": "(no output)",
        "cat evidence.txt": "CyberPath evidence",
        "head -n 5 /var/log/secure": "Dec 29 09:05 sshd[420]: Failed password",
        "tail -n 5 /var/log/secure": "Dec 29 09:09 sshd[424]: Accepted password",
        "grep -i failed /var/log/secure": "3 Failed password entries found",
        "find /home -name '*.txt'": "/home/learner/note.txt",
        "chmod 600 secret.txt": "-rw------- secret.txt",
        "ls -l": "-rw-r--r-- 1 learner learner 128 Dec 29 evidence.txt",
        "ps aux": "USER PID COMMAND\nlearner 420 bash\nlearner 510 sshd",
        "systemctl status sshd": "sshd.service - Active: active (running)",
        "journalctl -n 20": "(20 recent systemd log entries)",
        "df -h": "/dev/sda1 20G 8G 12G 40%",
        "du -sh /home/learner": "48K /home/learner",
        "echo 'Hello CyberPath'": "Hello CyberPath",
        "python3 script.py": "high-severity events: 1",
        "bash script.sh": "Script completed successfully"
      };
      if (results[command]) {
        output.textContent = `$ ${command}\n${results[command]}\n\n${language === "tl" ? "Gumagana ang command at may nai-execute na output." : "The command executed and returned real lesson-style output."}`;
        completeLabTask(`lesson-${command.replace(/\s+/g, "-")}`);
      } else {
        output.textContent = `${language === "tl" ? "Hindi natukoy ang command." : "Command not recognized."}\n${language === "tl" ? "Subukan ang whoami, pwd, o ls -la." : "Try whoami, pwd, or ls -la."}`;
      }
      return;
    }

    if (type === "network") {
      const networkResults = {
        ipconfig: "$ ipconfig\nWindows IP Configuration\n\nIPv4 Address. . . . . . . . . . . : 192.168.1.10\nSubnet Mask . . . . . . . . . . : 255.255.255.0\nDefault Gateway . . . . . . . . : 192.168.1.1",
        "ipconfig /all": "$ ipconfig /all\nHost Name . . . . . . . : cyberlab\nIPv4 Address . . . . . : 192.168.1.10\nDNS Servers . . . . . : 192.168.1.1",
        ping: "$ ping 192.168.1.1\nReply from 192.168.1.1: bytes=32 time=12ms TTL=64\nPackets: Sent=4, Received=4, Lost=0",
        "ping 192.168.1.1": "$ ping 192.168.1.1\nReply from 192.168.1.1: bytes=32 time=12ms TTL=64\nPackets: Sent=4, Received=4, Lost=0",
        tracert: "$ tracert 192.168.1.1\n1 192.168.1.1 8 ms",
        "tracert 192.168.1.1": "$ tracert 192.168.1.1\n1 192.168.1.1 8 ms",
        "nslookup example.com": "$ nslookup example.com\nAddress: 93.184.216.34",
        "ip a": "$ ip a\neth0 inet 192.168.1.10/24",
        "ip route": "$ ip route\ndefault via 192.168.1.1 dev eth0",
        "arp -a": "$ arp -a\n192.168.1.1 at aa-bb-cc-dd-ee-ff",
        "netstat -ano": "$ netstat -ano\nTCP 0.0.0.0:3000 LISTENING",
        "netstat -an": "$ netstat -an\nTCP 127.0.0.1:8084 LISTENING\nTCP 0.0.0.0:443 LISTENING",
        "route print": "$ route print\nIPv4 Route Table: default route 0.0.0.0 via 192.168.1.1",
        "curl -i http://127.0.0.1:3000": "$ curl -i http://127.0.0.1:3000\nHTTP/1.1 200 OK",
        "ss -tulpn": "$ ss -tulpn\nLISTEN 127.0.0.1:3000"
      };
      if (networkResults[command]) {
        output.textContent = `${networkResults[command]}\n\n${language === "tl" ? "Gumagana ang command at may tunay na lesson-style output." : "The command executed and returned real lesson-style output."}`;
        completeLabTask(`lesson-${command.replace(/[^a-z0-Z]+/g, "-")}`);
      } else {
        output.textContent = `${language === "tl" ? "Hindi natukoy ang command." : "Command not recognized."}\n${language === "tl" ? "Subukan ang ipconfig, ping, tracert, nslookup, ip a, netstat -ano, o route print." : "Try ipconfig, ping, tracert, nslookup, ip a, netstat -ano, or route print."}`;
      }
    }
  }

  function runScriptingLab() {
    const input = document.getElementById("scriptInput")?.value || "";
    const output = document.getElementById("labOutput");
    const hasFilter = input.includes('severity') && input.includes('"high"');
    const hasJson = input.includes("json.dumps") || input.includes("print");
    if (!hasFilter || !hasJson) {
      output.textContent += `${language === "tl" ? "Hindi pa tama: kailangan ang high-severity filter at JSON/print output." : "Not yet: include a high-severity filter and JSON/print output."}\n`;
      return;
    }
    output.textContent += `[
  {
    "time": "09:05",
    "severity": "high"
  }
]

${language === "tl" ? "Tamang structured answer sa browser lab." : "Correct structured answer in the browser lab."}
`;
    completeLabTask("python-log-filter");
  }

  function exportIncidentReport() {
    const id = document.getElementById("reportId")?.value.trim();
    const severity = document.getElementById("reportSeverity")?.value;
    const target = document.getElementById("reportTarget")?.value.trim();
    const date = document.getElementById("reportDate")?.value;
    const finding = document.getElementById("reportFinding")?.value.trim();
    const evidence = document.getElementById("reportEvidence")?.value.trim();
    const remediation = document.getElementById("reportRemediation")?.value.trim();
    const feedback = document.getElementById("reportFeedback");

    if (!id || !target || !finding || !evidence || !remediation) {
      feedback.className = "feedback error";
      feedback.textContent = language === "tl" ? "Punan ang lahat ng finding, evidence, at remediation fields." : "Complete the finding, evidence, and remediation fields.";
      return;
    }

    const report = [
      "# CyberPath Incident Finding",
      `Incident ID: ${id}`,
      `Severity: ${severity}`,
      `Target: ${target}`,
      `Date/Time: ${date || "Not provided"}`,
      "",
      "## Finding",
      finding,
      "",
      "## Evidence",
      evidence,
      "",
      "## Remediation",
      remediation
    ].join("\n");

    document.getElementById("reportPreview").textContent = report;
    const blob = new Blob([report], { type: "text/markdown;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${id}-incident-report.md`;
    link.click();
    URL.revokeObjectURL(link.href);
    feedback.className = "feedback success";
    feedback.textContent = language === "tl" ? "Na-export ang incident report." : "Incident report exported.";
  }

  function checkExercise(button) {
    const exercise = button.closest(".exercise");
    const input = exercise.querySelector("input");
    const feedback = exercise.querySelector(".feedback");
    if (input.value.trim().toLowerCase() === exercise.dataset.exercise) {
      feedback.className = "feedback success";
      feedback.textContent = language === "tl" ? "Tama! Naisagawa mo nang maayos ang ehersisyo." : "Correct! You completed the exercise correctly.";
      progress.xp = Math.max(progress.xp, 75);
      saveProgress();
    } else {
      feedback.className = "feedback error";
      feedback.textContent = language === "tl" ? "Hindi pa. Basahin ulit ang halimbawa at subukan muli." : "Not yet. Review the example and try again.";
    }
  }

  function checkQuiz(button) {
    const quiz = button.closest(".exercise");
    const selected = quiz.querySelector(".quiz-option.selected");
    const feedback = quiz.querySelector(".feedback");
    if (!selected) {
      feedback.className = "feedback error";
      feedback.textContent = language === "tl" ? "Pumili muna ng sagot." : "Choose an answer first.";
      return;
    }

    const answer = Number(quiz.dataset.answer);
    const chosen = Number(selected.dataset.option);
    quiz.querySelectorAll(".quiz-option").forEach((option, index) => {
      if (index === answer) option.classList.add("correct");
      if (index === chosen && chosen !== answer) option.classList.add("wrong");
    });

    if (chosen === answer) {
      feedback.className = "feedback success";
      feedback.textContent = language === "tl" ? "Tama! Napili mo ang tamang sagot." : "Correct! You selected the right answer.";
      if (!progress.quizPassed) {
        progress.quizPassed = true;
        progress.xp += 100;
        saveProgress();
      }
    } else {
      feedback.className = "feedback error";
      feedback.textContent = language === "tl" ? "Hindi eksakto. Balikan ang lesson at subukan muli." : "Not quite. Review the lesson and try again.";
    }
  }

  document.addEventListener("input", event => {
    if (!event.target.matches("[data-command-search], [data-shell-search], [data-redhat-search]")) return;
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-command-row]").forEach(row => {
      row.hidden = query && !row.dataset.commandRow.includes(query);
    });
    document.querySelectorAll("[data-redhat-command]").forEach(row => {
      row.hidden = event.target.matches("[data-redhat-search]")
        ? query && !row.dataset.redhatCommand.includes(query)
        : false;
    });
  });

  document.addEventListener("change", event => {
    if (event.target.matches("[data-chmod]")) calculateChmod();
  });

  document.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".roadmap-module[data-action]")) {
      event.preventDefault();
      event.target.click();
      return;
    }
    if (event.target.id === "labInput" && event.key === "Enter") {
      executeLabCommand(event.target.value);
      event.target.value = "";
    }
  });

  document.getElementById("menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));
  document.getElementById("languageButton").addEventListener("click", () => {
    language = language === "en" ? "tl" : "en";
    core.setLanguage(language);
    setLanguageControls();
    if (activeRoute.view === "roadmap") roadmap();
    else if (activeRoute.view === "tools") toolsView();
    else if (activeRoute.view === "career") careerSimulator();
    else if (activeRoute.view === "lab") {
      if (activeRoute.lab === "linux") linuxLab();
      else if (activeRoute.lab === "scripting") scriptingLabView();
      else if (activeRoute.lab === "report") reportBuilderView();
      else if (activeRoute.lab === "network") networkLab();
      else homelabView();
    }
    else if (activeRoute.view === "lesson") {
      if (activeRoute.catalog === linuxLesson.id) linuxLessonView(activeRoute.section);
      else if (activeRoute.catalog === scriptingLesson.id) scriptingView(activeRoute.section);
      else if (activeRoute.catalog === securityOperationsLesson.id) securityOperationsView(activeRoute.section);
      else if (activeRoute.catalog === redBlueLesson.id) redBlueView(activeRoute.section);
      else if (activeRoute.catalog === securityFundamentalsLesson.id) securityFundamentalsView(activeRoute.section);
      else if (activeRoute.catalog === cybersecurityProgrammingLesson.id) cybersecurityProgrammingView(activeRoute.section);
      else networkLesson(activeRoute.section);
    }
    else dashboard();
  });

  const themeButton = document.getElementById("themeButton");
  themeButton.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    core.applyTheme(nextTheme);
    themeButton.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  });

  core.applyTheme(core.getTheme());
  setLanguageControls();
  renderProgress();
  dashboard();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
