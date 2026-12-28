window.securityOperationsLesson = {
  id: "security-operations",
  title: "Security Operations",
  description: "Learn how defenders detect, contain, investigate, recover, and report security incidents.",
  translations: {
    tl: {
      title: "Security Operations",
      description: "Matutunan kung paano mag-detect, mag-contain, mag-investigate, mag-recover, at mag-report ng security incidents."
    }
  },
  sections: [
    {
      id: "cia",
      label: "CIA triad",
      title: "Confidentiality, Integrity, and Availability",
      translations: { tl: { label: "CIA triad", title: "Confidentiality, Integrity, at Availability" } },
      content: [
        "The CIA triad is the foundation of cybersecurity. <strong>Confidentiality</strong> protects information, <strong>Integrity</strong> protects accuracy, and <strong>Availability</strong> keeps systems usable.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Confidentiality</strong><p>Passwords and private records stay limited to authorized people.</p></div><div class=\"mini-card\"><strong>Integrity</strong><p>Logs and files are not changed without approval.</p></div><div class=\"mini-card\"><strong>Availability</strong><p>Systems remain usable during attacks and failures.</p></div></div>"
      ],
      translatedContent: [
        "Ang CIA triad ay pundasyon ng cybersecurity. Pinoprotektahan ng <strong>Confidentiality</strong> ang information, ng <strong>Integrity</strong> ang accuracy, at ng <strong>Availability</strong> ang kakayahang gamitin ang system.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Confidentiality</strong><p>Ang passwords at private records ay para lamang sa awtorisadong tao.</p></div><div class=\"mini-card\"><strong>Integrity</strong><p>Hindi nababago ang logs at files nang walang approval.</p></div><div class=\"mini-card\"><strong>Availability</strong><p>Gumagana ang systems kahit may atake o failure.</p></div></div>"
      ]
    },
    {
      id: "signals",
      label: "Detection signals",
      title: "How defenders detect attacks",
      translations: { tl: { label: "Mga signal", title: "Paano nag-detect ng atake ang defenders" } },
      content: [
        "Defenders correlate logs, alerts, network traffic, endpoint activity, and identity events. A failed login is weak evidence alone; repeated failures plus a new location may indicate a risk.",
        "<div class=\"callout\"><strong>Good detection:</strong> It describes who, what, when, where, and whether the activity is malicious or expected.</div>"
      ],
      translatedContent: [
        "Kinokonekta ng defenders ang logs, alerts, network traffic, endpoint activity, at identity events. Mababang signal lang ang iisang failed login; maraming failures kasama ng bagong location ay maaaring risk.",
        "<div class=\"callout\"><strong>Good detection:</strong> Dapat masabi nito kung sino, ano, kailan, saan, at kung malicious ba o normal ang activity.</div>"
      ],
      quiz: {
        question: "Why should defenders correlate multiple security signals?",
        options: [
          "To replace backups",
          "To identify patterns and reduce false conclusions",
          "To stop all network traffic permanently",
          "To hide all security logs"
        ],
        answer: 1
      },
      translatedQuiz: {
        question: "Bakit dapat i-correlaate ng defenders ang maraming security signals?",
        options: [
          "Para palitan ang backups",
          "Para makita ang patterns at bawasan ang maling conclusions",
          "Para tuluyang i-off ang lahat ng network traffic",
          "Para itago ang lahat ng security logs"
        ],
        answer: 1
      }
    },
    {
      id: "response",
      label: "Incident response",
      title: "Incident response lifecycle",
      translations: { tl: { label: "Incident response", title: "Incident response lifecycle" } },
      content: [
        "The lifecycle is <strong>prepare, identify, contain, eradicate, recover, and learn</strong>. The first goal is to limit damage, preserve evidence, and restore trusted systems.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Contain</strong><p>Disconnect the affected host while preserving logs.</p></div><div class=\"mini-card\"><strong>Recover</strong><p>Restore known-good data and monitor for recurrence.</p></div></div>"
      ],
      translatedContent: [
        "Ang lifecycle ay <strong>prepare, identify, contain, eradicate, recover, at learn</strong>. Ang unang layunin ay bawasan ang damage, i-preserve ang evidence, at i-restore ang trusted systems.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Contain</strong><p>I-disconnect ang apektadong host pero i-preserve ang logs.</p></div><div class=\"mini-card\"><strong>Recover</strong><p>I-restore ang known-good data at bantayan ang recurrence.</p></div></div>"
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "What should be preserved during containment? Type: evidence",
        answer: "evidence",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Ano ang dapat i-preserve habang nag-co-contain? I-type: evidence",
        answer: "evidence",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "recovery",
      label: "Recovery",
      title: "Backups and trusted recovery",
      translations: { tl: { label: "Recovery", title: "Backups at trusted recovery" } },
      content: [
        "Recovery is not simply copying files back. Use tested backups, verify configuration, rotate credentials, patch the cause, monitor the environment, and document every step.",
        "<div class=\"callout\"><strong>3-2-1 backup rule:</strong> Three copies, two media types, one off-site or offline copy.</div>"
      ],
      translatedContent: [
        "Ang recovery ay hindi basta pag-copy ng files pabalik. Gumamit ng tested backups, i-verify ang configuration, i-rotate ang credentials, i-patch ang cause, i-monitor ang environment, at i-document ang bawat step.",
        "<div class=\"callout\"><strong>3-2-1 backup rule:</strong> Tatlong copies, dalawang media types, at isang off-site o offline copy.</div>"
      ]
    }
  ]
};
