(function () {
  "use strict";

  const STORAGE_KEY = "cyberpath-progress-v1";
  const LANGUAGE_KEY = "cyberpath-language";
  const THEME_KEY = "cyberpath-theme";

  const defaultProgress = {
    xp: 0,
    completedSections: [],
    exercises: {},
    quizPassed: false,
    labTasks: []
  };

  const translations = {
    en: {
      welcome: "Welcome back, Jayson",
      continueJourney: "Continue your cybersecurity journey.",
      viewRoadmap: "View roadmap",
      continueLearning: "Continue learning",
      startLesson: "Start lesson",
      reviewLesson: "Review lesson",
      learningRoadmap: "Learning roadmap",
      myProgress: "My progress",
      lessonSections: "Lesson sections",
      quizPassed: "Quiz passed",
      labTasks: "Lab tasks",
      lessonContent: "Lesson content",
      previous: "Previous",
      continue: "Continue",
      tryNetworkLab: "Try the network lab",
      tryLinuxLab: "Try the Linux lab",
      tools: "Cybersecurity Tools",
      toolsDescription: "Use only in your own labs, approved coursework, or authorized systems."
    },
    tl: {
      welcome: "Maligayang pagbabalik, Jayson",
      continueJourney: "Ipagpatuloy ang iyong cybersecurity journey.",
      viewRoadmap: "Tingnan ang roadmap",
      continueLearning: "Ipagpatuloy ang pag-aaral",
      startLesson: "Simulan ang lesson",
      reviewLesson: "Balikan ang lesson",
      learningRoadmap: "Learning roadmap",
      myProgress: "Aking progreso",
      lessonSections: "Mga lesson section",
      quizPassed: "Nakapasa sa quiz",
      labTasks: "Mga lab task",
      lessonContent: "Nilalaman",
      previous: "Bumalik",
      continue: "Magpatuloy",
      tryNetworkLab: "Subukan ang network lab",
      tryLinuxLab: "Subukan ang Linux lab",
      tools: "Mga Cybersecurity Tool",
      toolsDescription: "Gamitin lamang sa sarili mong lab, approved coursework, o awtorisadong systems."
    }
  };

  function loadProgress() {
    try {
      return { ...defaultProgress, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch {
      return { ...defaultProgress };
    }
  }

  function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function getLanguage() {
    return localStorage.getItem(LANGUAGE_KEY) === "tl" ? "tl" : "en";
  }

  function setLanguage(language) {
    localStorage.setItem(LANGUAGE_KEY, language === "tl" ? "tl" : "en");
  }

  function text(key) {
    const language = getLanguage();
    return translations[language][key] || translations.en[key] || key;
  }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = resolved;
    document.body.classList.toggle("dark-mode", resolved === "dark");
    localStorage.setItem(THEME_KEY, resolved);
  }

  window.CyberPathCore = {
    STORAGE_KEY,
    defaultProgress,
    loadProgress,
    saveProgress,
    getLanguage,
    setLanguage,
    text,
    getTheme,
    applyTheme
  };
})();
