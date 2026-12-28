window.cmdCommandCatalog = [
  {
    category: "Navigation and system",
    commands: [
      ["assoc", "Display or modify file extension associations.", "assoc", ".txt=txtfile"],
      ["cd", "Change or display the current directory.", "cd C:\\Users", "C:\\Users"],
      ["chdir", "Alias for cd.", "chdir C:\\Windows", "C:\\Windows"],
      ["cls", "Clear the Command Prompt screen.", "cls", "(screen cleared)"],
      ["cmd", "Start a new Command Prompt instance.", "cmd", "(new prompt)"],
      ["color", "Set console text and background colors.", "color 0A", "(green text)"],
      ["date", "Display or set the system date.", "date /t", "Mon 12/28/2026"],
      ["dir", "List files and directories.", "dir", "Directory listing"],
      ["exit", "Close the Command Prompt.", "exit", "(prompt closed)"],
      ["hostname", "Show the computer hostname.", "hostname", "JAYSON-PC"],
      ["path", "Display or set executable search paths.", "path", "C:\\Windows;C:\\Windows\\System32"],
      ["prompt", "Change the command prompt text.", "prompt $P$G", "C:\\>"],
      ["set", "Display or create environment variables.", "set", "Variable=value"],
      ["setx", "Set a persistent user or system environment variable.", "setx MY_VAR practice", "SUCCESS"],
      ["title", "Set the Command Prompt window title.", "title CyberPath Lab", "(window title changed)"],
      ["ver", "Show Windows version.", "ver", "Microsoft Windows [Version...]"],
      ["vol", "Show a volume label and serial number.", "vol C:", "Volume Serial Number"],
      ["where", "Locate a command or file.", "where python", "C:\\Python\\python.exe"],
      ["whoami", "Show the current Windows user.", "whoami", "desktop\\jayson"]
    ]
  },
  {
    category: "Files and folders",
    commands: [
      ["type", "Display a text file.", "type note.txt", "file content"],
      ["copy", "Copy one or more files.", "copy note.txt note-backup.txt", "1 file(s) copied"],
      ["xcopy", "Copy files and directory trees.", "xcopy practice practice-backup /E /I", "Files copied"],
      ["robocopy", "Reliable file and directory synchronization/copy.", "robocopy practice backup /MIR", "Files copied"],
      ["move", "Move files or rename them.", "move note.txt notes.txt", "1 file(s) moved"],
      ["ren", "Rename a file or directory.", "ren notes.txt note.txt", "(no output)"],
      ["rename", "Alias for ren.", "rename note.txt notes.txt", "(no output)"],
      ["del", "Delete one or more files.", "del note.txt", "(file deleted)"],
      ["erase", "Alias for del.", "erase note.txt", "(file deleted)"],
      ["rd", "Remove an empty directory.", "rd practice", "(directory removed)"],
      ["rmdir", "Remove a directory; /S removes contents.", "rmdir /S practice", "(directory removed)"],
      ["md", "Create a directory.", "md practice", "(directory created)"],
      ["mkdir", "Alias for md.", "mkdir practice", "(directory created)"],
      ["attrib", "View or change file attributes.", "attrib note.txt", "A  C:\\...\\note.txt"],
      ["fc", "Compare two files.", "fc note.txt notes.txt", "Comparison report"],
      ["comp", "Compare file contents in binary mode.", "comp note.txt notes.txt", "Files compare OK"],
      ["find", "Search text inside a file.", "find \"CyberPath\" note.txt", "matching line"],
      ["findstr", "Search with regular expressions or strings.", "findstr /S /I \"error\" *.log", "matching files"],
      ["sort", "Sort input lines.", "sort names.txt", "sorted lines"],
      ["tree", "Display directory structure.", "tree C:\\CyberPath", "directory tree"],
      ["echo", "Print text or control echo mode.", "echo Hello CyberPath", "Hello CyberPath"],
      ["more", "Display output one screen at a time.", "more note.txt", "(paged output)"]
    ]
  },
  {
    category: "Network and security",
    commands: [
      ["ipconfig", "Show Windows IP configuration.", "ipconfig", "IPv4 Address"],
      ["ipconfig /all", "Show detailed network adapter settings.", "ipconfig /all", "MAC and DNS details"],
      ["ipconfig /release", "Release DHCP address.", "ipconfig /release", "release status"],
      ["ipconfig /renew", "Renew DHCP address.", "ipconfig /renew", "renew status"],
      ["ipconfig /flushdns", "Clear local DNS resolver cache.", "ipconfig /flushdns", "Successfully flushed"],
      ["ping", "Test network reachability.", "ping 127.0.0.1", "Reply from 127.0.0.1"],
      ["tracert", "Trace route to a host.", "tracert 127.0.0.1", "1 127.0.0.1"],
      ["pathping", "Measure packet loss and latency across routes.", "pathping 127.0.0.1", "hop statistics"],
      ["nslookup", "Query DNS records.", "nslookup example.com", "DNS answer"],
      ["netstat", "Show network connections and listening ports.", "netstat -ano", "TCP LISTENING"],
      ["getmac", "Show MAC addresses.", "getmac", "Physical Address"],
      ["arp", "View or modify ARP cache.", "arp -a", "Internet Address MAC Address"],
      ["route", "View or configure network routes.", "route print", "IPv4 Route Table"],
      ["net", "Manage network resources, users, shares, and services.", "net share", "Shared resources"],
      ["net user", "Manage local users.", "net user", "User accounts"],
      ["net localgroup", "Manage local groups.", "net localgroup administrators", "Members"],
      ["net accounts", "Show or change password policy.", "net accounts", "Account settings"],
      ["net session", "Show or disconnect active sessions.", "net session", "Session list"],
      ["net use", "Connect or disconnect network resources.", "net use", "Connected resources"],
      ["tasklist", "List running processes.", "tasklist", "Process list"],
      ["taskkill", "Terminate a process.", "taskkill /PID 1234", "SUCCESS"],
      ["systeminfo", "Show detailed Windows system information.", "systeminfo", "OS Name, memory, network"],
      ["sc", "Query or control Windows services.", "sc query", "SERVICE_NAME"],
      ["schtasks", "Create, query, or run scheduled tasks.", "schtasks /query", "TaskName Next Run Time"],
      ["cipher", "Manage encrypted files and directories.", "cipher /?", "Cipher help"],
      ["certutil", "Display or manage certificates and crypto data.", "certutil -hashfile file.exe SHA256", "SHA256 hash"],
      ["verify", "Enable or test file verification.", "verify", "VERIFY is on"],
      ["ftp", "Use FTP client commands.", "ftp -A ftp.example.com", "(FTP session)"],
      ["telnet", "Open a Telnet session.", "telnet 127.0.0.1 80", "(connection attempt)"],
      ["tftp", "Transfer files using TFTP.", "tftp /?", "TFTP help"]
    ]
  },
  {
    category: "Disk and storage",
    commands: [
      ["chkdsk", "Check disk integrity.", "chkdsk C:", "CHKDSK report"],
      ["diskpart", "Manage disks and partitions.", "diskpart", "(DiskPart prompt)"],
      ["format", "Format a disk or volume.", "format /?", "FORMAT help"],
      ["label", "Change a volume label.", "label C: Practice", "(label changed)"],
      ["mountvol", "Manage volume mount points.", "mountvol", "Volume mount points"],
      ["subst", "Create or remove a drive-letter substitution.", "subst Z: C:\\Practice", "(Z assigned)"],
      ["fsutil", "Manage advanced filesystem features.", "fsutil volume list", "Volume GUIDs"]
    ]
  },
  {
    category: "Processes and automation",
    commands: [
      ["start", "Start a program or open a location.", "start .", "(opens folder)"],
      ["runas", "Run a program as another user.", "runas /user:Administrator cmd", "(admin prompt)"],
      ["timeout", "Wait for a specified time.", "timeout /t 5", "Waiting..."],
      ["pause", "Pause batch script execution.", "pause", "Press any key"],
      ["call", "Call another batch file.", "call setup.bat", "(batch continues)"],
      ["for", "Run a loop in a batch script.", "for %i in (*.txt) do echo %i", "file names"],
      ["if", "Conditional logic in batch scripts.", "if exist note.txt echo found", "found"],
      ["goto", "Jump to a labeled batch-script section.", "goto label", "(jump)"],
      ["shift", "Shift batch-script parameters.", "shift", "(parameters shifted)"],
      ["powershell", "Start Windows PowerShell.", "powershell", "(PowerShell prompt)"]
    ]
  }
];
