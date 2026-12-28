window.networkingLesson = {
  id: "networking-basics",
  title: "Networking Fundamentals",
  description: "Learn how devices connect and communicate across a computer network.",
  translations: {
    tl: {
      title: "Mga Pangunahing Kaalaman sa Networking",
      description: "Matutunan kung paano nagkokonekta at nag-uusap ang mga device sa isang computer network."
    }
  },
  sections: [
    {
      id: "concept",
      label: "Network basics",
      title: "What is a computer network?",
      translations: {
        tl: { label: "Mga pangunahing konsepto", title: "Ano ang computer network?" }
      },
      content: [
        "A computer network is a group of connected devices that share data. Examples include a phone, laptop, printer, and Wi-Fi router in a home.",
        "Think of the internet as a large highway system. Data is like vehicles carrying information from a source to a destination.",
        "<div class=\"callout\"><strong>Simple rule:</strong> Every device needs an address, and the network must know how to route data to that address.</div>"
      ],
      translatedContent: [
        "Ang computer network ay grupo ng mga konektadong device na nagbabahaginan ng data. Halimbawa: phone, laptop, printer, at Wi-Fi router sa bahay.",
        "Isipin ang internet bilang isang malaking highway system. Ang data ay parang mga sasakyan na nagdadala ng impormasyon mula sa source patungo sa destination.",
        "<div class=\"callout\"><strong>Simpleng alituntunin:</strong> Ang bawat device ay may address, at kailangang malaman ng network kung paano ipadala ang data sa address na iyon.</div>"
      ]
    },
    {
      id: "ip",
      label: "IP addresses",
      title: "IP address: the device's digital address",
      translations: {
        tl: { label: "Mga IP address", title: "IP address: digital address ng device" }
      },
      content: [
        "An <strong>IP address</strong> is a numerical address used to identify a device and communicate with it on a network.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>IPv4 example</strong><span class=\"ip-chip\">192.168.1.10</span><p>Four numbers separated by dots.</p></div><div class=\"mini-card\"><strong>Analogy</strong><p>Like a house address: it tells the network where to deliver data.</p></div></div>"
      ],
      translatedContent: [
        "Ang <strong>IP address</strong> ay numerical address na ginagamit upang makilala ang device at makausap ito sa network.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Halimbawa ng IPv4</strong><span class=\"ip-chip\">192.168.1.10</span><p>Apat na numero na pinaghiwalay ng tuldok.</p></div><div class=\"mini-card\"><strong>Paghahambing</strong><p>Parang address ng bahay: nagsasabi ito sa network kung saan dapat ipadala ang data.</p></div></div>"
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "What separator is used between IPv4 numbers? Type: dots",
        answer: "dots",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Anong separator ang ginagamit sa pagitan ng IPv4 numbers? I-type: dots",
        answer: "dots",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "packets",
      label: "Packets",
      title: "Packets and data transfer",
      translations: {
        tl: { label: "Mga packet", title: "Packets at paglipat ng data" }
      },
      content: [
        "When a network sends a message, it divides the information into smaller pieces called <strong>packets</strong>.",
        "Each packet contains a portion of the data and a destination address, similar to an envelope with a recipient address."
      ],
      translatedContent: [
        "Kapag nagpapadala ang network ng mensahe, hinahati nito ang impormasyon sa maliliit na piraso na tinatawag na <strong>packets</strong>.",
        "Ang bawat packet ay may bahagi ng data at destination address, katulad ng envelope na may address ng tatanggap."
      ]
    },
    {
      id: "quiz",
      label: "Knowledge check",
      title: "Quick knowledge check",
      translations: {
        tl: { label: "Pagsusulit", title: "Mabilis na pagsusulit" }
      },
      quiz: {
        question: "What is the main purpose of an IP address?",
        options: [
          "To encrypt all passwords",
          "To identify a device on a network",
          "To remove malware",
          "To cool down a server"
        ],
        answer: 1
      },
      translatedQuiz: {
        question: "Ano ang pangunahing gamit ng IP address?",
        options: [
          "I-encrypt ang lahat ng password",
          "Kilalanin ang isang device sa network",
          "Tanggalin ang malware",
          "Palamig ang server"
        ],
        answer: 1
      }
    }
  ]
};
