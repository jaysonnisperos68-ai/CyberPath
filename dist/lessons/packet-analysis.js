window.packetAnalysisLesson = {
  id: "packet-analysis",
  title: "Wireshark and Packet Analysis",
  description: "Analyze a safe, synthetic packet capture and identify HTTP, DNS, TCP, and TLS traffic.",
  translations: {
    tl: {
      title: "Wireshark at Packet Analysis",
      description: "Mag-aral sa isang ligtas na synthetic packet capture at tukuyin ang HTTP, DNS, TCP, at TLS traffic."
    }
  },
  sections: [
    {
      id: "capture",
      label: "Capture basics",
      title: "What is packet capture?",
      translations: { tl: { label: "Capture basics", title: "Ano ang packet capture?" } },
      content: [
        "Packet capture records network data as packets. Analysts use it to inspect protocols, identify unusual behavior, and validate security alerts.",
        "<div class=\"callout\"><strong>Authorization rule:</strong> Capture traffic only on networks and hosts you own or are explicitly approved to analyze.</div>"
      ],
      translatedContent: [
        "Nire-record ng packet capture ang network data bilang packets. Ginagamit ito ng analysts upang suriin ang protocols, makakita ng abnormal behavior, at i-verify ang security alerts.",
        "<div class=\"callout\"><strong>Authorization rule:</strong> I-capture lamang ang traffic sa networks at hosts na sa iyo o may explicit approval kang suriin.</div>"
      ]
    },
    {
      id: "filters",
      label: "Wireshark filters",
      title: "Filter traffic by protocol",
      translations: { tl: { label: "Wireshark filters", title: "I-filter ang traffic ayon sa protocol" } },
      content: [
        "Wireshark display filters help focus a capture. Examples: <span class=\"ip-chip\">http</span>, <span class=\"ip-chip\">dns</span>, and <span class=\"ip-chip\">tcp</span>.",
        "Green packets may represent HTTP, blue packets DNS, dark packets TCP errors, and gray packets TLS."
      ],
      translatedContent: [
        "Tumutulong ang Wireshark display filters na i-focus ang capture. Halimbawa: <span class=\"ip-chip\">http</span>, <span class=\"ip-chip\">dns</span>, at <span class=\"ip-chip\">tcp</span>.",
        "Maaaring berde ang HTTP, bughaw ang DNS, itim ang TCP errors, at kulay-abo ang TLS."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "Which display filter shows HTTP packets? Type: http",
        answer: "http",
        placeholder: "Type http"
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Aling display filter ang nagpapakita ng HTTP packets? I-type: http",
        answer: "http",
        placeholder: "I-type ang http"
      }
    },
    {
      id: "http",
      label: "HTTP exposure",
      title: "Why HTTP credentials can be readable",
      translations: { tl: { label: "HTTP exposure", title: "Bakit mababasa ang HTTP credentials" } },
      content: [
        "Plain HTTP does not encrypt an application payload. An authorized packet analyst can inspect a POST body and may see usernames or passwords.",
        "<div class=\"callout\"><strong>Defense:</strong> Use HTTPS/TLS, avoid logging secrets, rotate exposed credentials, and review security headers.</div>"
      ],
      translatedContent: [
        "Hindi nag-e-encrypt ang plain HTTP application payload. Maaaring makita ng awtorisadong packet analyst ang username o password sa POST body.",
        "<div class=\"callout\"><strong>Defense:</strong> Gumamit ng HTTPS/TLS, iwasan ang secret logging, i-rotate ang exposed credentials, at i-review ang security headers.</div>"
      ]
    }
  ]
};
