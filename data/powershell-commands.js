window.powershellCommandCatalog = [
  {
    category: "Core discovery",
    commands: [
      ["Get-Command", "Find available commands.", "Get-Command Get-Service", "Get-Service"],
      ["Get-Help", "Read command documentation.", "Get-Help Get-Service", "help content"],
      ["Get-Location", "Show the current directory.", "Get-Location", "Path C:\\Users"],
      ["Set-Location", "Change directory.", "Set-Location C:\\CyberPath", "C:\\CyberPath"],
      ["Get-ChildItem", "List files and directories.", "Get-ChildItem", "Directory listing"],
      ["Get-Item", "Get a file or object.", "Get-Item .\\index.html", "FileInfo"],
      ["Get-Content", "Read a text file.", "Get-Content .\\note.txt", "file text"],
      ["Set-Content", "Write text to a file.", "Set-Content note.txt 'Hello'", "(file written)"],
      ["Add-Content", "Append text to a file.", "Add-Content note.txt 'New line'", "(text appended)"],
      ["Copy-Item", "Copy files or directories.", "Copy-Item note.txt note-backup.txt", "(copy complete)"],
      ["Move-Item", "Move or rename items.", "Move-Item note.txt notes.txt", "(moved)"],
      ["Remove-Item", "Remove files or directories.", "Remove-Item note.txt", "(removed)"],
      ["New-Item", "Create files or directories.", "New-Item practice -ItemType Directory", "DirectoryInfo"],
      ["Rename-Item", "Rename an item.", "Rename-Item notes.txt note.txt", "(renamed)"],
      ["Test-Path", "Test whether an item exists.", "Test-Path C:\\Windows", "True"]
    ]
  },
  {
    category: "System and processes",
    commands: [
      ["Get-Process", "List running processes.", "Get-Process", "Process table"],
      ["Stop-Process", "Stop a process.", "Stop-Process -Name notepad", "(stopped)"],
      ["Start-Process", "Start a process.", "Start-Process notepad", "(notepad started)"],
      ["Get-Service", "List Windows services.", "Get-Service", "Service table"],
      ["Restart-Service", "Restart a service.", "Restart-Service Spooler", "(restarted)"],
      ["Stop-Service", "Stop a service.", "Stop-Service Spooler", "(stopped)"],
      ["Start-Service", "Start a service.", "Start-Service Spooler", "(started)"],
      ["Get-ComputerInfo", "Show computer and OS information.", "Get-ComputerInfo", "Windows information"],
      ["Get-Date", "Get or format the current date and time.", "Get-Date", "Date and time"]
    ]
  },
  {
    category: "Networking",
    commands: [
      ["Test-NetConnection", "Test connectivity and ports.", "Test-NetConnection 127.0.0.1 -Port 3000", "TcpTestSucceeded True"],
      ["Get-NetIPConfiguration", "Show IP configuration.", "Get-NetIPConfiguration", "Interface IP details"],
      ["Get-NetAdapter", "List network adapters.", "Get-NetAdapter", "Adapter table"],
      ["Get-NetRoute", "Show routing table.", "Get-NetRoute", "Route table"],
      ["Resolve-DnsName", "Resolve DNS names.", "Resolve-DnsName example.com", "DNS records"],
      ["Get-NetTCPConnection", "List TCP connections and listening ports.", "Get-NetTCPConnection -State Listen", "TCP listeners"],
      ["Invoke-WebRequest", "Send HTTP/HTTPS requests.", "Invoke-WebRequest http://127.0.0.1:3000", "StatusCode 200"],
      ["Invoke-RestMethod", "Retrieve or send REST API JSON.", "Invoke-RestMethod http://127.0.0.1:8084/api/user?id=1", "user object"]
    ]
  },
  {
    category: "Users and security",
    commands: [
      ["Get-LocalUser", "List local users.", "Get-LocalUser", "Local user table"],
      ["Get-LocalGroup", "List local groups.", "Get-LocalGroup", "Local group table"],
      ["Get-LocalGroupMember", "List members of a local group.", "Get-LocalGroupMember Administrators", "Members"],
      ["Get-Acl", "Show an object's security descriptor.", "Get-Acl C:\\Practice", "Access control list"],
      ["Set-Acl", "Apply an object's security descriptor.", "Set-Acl -Path C:\\Practice -AclObject $acl", "(ACL applied)"],
      ["Get-WinEvent", "Read Windows event logs.", "Get-WinEvent -LogName System -MaxEvents 20", "event records"],
      ["Get-MpComputerStatus", "Show Windows Defender status.", "Get-MpComputerStatus", "Defender status"]
    ]
  },
  {
    category: "Objects and automation",
    commands: [
      ["Where-Object", "Filter objects.", "Get-Service | Where-Object Status -EQ Running", "filtered services"],
      ["Select-Object", "Select fields or samples.", "Get-Process | Select-Object Name,Id", "Name and Id"],
      ["Sort-Object", "Sort objects.", "Get-Process | Sort-Object CPU", "sorted processes"],
      ["Group-Object", "Group objects.", "Get-Process | Group-Object ProcessName", "process groups"],
      ["Measure-Object", "Calculate counts or statistics.", "Get-ChildItem | Measure-Object", "Count"],
      ["ForEach-Object", "Perform an action for each object.", "1..3 | ForEach-Object { $_ }", "1 2 3"],
      ["Format-Table", "Display objects as a table.", "Get-Service | Format-Table Name,Status", "table"],
      ["Format-List", "Display objects as a list.", "Get-Process | Format-List Name,Id", "name/value list"],
      ["ConvertTo-Json", "Convert objects to JSON.", "Get-Process | Select-Object Name | ConvertTo-Json", "JSON"],
      ["ConvertFrom-Json", "Parse JSON.", "'{\"name\":\"CyberPath\"}' | ConvertFrom-Json", "CyberPath"]
    ]
  }
];
