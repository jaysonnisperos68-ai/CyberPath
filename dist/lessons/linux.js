window.linuxLesson = {
  id: "linux-foundations",
  title: "Linux Foundations",
  description: "Learn the Linux commands and permissions used in cybersecurity work.",
  translations: {
    tl: {
      title: "Mga Pangunahing Kaalaman sa Linux",
      description: "Matutunan ang mga Linux command at permission na ginagamit sa cybersecurity."
    }
  },
  sections: [
    {
      id: "terminal",
      label: "Terminal",
      title: "What is the Linux terminal?",
      translations: { tl: { label: "Terminal", title: "Ano ang Linux terminal?" } },
      content: [
        "The terminal is a text interface used to control Linux. Security professionals use it to inspect files, users, processes, and system logs.",
        "A command usually follows this pattern: <strong>command</strong> + <strong>option</strong> + <strong>target</strong>. Example: <span class=\"ip-chip\">ls -l /home</span>",
        "<div class=\"callout\"><strong>Safety rule:</strong> Read every command before pressing Enter. Never run commands that delete files or change a system unless you understand them.</div>"
      ],
      translatedContent: [
        "Ang terminal ay text interface para kontrolin ang Linux. Ginagamit ito ng security professionals sa pag-check ng files, users, processes, at system logs.",
        "Kadalasan may pattern ang command: <strong>command</strong> + <strong>option</strong> + <strong>target</strong>. Halimbawa: <span class=\"ip-chip\">ls -l /home</span>",
        "<div class=\"callout\"><strong>Safety rule:</strong> Basahing mabuti ang command bago pindutin ang Enter. Huwag gumamit ng delete o system-change commands kung hindi mo pa ito nauunawaan.</div>"
      ]
    },
    {
      id: "filesystem",
      label: "Files and folders",
      title: "Navigate the Linux filesystem",
      translations: { tl: { label: "Files at folders", title: "Mag-navigate sa Linux filesystem" } },
      content: [
        "Use <span class=\"ip-chip\">pwd</span> to show the current folder, <span class=\"ip-chip\">ls</span> to list files, and <span class=\"ip-chip\">cd</span> to change folders.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>List files</strong><span class=\"ip-chip\">ls -la</span></div><div class=\"mini-card\"><strong>Change folder</strong><span class=\"ip-chip\">cd /home</span></div></div>"
      ],
      translatedContent: [
        "Gamitin ang <span class=\"ip-chip\">pwd</span> para makita ang kasalukuyang folder, <span class=\"ip-chip\">ls</span> para ilista ang files, at <span class=\"ip-chip\">cd</span> para lumipat ng folder.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Ilista ang files</strong><span class=\"ip-chip\">ls -la</span></div><div class=\"mini-card\"><strong>Lipat ng folder</strong><span class=\"ip-chip\">cd /home</span></div></div>"
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "Which command lists files in the current folder? Type: ls",
        answer: "ls",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Aling command ang naglilista ng files sa kasalukuyang folder? I-type: ls",
        answer: "ls",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "permissions",
      label: "Permissions",
      title: "Users and file permissions",
      translations: { tl: { label: "Permissions", title: "Users at file permissions" } },
      content: [
        "Linux permissions control which users can read, write, or execute a file. The three groups are owner, group, and other users.",
        "The modes are <strong>r</strong> (read), <strong>w</strong> (write), and <strong>x</strong> (execute). Use <span class=\"ip-chip\">ls -l</span> to view them.",
        "<div class=\"callout\"><strong>Security principle:</strong> Give only the access that a user or process needs.</div>"
      ],
      translatedContent: [
        "Kinokontrol ng Linux permissions kung sino ang puwedeng mag-read, mag-write, o mag-execute ng file. May tatlong group: owner, group, at other users.",
        "Ang modes ay <strong>r</strong> (read), <strong>w</strong> (write), at <strong>x</strong> (execute). Gamitin ang <span class=\"ip-chip\">ls -l</span> upang makita ang mga ito.",
        "<div class=\"callout\"><strong>Security principle:</strong> Ibigay lamang ang access na kailangan ng user o process.</div>"
      ]
    },
    {
      id: "logs",
      label: "Processes and logs",
      title: "Inspect processes and system logs",
      translations: { tl: { label: "Processes at logs", title: "Tingnan ang processes at system logs" } },
      content: [
        "Use <span class=\"ip-chip\">ps aux</span> to inspect processes and <span class=\"ip-chip\">whoami</span> to confirm the current user.",
        "Logs record system and application activity. A basic example is <span class=\"ip-chip\">tail /var/log/auth.log</span> on Debian-based systems.",
        "<div class=\"callout\">Practice logs in a home lab or provided system only. Do not inspect systems without permission.</div>"
      ],
      translatedContent: [
        "Gamitin ang <span class=\"ip-chip\">ps aux</span> para tingnan ang processes at <span class=\"ip-chip\">whoami</span> para malaman ang kasalukuyang user.",
        "Ang logs ay nagrerecord ng system at application activity. Halimbawa: <span class=\"ip-chip\">tail /var/log/auth.log</span> sa Debian-based systems.",
        "<div class=\"callout\">Mag-practice lamang sa home lab o awtorisadong system. Huwag tingnan ang systems nang walang pahintulot.</div>"
      ],
      quiz: {
        question: "What should you follow when assigning Linux permissions?",
        options: [
          "Give every user full access",
          "Use the least-privilege principle",
          "Disable all logging",
          "Delete all system logs"
        ],
        answer: 1
      },
      translatedQuiz: {
        question: "Ano ang dapat sundin sa pag-set ng Linux permissions?",
        options: [
          "Bigyan lahat ng user ng full access",
          "Gamitin ang least-privilege principle",
          "I-disable lahat ng logging",
          "Tanggalin lahat ng system logs"
        ],
        answer: 1
      }
    }
  ]
};
