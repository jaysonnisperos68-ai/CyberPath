window.scriptingLesson = {
  id: "scripting-automation",
  title: "Scripting and Automation",
  description: "Use Bash and Python to inspect systems, process logs, and automate repeatable security tasks.",
  translations: {
    tl: {
      title: "Scripting at Automation",
      description: "Gamitin ang Bash at Python sa pag-inspect ng systems, pagproseso ng logs, at pag-automate ng paulit-ulit na security tasks."
    }
  },
  sections: [
    {
      id: "why-scripting",
      label: "Why scripting?",
      title: "Why security professionals automate",
      translations: { tl: { label: "Bakit scripting?", title: "Bakit nag-a-automate ang security professionals" } },
      content: [
        "Automation reduces repetitive work and helps analysts process more evidence consistently. Scripts can collect logs, parse alerts, check health, and generate reports.",
        "<div class=\"callout\"><strong>Rule:</strong> Make scripts predictable, logged, and reversible. Never automate destructive actions until you test and approve them.</div>"
      ],
      translatedContent: [
        "Binabawasan ng automation ang paulit-ulit na trabaho at tumutulong sa analysts na mas consistent ang proseso ng evidence. Puwedeng mangolekta ng logs, mag-parse ng alerts, mag-check ng health, at gumawa ng reports.",
        "<div class=\"callout\"><strong>Rule:</strong> Gawing predictable, logged, at reversible ang scripts. Huwag i-automate ang destructive actions nang walang test at approval.</div>"
      ]
    },
    {
      id: "bash",
      label: "Bash",
      title: "Bash for repeatable evidence collection",
      translations: { tl: { label: "Bash", title: "Bash para sa repeatable evidence collection" } },
      content: [
        "A Bash script runs Linux commands in a fixed sequence. Example:",
        "<div class=\"code-example\"><code>#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p evidence\nhostname &gt; evidence/host.txt\ndate -u &gt; evidence/collected.txt</code></div>",
        "Use <strong>set -euo pipefail</strong> so expected failures stop the script rather than silently continuing."
      ],
      translatedContent: [
        "Pinapatakbo ng Bash script ang Linux commands sa fixed sequence. Halimbawa:",
        "<div class=\"code-example\"><code>#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p evidence\nhostname &gt; evidence/host.txt\ndate -u &gt; evidence/collected.txt</code></div>",
        "Gamitin ang <strong>set -euo pipefail</strong> para huminto ang script sa expected failures at hindi magpatuloy nang hindi napapansin."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "Which Bash option prevents silent continuation after pipeline failure? Type: pipefail",
        answer: "pipefail",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Aling Bash option ang pumipigil sa silent continuation pagkatapos ng pipeline failure? I-type: pipefail",
        answer: "pipefail",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "python",
      label: "Python",
      title: "Python for log parsing",
      translations: { tl: { label: "Python", title: "Python para sa log parsing" } },
      content: [
        "Python is useful for parsing JSON, CSV, text logs, and API responses. Start with one input file and one predictable output.",
        "<div class=\"code-example\"><code>import json\n\nwith open(\"events.json\", encoding=\"utf-8\") as file:\n    events = json.load(file)\n\nalerts = [event for event in events if event.get(\"severity\") == \"high\"]\nprint(json.dumps(alerts, indent=2))</code></div>"
      ],
      translatedContent: [
        "Useful ang Python sa pag-parse ng JSON, CSV, text logs, at API responses. Magsimula sa isang input file at isang predictable output.",
        "<div class=\"code-example\"><code>import json\n\nwith open(\"events.json\", encoding=\"utf-8\") as file:\n    events = json.load(file)\n\nalerts = [event for event in events if event.get(\"severity\") == \"high\"]\nprint(json.dumps(alerts, indent=2))</code></div>"
      ]
    },
    {
      id: "validation",
      label: "Validation",
      title: "Validate before automation",
      translations: { tl: { label: "Validation", title: "Mag-validate bago mag-automate" } },
      content: [
        "Test scripts in a controlled environment. Verify expected input, output, exit codes, permissions, and edge cases.",
        "<div class=\"callout\"><strong>Professional workflow:</strong> develop, dry-run, document, review, execute, verify, and preserve evidence.</div>"
      ],
      translatedContent: [
        "I-test ang scripts sa kontroladong environment. I-verify ang expected input, output, exit codes, permissions, at edge cases.",
        "<div class=\"callout\"><strong>Professional workflow:</strong> develop, dry-run, document, review, execute, verify, at i-preserve ang evidence.</div>"
      ],
      quiz: {
        question: "What should you do before running a security automation on a real authorized system?",
        options: [
          "Test in a controlled environment and document rollback",
          "Run it first on the busiest server",
          "Remove all logs",
          "Use unknown third-party credentials"
        ],
        answer: 0
      },
      translatedQuiz: {
        question: "Ano ang dapat gawin bago patakbuhin ang security automation sa real authorized system?",
        options: [
          "I-test sa kontroladong environment at i-document ang rollback",
          "Patakbuhin muna sa pinakabusy na server",
          "Tanggalin lahat ng logs",
          "Gumamit ng unknown third-party credentials"
        ],
        answer: 0
      }
    }
  ]
};
