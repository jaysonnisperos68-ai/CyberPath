window.networkingLesson = {
  id: "networking-basics",
  title: "Networking Fundamentals",
  description: "Learn how devices connect, communicate, route, and secure data across computer networks.",
  translations: {
    tl: {
      title: "Mga Pangunahing Kaalaman sa Networking",
      description: "Matutunan kung paano nagkokonekta, nag-uusap, nag-route, at nag-secure ng data ang mga device sa network."
    }
  },
  sections: [
    {
      id: "concept",
      label: "Network basics",
      title: "What is a computer network?",
      translations: { tl: { label: "Mga pangunahing konsepto", title: "Ano ang computer network?" } },
      content: [
        "A computer network is a group of connected devices that share data and resources.",
        "Examples include phones, laptops, servers, printers, switches, routers, and Wi-Fi access points.",
        "<div class=\"callout\"><strong>Core idea:</strong> A network needs devices, addresses, protocols, and a way to deliver data.</div>"
      ],
      translatedContent: [
        "Ang computer network ay grupo ng mga konektadong device na nagbabahagi ng data at resources.",
        "Kasama rito ang phone, laptop, server, printer, switch, router, at Wi-Fi access point.",
        "<div class=\"callout\"><strong>Core idea:</strong> Kailangan ng network ng devices, addresses, protocols, at paraan para ipadala ang data.</div>"
      ]
    },
    {
      id: "topologies",
      label: "Network types",
      title: "LAN, WAN, WLAN, and the internet",
      translations: { tl: { label: "Mga uri ng network", title: "LAN, WAN, WLAN, at internet" } },
      content: [
        "<strong>LAN</strong> connects nearby devices, such as a school or office network.",
        "<strong>WAN</strong> connects networks across locations. <strong>WLAN</strong> uses Wi-Fi instead of wired cables.",
        "The internet is a global system of interconnected networks."
      ],
      translatedContent: [
        "<strong>LAN</strong> ang kumokonekta sa malapit na devices, gaya ng school o office network.",
        "<strong>WAN</strong> ang kumokonekta sa networks sa iba't ibang lugar. <strong>WLAN</strong> ay gumagamit ng Wi-Fi.",
        "Ang internet ay global system ng magkakakonektang networks."
      ]
    },
    {
      id: "devices",
      label: "Network devices",
      title: "Routers, switches, hubs, and access points",
      translations: { tl: { label: "Mga network device", title: "Router, switch, hub, at access point" } },
      content: [
        "A <strong>switch</strong> forwards frames inside a LAN. A <strong>router</strong> moves packets between networks.",
        "An <strong>access point</strong> provides Wi-Fi. A <strong>hub</strong> broadcasts traffic and is mostly obsolete.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Home network</strong><p>Router ↔ Switch/AP ↔ devices</p></div><div class=\"mini-card\"><strong>Security</strong><p>Misconfigured devices can expose users and data.</p></div></div>"
      ],
      translatedContent: [
        "Ang <strong>switch</strong> ay nagpapadala ng frames sa loob ng LAN. Ang <strong>router</strong> ay nag-route ng packets sa pagitan ng networks.",
        "Ang <strong>access point</strong> ay nagbibigay ng Wi-Fi. Hindi na gaanong ginagamit ang <strong>hub</strong> dahil ginagawa nitong broadcast ang traffic.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Home network</strong><p>Router ↔ Switch/AP ↔ devices</p></div><div class=\"mini-card\"><strong>Security</strong><p>Maaaring ma-expose ang users at data kapag maling configure ang devices.</p></div></div>"
      ]
    },
    {
      id: "osi",
      label: "OSI and TCP/IP",
      title: "How network layers organize communication",
      translations: { tl: { label: "OSI at TCP/IP", title: "Paano inaayos ng network layers ang communication" } },
      content: [
        "The OSI model has seven layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
        "Security analysts often simplify this to the TCP/IP model: Link, Internet, Transport, and Application.",
        "<div class=\"callout\"><strong>Example:</strong> HTTPS is application traffic, TCP handles transport, IP handles addressing/routing, and Ethernet/Wi-Fi handles the link.</div>"
      ],
      translatedContent: [
        "Ang OSI model ay may pitong layers: Physical, Data Link, Network, Transport, Session, Presentation, at Application.",
        "Kadalasang ginagamit ng analysts ang TCP/IP model: Link, Internet, Transport, at Application.",
        "<div class=\"callout\"><strong>Halimbawa:</strong> HTTPS ay application traffic, TCP ang transport, IP ang addressing/routing, at Ethernet/Wi-Fi ang link.</div>"
      ]
    },
    {
      id: "ip",
      label: "IP addresses",
      title: "IPv4, IPv6, and device addressing",
      translations: { tl: { label: "IP addresses", title: "IPv4, IPv6, at device addressing" } },
      content: [
        "An <strong>IP address</strong> identifies a device interface on a network. IPv4 is written as four numbers, while IPv6 uses hexadecimal groups.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>IPv4</strong><span class=\"ip-chip\">192.168.1.10</span></div><div class=\"mini-card\"><strong>IPv6</strong><span class=\"ip-chip\">2001:db8::10</span></div></div>",
        "Private IPv4 ranges include 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16."
      ],
      translatedContent: [
        "Ang <strong>IP address</strong> ay kumikilala sa interface ng device sa network. Gamit ang apat na numero ang IPv4, at hexadecimal groups ang IPv6.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>IPv4</strong><span class=\"ip-chip\">192.168.1.10</span></div><div class=\"mini-card\"><strong>IPv6</strong><span class=\"ip-chip\">2001:db8::10</span></div></div>",
        "Kasama sa private IPv4 ranges ang 10.0.0.0/8, 172.16.0.0/12, at 192.168.0.0/16."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "What symbol separates IPv4 numbers? Type: dot",
        answer: "dot",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Anong simbolo ang naghihiwalay sa IPv4 numbers? I-type: dot",
        answer: "dot",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "subnet",
      label: "Subnetting",
      title: "Subnets, subnet mask, and CIDR",
      translations: { tl: { label: "Subnetting", title: "Subnets, subnet mask, at CIDR" } },
      content: [
        "A subnet divides a network into smaller areas. It improves organization, routing, and security.",
        "CIDR notation such as <span class=\"ip-chip\">/24</span> means 24 bits identify the network and 8 bits identify hosts.",
        "Example: <span class=\"ip-chip\">192.168.1.0/24</span> commonly gives addresses from 192.168.1.1 to 192.168.1.254."
      ],
      translatedContent: [
        "Hinahati ng subnet ang network sa maliliit na area para sa organization, routing, at security.",
        "Ang CIDR notation gaya ng <span class=\"ip-chip\">/24</span> ay nangangahulugang 24 bits ang network at 8 bits ang hosts.",
        "Halimbawa: <span class=\"ip-chip\">192.168.1.0/24</span> ay kadalasang may hosts mula 192.168.1.1 hanggang 192.168.1.254."
      ]
    },
    {
      id: "gateway",
      label: "Gateway and routing",
      title: "How packets leave a local network",
      translations: { tl: { label: "Gateway at routing", title: "Paano lumalabas ang packet sa local network" } },
      content: [
        "The default gateway is the router interface used when a destination is outside the local subnet.",
        "Routers use routing tables to choose the next hop toward a destination.",
        "<div class=\"callout\"><strong>Analogy:</strong> The router is like a receptionist directing a package to the correct building.</div>"
      ],
      translatedContent: [
        "Ang default gateway ay router interface na ginagamit kapag nasa labas ng local subnet ang destination.",
        "Gumagamit ang routers ng routing tables para pumili ng next hop patungo sa destination.",
        "<div class=\"callout\"><strong>Paghahambing:</strong> Ang router ay parang receptionist na nagdidirekta ng package sa tamang building.</div>"
      ]
    },
    {
      id: "services",
      label: "DNS, DHCP, NAT",
      title: "Core network services",
      translations: { tl: { label: "DNS, DHCP, NAT", title: "Mga pangunahing network service" } },
      content: [
        "<strong>DNS</strong> maps names such as example.com to IP addresses.",
        "<strong>DHCP</strong> automatically assigns IP, subnet mask, gateway, and DNS settings.",
        "<strong>NAT</strong> translates private addresses to public-facing addresses."
      ],
      translatedContent: [
        "<strong>DNS</strong> ang nagmamapa ng names gaya ng example.com sa IP addresses.",
        "<strong>DHCP</strong> ang automatic na nagbibigay ng IP, subnet mask, gateway, at DNS settings.",
        "<strong>NAT</strong> ang nagta-translate ng private addresses sa public-facing addresses."
      ]
    },
    {
      id: "mac",
      label: "MAC and ARP",
      title: "Physical addresses and ARP",
      translations: { tl: { label: "MAC at ARP", title: "Physical address at ARP" } },
      content: [
        "A MAC address identifies a network interface in a local link.",
        "ARP maps an IPv4 address to a MAC address inside a LAN.",
        "Use <span class=\"ip-chip\">arp -a</span> to inspect the local ARP cache."
      ],
      translatedContent: [
        "Ang MAC address ay kumikilala sa network interface sa local link.",
        "Ini-mapa ng ARP ang IPv4 address sa MAC address sa loob ng LAN.",
        "Gamitin ang <span class=\"ip-chip\">arp -a</span> para tingnan ang local ARP cache."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "Which command shows the ARP cache on Windows? Type: arp -a",
        answer: "arp -a",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Aling command ang nagpapakita ng ARP cache sa Windows? I-type: arp -a",
        answer: "arp -a",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "ports",
      label: "Ports and protocols",
      title: "Ports, TCP, UDP, and common services",
      translations: { tl: { label: "Ports at protocols", title: "Ports, TCP, UDP, at common services" } },
      content: [
        "A port identifies an application or service. Common examples include 22 SSH, 53 DNS, 80 HTTP, and 443 HTTPS.",
        "<strong>TCP</strong> is connection-oriented and reliable. <strong>UDP</strong> is faster but does not guarantee delivery.",
        "<div class=\"callout\"><strong>Security:</strong> Do not expose unnecessary ports to the internet.</div>"
      ],
      translatedContent: [
        "Ang port ay kumikilala sa application o service. Kabilang sa examples ang 22 SSH, 53 DNS, 80 HTTP, at 443 HTTPS.",
        "<strong>TCP</strong> ay connection-oriented at reliable. <strong>UDP</strong> ay mas mabilis pero walang delivery guarantee.",
        "<div class=\"callout\"><strong>Security:</strong> Huwag i-expose ang hindi kailangang ports sa internet.</div>"
      ],
      quiz: {
        question: "Which protocol commonly uses port 443?",
        options: ["HTTP", "HTTPS", "DNS", "SSH"],
        answer: 1
      },
      translatedQuiz: {
        question: "Aling protocol ang karaniwang gumagamit ng port 443?",
        options: ["HTTP", "HTTPS", "DNS", "SSH"],
        answer: 1
      }
    },
    {
      id: "packets",
      label: "Packets",
      title: "Packet, frame, and encapsulation",
      translations: { tl: { label: "Packets", title: "Packet, frame, at encapsulation" } },
      content: [
        "Application data is divided into segments or packets and wrapped with headers at each network layer.",
        "A frame is the link-layer envelope; a packet is the network-layer envelope; a segment is a transport-layer data unit.",
        "Wireshark can help inspect these layers during authorized packet analysis."
      ],
      translatedContent: [
        "Hinahati ang application data sa segments o packets at nilalagyan ng headers sa bawat network layer.",
        "Ang frame ay link-layer envelope; packet ay network-layer envelope; segment ay transport-layer data unit.",
        "Puwedeng gamitin ang Wireshark sa pag-inspect ng mga layers sa awtorisadong packet analysis."
      ]
    },
    {
      id: "troubleshooting",
      label: "Troubleshooting",
      title: "Basic network troubleshooting",
      translations: { tl: { label: "Troubleshooting", title: "Basic network troubleshooting" } },
      content: [
        "A beginner workflow: check the interface, IP address, gateway, DNS, and remote service.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Windows</strong><code>ipconfig /all</code><br><code>ping 192.168.1.1</code><br><code>nslookup example.com</code></div><div class=\"mini-card\"><strong>Linux</strong><code>ip a</code><br><code>ping 192.168.1.1</code><br><code>dig example.com</code></div></div>",
        "Interpret both success and failure. A DNS failure with working ping may indicate a name-resolution problem."
      ],
      translatedContent: [
        "Beginner workflow: tingnan ang interface, IP address, gateway, DNS, at remote service.",
        "<div class=\"example-box\"><div class=\"mini-card\"><strong>Windows</strong><code>ipconfig /all</code><br><code>ping 192.168.1.1</code><br><code>nslookup example.com</code></div><div class=\"mini-card\"><strong>Linux</strong><code>ip a</code><br><code>ping 192.168.1.1</code><br><code>dig example.com</code></div></div>",
        "I-interpret ang success at failure. Kung gumagana ang ping pero hindi ang DNS, maaaring name-resolution problem."
      ],
      exercise: {
        title: "Mini exercise",
        prompt: "Which command checks an IPv4 route/reachability by sending ICMP echo requests? Type: ping",
        answer: "ping",
        placeholder: "Your answer..."
      },
      translatedExercise: {
        title: "Maliit na ehersisyo",
        prompt: "Aling command ang nagsusubok ng reachability gamit ang ICMP echo requests? I-type: ping",
        answer: "ping",
        placeholder: "Iyong sagot..."
      }
    },
    {
      id: "security",
      label: "Network security",
      title: "Segmentation, firewalls, VPN, and TLS",
      translations: { tl: { label: "Network security", title: "Segmentation, firewalls, VPN, at TLS" } },
      content: [
        "Network security reduces exposure through segmentation, firewall rules, least privilege, VPN, monitoring, and encryption.",
        "<strong>TLS</strong> encrypts application traffic. <strong>HTTPS</strong> uses TLS with HTTP.",
        "A Red Team/Blue Team career requires testing only authorized networks and documenting the evidence."
      ],
      translatedContent: [
        "Binabawasan ng network security ang exposure gamit ang segmentation, firewall rules, least privilege, VPN, monitoring, at encryption.",
        "<strong>TLS</strong> ang nag-e-encrypt ng application traffic. <strong>HTTPS</strong> ay HTTP na may TLS.",
        "Sa Red Team/Blue Team career, i-test lamang ang awtorisadong networks at i-document ang evidence."
      ],
      quiz: {
        question: "What is the safest first step for network security practice?",
        options: ["Scan every public host", "Use only owned or authorized lab systems", "Disable all firewalls", "Share passwords"],
        answer: 1
      },
      translatedQuiz: {
        question: "Ano ang pinakaligtas na unang step sa network security practice?",
        options: ["I-scan ang lahat ng public hosts", "Gumamit lamang ng owned o awtorisadong lab systems", "I-disable lahat ng firewall", "I-share ang passwords"],
        answer: 1
      }
    }
  ],
  guides: {
    concept: {
      tl: ["Alamin kung bakit kailangan ng network.", "Kilalanin ang devices at shared resources.", "Tukuyin kung paano nagbabahagi ng data ang devices."],
      en: ["Identify why devices need a network.", "Name the connected devices and shared resources.", "Explain how data moves between devices."],
      example: "Laptop → Wi-Fi router → internet → web server",
      expected: "A network connects devices, provides addressing, uses protocols, and delivers data."
    },
    topologies: {
      tl: ["Piliin kung gaano kalaki ang area.", "Tukuyin kung LAN, WAN, WLAN, o internet.", "Iugnay ang type sa saklaw at access needs."],
      en: ["Identify the geographic coverage.", "Classify it as LAN, WAN, WLAN, or internet.", "Match the network type to its use case."],
      example: "Computer lab = LAN | mobile Wi-Fi = WLAN | branch offices = WAN",
      expected: "LAN is local, WAN links distant networks, WLAN uses Wi-Fi, and internet interconnects networks."
    },
    devices: {
      tl: ["Suriin kung local forwarding ba o cross-network routing.", "Piliin ang switch, router, hub, o access point.", "I-check ang configuration at unnecessary exposure."],
      en: ["Determine whether traffic stays local or crosses networks.", "Choose the correct network device.", "Check configuration and unnecessary exposure."],
      example: "Device → switch → router → internet",
      expected: "Switch forwards within LAN; router routes between networks; AP provides Wi-Fi."
    },
    osi: {
      tl: ["Basahin ang problema at tukuyin ang affected layer.", "I-compare sa OSI at TCP/IP equivalents.", "Hanapin ang control na dapat tanggalin o ayusin."],
      en: ["Read the problem and identify the affected layer.", "Compare OSI and TCP/IP equivalents.", "Choose the control that should fix or inspect it."],
      example: "Cannot open HTTPS: Application = browser, Transport = TCP 443, Network = IP",
      expected: "OSI 7 → TCP/IP 4; HTTPS uses application/TLS, TCP, IP, and link layers."
    },
    ip: {
      tl: ["Basahin ang address at version.", "Tignan kung private o public ang range.", "I-check kung tama ang IP at gateway."],
      en: ["Read the address and identify the IP version.", "Determine whether the range is private or public.", "Verify the IP and gateway configuration."],
      example: "IPv4: 192.168.1.10 | IPv6: 2001:db8::10",
      expected: "IPv4 has four dotted decimal octets; IPv6 uses hexadecimal groups."
    },
    subnet: {
      tl: ["Hanapin ang network address.", "Gamitin ang CIDR prefix bilang network bits.", "Ayusin ang host range at broadcast address."],
      en: ["Find the network address.", "Use the CIDR prefix for network bits.", "Calculate host range and broadcast address."],
      example: "192.168.1.0/24 → network 192.168.1.0, hosts 192.168.1.1-254",
      expected: "Network: 192.168.1.0 | Hosts: 192.168.1.1-254 | Broadcast: 192.168.1.255"
    },
    gateway: {
      tl: ["I-check kung local ba ang destination.", "Kung external, ipadala sa default gateway.", "Sundan ang routing table sa next hop."],
      en: ["Check whether the destination is on the local subnet.", "Send external destinations to the default gateway.", "Follow the routing table to the next hop."],
      example: "192.168.1.10 → 192.168.1.1 → internet",
      expected: "A packet for an external subnet exits through the default gateway."
    },
    services: {
      tl: ["Gamitin ang DNS para makuha ang IP.", "Tugunan kung DHCP ang namamahagi ng settings.", "I-check ang NAT para sa private-to-public translation."],
      en: ["Use DNS to resolve a name.", "Check whether DHCP supplied network settings.", "Identify NAT's private-to-public translation."],
      example: "DNS: example.com → 93.184.216.34 | DHCP: laptop receives 192.168.1.50",
      expected: "DNS resolves names; DHCP assigns settings; NAT translates addresses."
    },
    mac: {
      tl: ["Hanapin ang local IPv4 address.", "I-check ang ARP cache.", "I-match ang IP sa MAC address sa loob ng LAN."],
      en: ["Find the local IPv4 address.", "Inspect the ARP cache.", "Match the IPv4 address to its LAN MAC address."],
      example: "arp -a",
      expected: "The output should show an IP-to-MAC mapping from the local ARP cache."
    },
    ports: {
      tl: ["Basahin ang service at destination port.", "Kilalanin kung TCP o UDP.", "I-check kung legally open at kailangang i-expose."],
      en: ["Read the service and destination port.", "Identify TCP or UDP.", "Verify that only required ports are exposed."],
      example: "443/TCP = HTTPS | 53/UDP = DNS | 22/TCP = SSH",
      expected: "Port identifies an application; protocol determines delivery behavior."
    },
    packets: {
      tl: ["Kumuha lamang ng packet sa authorized lab.", "Tukuyin ang frame, packet, segment, at payload.", "Hanapin ang source, destination, at protocol."],
      en: ["Capture traffic only in an authorized lab.", "Identify frame, packet, segment, and payload.", "Find source, destination, and protocol."],
      example: "Wireshark packet: Ethernet → IPv4 → TCP → HTTP",
      expected: "Encapsulation adds layer-specific headers around application data."
    },
    troubleshooting: {
      tl: ["I-check ang interface at IP.", "I-ping ang gateway.", "I-test ang DNS at remote service."],
      en: ["Check the interface and IP.", "Ping the gateway.", "Test DNS and the remote service."],
      example: "ipconfig /all → ping 192.168.1.1 → nslookup example.com",
      expected: "If ping works but DNS fails, the issue is name resolution."
    },
    security: {
      tl: ["Hanapin ang unnecessary exposure.", "I-apply ang segmentation at least privilege.", "I-enable ang TLS at i-review ang firewall."],
      en: ["Find unnecessary exposure.", "Apply segmentation and least privilege.", "Enable TLS and review firewall rules."],
      example: "Separate user VLAN → firewall deny by default → HTTPS/TLS",
      expected: "Only authorized systems may be tested; expose only required services."
    }
  }
};
