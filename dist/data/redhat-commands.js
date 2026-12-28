window.redHatCommandCatalog = [
  {
    category: "Navigation and files",
    commands: [
      ["pwd", "Print the current directory", "pwd", "/home/jayson"],
      ["ls", "List directory contents", "ls", "Desktop Downloads"],
      ["ls -la", "List all files with permissions and hidden files", "ls -la", "-rw------- secret.txt"],
      ["cd", "Change directory", "cd /var/log", "/var/log"],
      ["mkdir", "Create a directory", "mkdir project", "project/"],
      ["rmdir", "Remove an empty directory", "rmdir project", "(no output)"],
      ["touch", "Create a file or update its timestamp", "touch evidence.txt", "evidence.txt"],
      ["cat", "Display a file", "cat /var/log/secure", "SSH log entries"],
      ["less", "View a file one page at a time", "less /var/log/secure", "(interactive viewer)"],
      ["tail", "Show last lines of a file", "tail -n 20 /var/log/secure", "(last 20 log lines)"],
      ["head", "Show first lines of a file", "head -n 20 /var/log/secure", "(first 20 log lines)"],
      ["grep", "Search text using patterns", "grep -i failed /var/log/secure", "Failed password entries"],
      ["find", "Find files and directories", "find /home -name '*.txt'", "/home/jayson/note.txt"],
      ["cp", "Copy files or directories", "cp secret.txt backup.txt", "backup.txt"],
      ["mv", "Move or rename files", "mv evidence.txt incident.txt", "incident.txt"],
      ["rm", "Remove files", "rm evidence.txt", "(no output)"],
      ["rmdir", "Remove empty directories", "rmdir old-folder", "(no output)"]
    ]
  },
  {
    category: "Permissions and ownership",
    commands: [
      ["chmod", "Change file permissions", "chmod 600 secret.txt", "-rw------- secret.txt"],
      ["chmod +x", "Make a file executable", "chmod +x script.sh", "-rwxr-xr-x script.sh"],
      ["chown", "Change file owner", "sudo chown jayson:jayson secret.txt", "owner changed"],
      ["chgrp", "Change file group", "sudo chgrp wheel secret.txt", "group changed"],
      ["umask", "Set default file permissions", "umask 077", "0077"],
      ["stat", "Show detailed file metadata", "stat secret.txt", "owner, mode, size, timestamps"],
      ["lsattr", "Display file attributes", "lsattr secret.txt", "attribute flags"],
      ["chattr", "Change file attributes", "sudo chattr +i evidence.txt", "immutable attribute"]
    ]
  },
  {
    category: "Users and groups",
    commands: [
      ["whoami", "Show current user", "whoami", "jayson"],
      ["id", "Show UID, GID, and groups", "id jayson", "uid=1000 gid=1000 groups=wheel"],
      ["who", "Show logged-in users", "who", "jayson tty2"],
      ["w", "Show users and active processes", "w", "user activity"],
      ["groups", "List groups for a user", "groups jayson", "jayson wheel"],
      ["useradd", "Create a user", "sudo useradd analyst", "new user analyst"],
      ["usermod", "Modify a user", "sudo usermod -aG wheel analyst", "group updated"],
      ["passwd", "Change a password", "passwd", "(password prompt)"],
      ["groupadd", "Create a group", "sudo groupadd redteam", "group created"],
      ["userdel", "Delete a user", "sudo userdel analyst", "(user deleted)"],
      ["visudo", "Safely edit sudo policy", "sudo visudo", "(interactive editor)"],
      ["su", "Switch user", "su - analyst", "(new shell)"],
      ["sudo", "Run an approved command with elevated privileges", "sudo whoami", "root"]
    ]
  },
  {
    category: "Processes and services",
    commands: [
      ["ps", "List processes", "ps aux", "PID COMMAND"],
      ["top", "Monitor processes interactively", "top", "(interactive process monitor)"],
      ["htop", "Enhanced process monitor", "htop", "(interactive process monitor)"],
      ["pgrep", "Find process IDs by name", "pgrep sshd", "420"],
      ["pidof", "Find PIDs for a program", "pidof sshd", "420"],
      ["kill", "Send a signal to a process", "kill 420", "(process stopped)"],
      ["pkill", "Stop processes by pattern", "pkill sshd", "(process stopped)"],
      ["systemctl", "Manage systemd services", "sudo systemctl status sshd", "Active: active (running)"],
      ["systemctl start", "Start a service", "sudo systemctl start sshd", "success"],
      ["systemctl stop", "Stop a service", "sudo systemctl stop sshd", "success"],
      ["systemctl restart", "Restart a service", "sudo systemctl restart sshd", "success"],
      ["systemctl enable", "Enable service at boot", "sudo systemctl enable sshd", "enabled"],
      ["systemctl disable", "Disable service at boot", "sudo systemctl disable sshd", "disabled"],
      ["journalctl", "Read systemd logs", "journalctl -u sshd -n 20", "20 SSH log entries"],
      ["journalctl -f", "Follow live service logs", "sudo journalctl -f", "(live log stream)"]
    ]
  },
  {
    category: "Networking",
    commands: [
      ["ip a", "Show interfaces and addresses", "ip a", "eth0 inet 192.168.1.10"],
      ["ip addr", "Alias for interface/address display", "ip addr", "interface details"],
      ["ip route", "Show routing table", "ip route", "default via 192.168.1.1"],
      ["ip link", "Show link interfaces", "ip link", "state UP/ DOWN"],
      ["nmcli", "Manage NetworkManager connections", "nmcli connection show", "connection profiles"],
      ["ping", "Test network reachability", "ping -c 4 192.168.1.1", "4 packets received"],
      ["traceroute", "Show route hops", "traceroute 192.168.1.1", "hop 1 192.168.1.1"],
      ["tracepath", "Trace path and MTU", "tracepath 192.168.1.1", "path and MTU"],
      ["ss", "List sockets and listening ports", "ss -tulpn", "LISTEN 127.0.0.1:3000"],
      ["netstat", "Legacy socket and route view", "netstat -tulpn", "LISTEN ports"],
      ["dig", "Detailed DNS lookup", "dig example.com", "ANSWER SECTION"],
      ["nslookup", "DNS lookup", "nslookup example.com", "DNS answer"],
      ["curl", "Send HTTP requests", "curl -I http://127.0.0.1:3000", "HTTP/1.1 200 OK"],
      ["wget", "Download files", "wget https://example.com/file", "file downloaded"],
      ["ssh", "Secure remote shell", "ssh jayson@192.168.1.10", "(authenticated shell)"],
      ["scp", "Copy files over SSH", "scp secret.txt jayson@192.168.1.10:/tmp/", "100%"],
      ["sftp", "Interactive secure file transfer", "sftp jayson@192.168.1.10", "(SFTP session)"],
      ["nc", "TCP/UDP connection utility", "nc -vz 127.0.0.1 3000", "succeeded"],
      ["tcpdump", "Capture network packets", "sudo tcpdump -i any -c 20 -w capture.pcap", "20 packets saved"],
      ["nmap", "Discover hosts/services only in approved scope", "nmap -sV 127.0.0.1", "open service ports"]
    ]
  },
  {
    category: "Firewall and SELinux",
    commands: [
      ["firewall-cmd --state", "Check firewalld state", "sudo firewall-cmd --state", "running"],
      ["firewall-cmd --get-active-zones", "List active firewall zones", "sudo firewall-cmd --get-active-zones", "public"],
      ["firewall-cmd --list-all", "Show zone settings", "sudo firewall-cmd --list-all", "services: ssh http https"],
      ["firewall-cmd --add-service", "Temporarily allow a service", "sudo firewall-cmd --add-service=https", "success"],
      ["firewall-cmd --add-service --permanent", "Permanently allow a service", "sudo firewall-cmd --add-service=https --permanent", "success"],
      ["firewall-cmd --reload", "Apply permanent firewall changes", "sudo firewall-cmd --reload", "success"],
      ["firewall-cmd --remove-service", "Remove a firewall service", "sudo firewall-cmd --remove-service=http --permanent", "success"],
      ["getenforce", "Show SELinux mode", "getenforce", "Enforcing"],
      ["setenforce 1", "Enable SELinux enforcing mode", "sudo setenforce 1", "Enforcing"],
      ["setenforce 0", "Set SELinux permissive mode", "sudo setenforce 0", "Permissive"],
      ["sestatus", "Show detailed SELinux status", "sestatus", "SELinux status enabled"],
      ["semanage", "Manage SELinux policy mappings", "sudo semanage boolean -l", "SELinux booleans"],
      ["restorecon", "Restore SELinux labels", "sudo restorecon -Rv /var/www/html", "label restored"],
      ["audit2allow", "Convert audit denials into policy suggestions", "sudo audit2allow -w -a", "policy suggestion"]
    ]
  },
  {
    category: "Package management",
    commands: [
      ["dnf", "RHEL package manager", "sudo dnf update", "package updates"],
      ["dnf install", "Install package", "sudo dnf install tcpdump", "tcpdump installed"],
      ["dnf remove", "Remove package", "sudo dnf remove tcpdump", "tcpdump removed"],
      ["dnf search", "Search packages", "dnf search wireshark", "search results"],
      ["dnf info", "Show package details", "dnf info tcpdump", "package metadata"],
      ["dnf list", "List package state", "dnf list installed", "installed packages"],
      ["rpm", "Query package database", "rpm -qi tcpdump", "package information"],
      ["rpm -qa", "List installed RPM packages", "rpm -qa", "package list"],
      ["yum", "Legacy RHEL package interface", "sudo yum update", "package updates"]
    ]
  },
  {
    category: "Podman containers",
    commands: [
      ["podman ps", "List running containers", "podman ps", "container list"],
      ["podman ps -a", "List running and stopped containers", "podman ps -a", "all containers"],
      ["podman images", "List container images", "podman images", "local images"],
      ["podman pull", "Download an image", "podman pull docker.io/library/alpine", "image downloaded"],
      ["podman run", "Run a container", "podman run --rm alpine uname -a", "Linux alpine"],
      ["podman stop", "Stop a container", "podman stop lab-web", "lab-web"],
      ["podman start", "Start a container", "podman start lab-web", "lab-web"],
      ["podman restart", "Restart a container", "podman restart lab-web", "lab-web"],
      ["podman rm", "Remove a container", "podman rm lab-web", "lab-web"],
      ["podman rmi", "Remove an image", "podman rmi lab-web", "image removed"],
      ["podman logs", "Read container logs", "podman logs lab-web", "container logs"],
      ["podman exec", "Run command inside container", "podman exec lab-web ps aux", "process list"],
      ["podman inspect", "Show container metadata", "podman inspect lab-web", "JSON metadata"],
      ["podman info", "Show Podman environment", "podman info", "rootless engine details"]
    ]
  },
  {
    category: "Storage and disks",
    commands: [
      ["df", "Show filesystem space", "df -h", "Filesystem size used available"],
      ["du", "Show directory disk usage", "du -sh /var/log", "48M /var/log"],
      ["lsblk", "List block devices", "lsblk", "disk and partitions"],
      ["blkid", "Show filesystem and UUID", "sudo blkid", "UUID details"],
      ["mount", "Mount a filesystem", "sudo mount /dev/sdb1 /mnt", "mounted"],
      ["umount", "Unmount a filesystem", "sudo umount /mnt", "(unmounted)"],
      ["fdisk", "Manage disk partitions", "sudo fdisk -l", "partition table"],
      ["mkfs", "Create a filesystem", "sudo mkfs.xfs /dev/sdb1", "(filesystem created)"],
      ["findmnt", "Show mount information", "findmnt", "mount table"]
    ]
  },
  {
    category: "Text and automation",
    commands: [
      ["echo", "Print text", "echo 'Hello Red Hat'", "Hello Red Hat"],
      ["sort", "Sort lines", "sort names.txt", "sorted lines"],
      ["uniq", "Remove adjacent duplicates", "uniq names.txt", "unique lines"],
      ["wc", "Count lines words bytes", "wc -l /var/log/secure", "log line count"],
      ["awk", "Transform structured text", "awk '{print $1}' events.txt", "first column"],
      ["sed", "Edit text using patterns", "sed 's/error/alert/g' app.log", "modified text"],
      ["cut", "Extract fields", "cut -d ':' -f1 /etc/passwd", "first field"],
      ["tr", "Translate characters", "tr 'a-z' 'A-Z'", "uppercase text"],
      ["xargs", "Build commands from input", "find . -name '*.txt' | xargs ls -l", "file details"],
      ["tee", "Write output and print it", "echo test | tee evidence.txt", "test"],
      ["crontab", "Manage scheduled jobs", "crontab -l", "scheduled jobs"],
      ["bash", "Run a Bash script", "bash script.sh", "script output"],
      ["python3", "Run Python", "python3 script.py", "script output"]
    ]
  }
];
