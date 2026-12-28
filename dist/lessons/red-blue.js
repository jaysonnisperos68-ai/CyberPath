window.redBlueLesson = {
  id: "red-blue",
  title: "Red Team and Blue Team",
  description: "Understand ethical attack methods and defensive detection in a controlled homelab.",
  translations: {
    tl: {
      title: "Red Team at Blue Team",
      description: "Unawain ang ethical attack methods at defensive detection sa kontroladong homelab."
    }
  },
  sections: [
    {
      id: "rules",
      label: "Rules of engagement",
      title: "Authorization before testing",
      translations: { tl: { label: "Rules of engagement", title: "Authorization bago mag-testing" } },
      content: [
        "A safe Red Team test requires written authorization, approved scope, allowed systems, time window, stop conditions, and reporting procedures.",
        "<div class=\"callout\"><strong>Never test real systems, accounts, or networks without explicit permission.</strong> Use your own lab or legal CTF environments only.</div>"
      ],
      translatedContent: [
        "Ang safe Red Team test ay nangangailangan ng written authorization, approved scope, allowed systems, time window, stop conditions, at reporting procedures.",
        "<div class=\"callout\"><strong>Huwag i-test ang real systems, accounts, o networks nang walang explicit permission.</strong> Gumamit lamang ng sarili mong lab o legal CTF environment.</div>"
      ]
    },
    {
      id: "kill-chain",
      label: "Attack lifecycle",
      title: "Understand the attacker lifecycle",
      translations: { tl: { label: "Lifecycle ng atake", title: "Unawain ang attacker lifecycle" } },
      content: [
        "Common phases include reconnaissance, initial access, execution, persistence, privilege escalation, lateral movement, collection, and exfiltration.",
        "Defenders map these phases to logs and controls. The goal is to detect and interrupt the chain early."
      ],
      translatedContent: [
        "Kasama sa karaniwang phases ang reconnaissance, initial access, execution, persistence, privilege escalation, lateral movement, collection, at exfiltration.",
        "Inuugnay ng defenders ang phases sa logs at controls. Ang layunin ay ma-detect at ma-interrupt ang chain nang maaga."
      ]
    },
    {
      id: "recon",
      label: "Safe reconnaissance",
      title: "Inventory and discovery",
      translations: { tl: { label: "Ligtas na recon", title: "Inventory at discovery" } },
      content: [
        "In a homelab, begin with an asset inventory: device name, operating system, IP address, open service, owner, and purpose.",
        "Tools such as Nmap may help in an authorized lab. First test should be against local Docker or virtual machines you control."
      ],
      translatedContent: [
        "Sa homelab, magsimula sa asset inventory: device name, operating system, IP address, open service, owner, at purpose.",
        "Puwedeng gamitin ang Nmap sa awtorisadong lab. Ang unang test ay dapat sa local Docker o virtual machines na kontrolado mo."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "What should come before a security test? Type: authorization",
        answer: "authorization",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Ano ang dapat mauna bago ang security test? I-type: authorization",
        answer: "authorization",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "defense",
      label: "Blue Team defense",
      title: "Detect and defend",
      translations: { tl: { label: "Blue Team defense", title: "Mag-detect at mag-defense" } },
      content: [
        "Blue Team defenses include patching, least privilege, MFA, network segmentation, firewalls, endpoint protection, centralized logs, alerting, backups, and incident drills.",
        "<div class=\"callout\"><strong>Measure effectiveness:</strong> alert time, triage time, containment time, recovery time, root cause, and remediation status.</div>"
      ],
      translatedContent: [
        "Kasama sa Blue Team defense ang patching, least privilege, MFA, network segmentation, firewalls, endpoint protection, centralized logs, alerting, backups, at incident drills.",
        "<div class=\"callout\"><strong>Susukat ng bisa:</strong> alert time, triage time, containment time, recovery time, root cause, at remediation status.</div>"
      ],
      quiz: {
        question: "Which is the safest way to practice offensive security?",
        options: [
          "Scan public websites",
          "Use owned or explicitly authorized lab systems",
          "Guess passwords on unknown accounts",
          "Disable security logs"
        ],
        answer: 1
      },
      translatedQuiz: {
        question: "Ano ang pinakaligtas na paraan sa offensive security practice?",
        options: [
          "I-scan ang public websites",
          "Gumamit ng owned o awtorisadong lab systems",
          "Mag-hula ng passwords sa unknown accounts",
          "I-disable ang security logs"
        ],
        answer: 1
      }
    }
  ]
};
