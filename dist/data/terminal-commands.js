window.terminalCommandCatalog = [
  {
    category: "System information",
    commands: [
      ["whoami", "Show the current Linux username.", "whoami", "learner"],
      ["hostname", "Show the computer or container name.", "hostname", "cyberlab"],
      ["uname -a", "Show kernel and system architecture information.", "uname -a", "Linux cyberlab 6.8.0 generic x86_64"],
      ["uptime", "Show how long the system has been running and current load.", "uptime", "up 2 hours, load average: 0.10"],
      ["id", "Show user ID, group ID, and supplementary groups.", "id", "uid=1000(learner) gid=1000(learner)"],
      ["date", "Show the current system date and time.", "date", "Mon Dec 28 10:00:00 UTC 2026"]
    ]
  },
  {
    category: "Files and directories",
    commands: [
      ["pwd", "Print the current directory.", "pwd", "/home/learner"],
      ["ls", "List files and directories.", "ls", "Documents Downloads note.txt"],
      ["ls -la", "List all files, including hidden files and permissions.", "ls -la", "-rw-r--r-- note.txt"],
      ["cd", "Change directory.", "cd /home/learner", "/home/learner"],
      ["mkdir", "Create a directory.", "mkdir practice", "practice"],
      ["rmdir", "Remove an empty directory.", "rmdir practice", "(no output)"],
      ["touch", "Create an empty file or update timestamp.", "touch evidence.txt", "evidence.txt"],
      ["cp", "Copy a file or directory.", "cp note.txt note-backup.txt", "note-backup.txt"],
      ["mv", "Move or rename a file or directory.", "mv note.txt notes.txt", "notes.txt"],
      ["rm", "Remove a file or directory.", "rm note.txt", "(no output)"],
      ["cat", "Display a text file.", "cat note.txt", "Sample CyberPath note"],
      ["less", "View a file one page at a time.", "less note.txt", "(interactive viewer)"],
      ["head", "Show the first lines of a file.", "head -n 5 note.txt", "(first 5 lines)"],
      ["tail", "Show the last lines of a file.", "tail -n 5 note.txt", "(last 5 lines)"],
      ["find", "Search for files and directories.", "find /home -name '*.txt'", "/home/learner/note.txt"],
      ["grep", "Search text for a pattern.", "grep -R \"error\" /var/log", "/var/log/app.log:error"],
      ["du", "Show disk usage.", "du -sh /home/learner", "48K /home/learner"],
      ["df", "Show free disk space.", "df -h", "/dev/sda1  20G"]
    ]
  },
  {
    category: "Users and permissions",
    commands: [
      ["chmod", "Change file permissions.", "chmod 640 note.txt", "-rw-r----- note.txt"],
      ["chown", "Change file owner.", "sudo chown learner:learner note.txt", "note.txt"],
      ["sudo", "Run an approved command with elevated privileges.", "sudo whoami", "root"],
      ["su", "Switch to another user.", "su learner", "(user shell)"],
      ["passwd", "Change a user password.", "passwd learner", "(interactive prompt)"],
      ["groups", "List the groups a user belongs to.", "groups learner", "learner sudo"]
    ]
  },
  {
    category: "Processes and services",
    commands: [
      ["ps", "List running processes.", "ps aux", "learner 420 bash"],
      ["top", "Monitor processes and resource usage interactively.", "top", "(interactive process list)"],
      ["htop", "Enhanced interactive process monitor.", "htop", "(interactive process list)"],
      ["kill", "Send a signal to a process.", "kill 420", "(no output)"],
      ["pkill", "Stop processes matching a name.", "pkill -f lab", "(no output)"],
      ["systemctl", "Manage systemd services.", "systemctl status ssh", "active (running)"],
      ["journalctl", "Read systemd logs.", "journalctl -n 20", "(20 recent log lines)"]
    ]
  },
  {
    category: "Networking",
    commands: [
      ["ip a", "Show network interfaces and IP addresses.", "ip a", "eth0 inet 192.168.1.10"],
      ["ip route", "Show routing table.", "ip route", "default via 192.168.1.1"],
      ["ping", "Test reachability of a target.", "ping 192.168.1.1", "2 received, 0 lost"],
      ["traceroute", "Show the route to a target.", "traceroute 192.168.1.1", "1 192.168.1.1"],
      ["nslookup", "Query DNS for a domain.", "nslookup example.com", "Address: 93.184.216.34"],
      ["dig", "Detailed DNS lookup.", "dig example.com", "ANSWER SECTION"],
      ["curl", "Send HTTP requests and transfer data.", "curl -I http://127.0.0.1:3000", "HTTP/1.1 200 OK"],
      ["wget", "Download a file from HTTP/HTTPS.", "wget https://example.com/file", "saved file"],
      ["ss", "Show network sockets and listening ports.", "ss -tulpn", "LISTEN 127.0.0.1:3000"],
      ["netstat", "Legacy network connection and socket view.", "netstat -tulpn", "LISTEN 127.0.0.1:3000"],
      ["nc", "Open or listen on a TCP/UDP connection.", "nc -vz 127.0.0.1 3000", "succeeded"],
      ["scp", "Copy files over SSH.", "scp note.txt learner@192.168.1.10:/home/learner/", "note.txt 100%"],
      ["ssh", "Securely connect to a remote system.", "ssh learner@192.168.1.10", "(authenticated shell)"],
      ["iptables", "View or configure firewall rules.", "sudo iptables -L", "Chain INPUT"],
      ["nmap", "Discover hosts and services only in approved scope.", "nmap -sV 127.0.0.1", "PORT STATE SERVICE"],
      ["tcpdump", "Capture network packets.", "sudo tcpdump -i eth0", "(packet lines)"],
      ["arp", "View ARP table entries.", "arp -a", "192.168.1.1 ether ..."]
    ]
  },
  {
    category: "Archiving and transfer",
    commands: [
      ["tar", "Create or extract archive files.", "tar -czvf evidence.tar.gz evidence/", "evidence.tar.gz"],
      ["gzip", "Compress a file.", "gzip note.txt", "note.txt.gz"],
      ["gunzip", "Decompress a gzip file.", "gunzip note.txt.gz", "note.txt"]
    ]
  },
  {
    category: "Text and data",
    commands: [
      ["echo", "Print text or a shell variable.", "echo 'Hello CyberPath'", "Hello CyberPath"],
      ["sort", "Sort lines.", "sort names.txt", "(sorted lines)"],
      ["uniq", "Remove adjacent duplicate lines.", "uniq names.txt", "(unique adjacent lines)"],
      ["wc", "Count lines, words, and bytes.", "wc -l note.txt", "12 note.txt"],
      ["awk", "Transform structured text.", "awk '{print $1}' events.txt", "(first column)"],
      ["sed", "Edit text using patterns.", "sed 's/error/alert/g' app.log", "(modified text)"],
      ["cut", "Extract columns or fields.", "cut -d ':' -f1 /etc/passwd", "(first field)"],
      ["tr", "Translate or remove characters.", "tr 'a-z' 'A-Z'", "(uppercase text)"]
    ]
  },
  {
    category: "Environment and packages",
    commands: [
      ["which", "Show the path to a command.", "which python3", "/usr/bin/python3"],
      ["env", "Show environment variables.", "env", "HOME=/home/learner"],
      ["export", "Set a shell environment variable.", "export PATH=$PATH:/opt/tools", "(no output)"],
      ["alias", "Create a shell shortcut.", "alias ll='ls -la'", "(no output)"],
      ["history", "Show recent shell commands.", "history", "(command history)"],
      ["apt", "Manage Debian packages.", "sudo apt update", "(package index update)"],
      ["pip", "Manage Python packages.", "pip install requests", "(package installed)"],
      ["python3", "Run Python code or scripts.", "python3 script.py", "(script output)"],
      ["bash", "Start or run a Bash script.", "bash script.sh", "(script output)"]
    ]
  }
];
