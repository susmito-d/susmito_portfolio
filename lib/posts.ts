// Writing. To publish a post, add one object to the `posts` array below.
// A post is a list of blocks, so no design work is needed per article.

export type PostCategory =
  | "Technical"
  | "Learning journal"
  | "Project stories"
  | "Research & ideas"
  | "Personal reflections";

export const POST_CATEGORIES: { name: PostCategory; description: string }[] = [
  { name: "Technical", description: "AI, machine learning, Python, Linux and engineering concepts" },
  { name: "Learning journal", description: "My learning journey: progress, mistakes and lessons" },
  { name: "Project stories", description: "Projects, hackathons, AI-assisted development and debugging" },
  { name: "Research & ideas", description: "New technology, research and my own technical ideas" },
  { name: "Personal reflections", description: "Mindset, awareness and what I'm working out about life" },
];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; code: string; lang?: string }
  | { type: "img"; src: string; alt: string; caption?: string };

export type Post = {
  slug: string; // becomes /blog/<slug>
  title: string;
  subtitle?: string;
  date: string; // ISO, like 2026-12-20
  updated?: string;
  category: PostCategory;
  summary: string;
  cover?: string; // optional image path in /public; without it a typographic cover is shown
  featured?: boolean; // pin to the top of the Writing page; otherwise the newest post is featured
  body: Block[];
  authorNote?: string; // "From me": what the piece taught you or made you think
  learned?: string[]; // "What I learned" bullets
  references?: { title: string; url: string }[];
  relatedProjects?: string[]; // project slugs
};

export const posts: Post[] = [
  {
    slug: "my-first-linux-troubleshooting",
    title: "My first Linux troubleshooting: a ghost user and a mystery folder",
    date: "2026-12-18",
    category: "Learning journal",
    featured: true,
    summary: "Two small mistakes while learning user management on Ubuntu: an account that outlived its home folder, and a home folder with no account. Both are solved.",
    body: [
      {
        "type": "p",
        "text": "In my first week of learning Linux I tried to delete a user account called testuser. It took longer than I expected, and I learned more from it than from the lesson itself. This is what happened, mistakes included. The two parts are separate incidents from different times. I'm using Ubuntu on WSL."
      },
      {
        "type": "h2",
        "text": "Part 1: The ghost user"
      },
      {
        "type": "h3",
        "text": "A typo"
      },
      {
        "type": "p",
        "text": "I started with the command below, and typed tesuser instead of testuser."
      },
      {
        "type": "code",
        "code": "sudo deluser --remove-home tesuser\nfatal: The user `tesuser' does not exist."
      },
      {
        "type": "p",
        "text": "Linux was right. There was no user with that name."
      },
      {
        "type": "h3",
        "text": "The user was still in use"
      },
      {
        "type": "p",
        "text": "With the correct name, the command failed in a different way."
      },
      {
        "type": "code",
        "code": "sudo deluser --remove-home testuser\nuserdel: user testuser is currently used by process 884\nfatal: `/usr/sbin/userdel testuser' returned error code 8. Exiting."
      },
      {
        "type": "p",
        "text": "testuser still had processes running, so Linux refused to delete the account while they were alive."
      },
      {
        "type": "h3",
        "text": "Looking for the home folder"
      },
      {
        "type": "p",
        "text": "I went to look at /home. I only saw my own folder, so I assumed testuser didn't exist and tried to remove it anyway."
      },
      {
        "type": "code",
        "code": "cd /home\nls\nsusmito\n\nrm -r testuser\nrm: cannot remove 'testuser': No such file or directory"
      },
      {
        "type": "p",
        "text": "That only told me that the folder /home/testuser did not exist. It did not tell me whether the account existed."
      },
      {
        "type": "h3",
        "text": "The account was there, the folder wasn't"
      },
      {
        "type": "p",
        "text": "Then I logged in as the user, and it worked."
      },
      {
        "type": "code",
        "code": "su - testuser\nsu: warning: cannot change directory to /home/testuser: No such file or directory\n\ncd\n-bash: cd: /home/testuser: No such file or directory"
      },
      {
        "type": "p",
        "text": "So the account existed, but its home directory did not. When I tried to switch back to my own account with su - susmito, I got \"su: Authentication failure\". I returned to my earlier session and carried on from my own account."
      },
      {
        "type": "h3",
        "text": "Investigating"
      },
      {
        "type": "p",
        "text": "Instead of running the delete command again, I looked at what the system was actually doing."
      },
      {
        "type": "code",
        "code": "ps -u testuser -f\nUID          PID    PPID  C STIME TTY          TIME CMD\ntestuser     884       1  0 19:13 ?        00:00:00 /usr/lib/systemd/systemd\ntestuser     886     884  0 19:13 ?        00:00:00 (sd-pam)\ntestuser     907     878  0 19:13 pts/0    00:00:00 -bash\ntestuser    1154    1150  0 19:16 pts/0    00:00:00 -bash"
      },
      {
        "type": "p",
        "text": "There were four processes: a systemd instance, a helper called (sd-pam), and two bash shells. That explained the earlier error."
      },
      {
        "type": "code",
        "code": "id testuser\nuid=1001(testuser) gid=1001(testuser) groups=1001(testuser),100(users)\n\nwhoami\nsusmito"
      },
      {
        "type": "p",
        "text": "The account was real: user ID 1001, its own group, and membership of the users group. And I was back as susmito."
      },
      {
        "type": "h3",
        "text": "The fix"
      },
      {
        "type": "p",
        "text": "First I ended testuser's session. Then I checked that nothing was left, and then I deleted the account."
      },
      {
        "type": "code",
        "code": "sudo loginctl terminate-user testuser\nSession terminated, killing shell...\nTerminated                 su - testuser\n\nps -u testuser -f\n(no processes left)\n\nsudo deluser testuser\n(no errors)\n\nid testuser\nid: 'testuser': no such user"
      },
      {
        "type": "p",
        "text": "That worked. The account was gone."
      },
      {
        "type": "h2",
        "text": "Part 2: A folder with no user"
      },
      {
        "type": "p",
        "text": "This happened at a different time, not right after Part 1. I listed /home and found a folder I didn't expect."
      },
      {
        "type": "code",
        "code": "ls /home\nalice  susmito  testuser"
      },
      {
        "type": "p",
        "text": "The testuser here is a new account I created later for my own practice. It is not the one from Part 1. The odd one out was alice. I tried to switch into it, and made a typo first."
      },
      {
        "type": "code",
        "code": "sudo su aalice\nsu: user aalice does not exist or the user entry does not contain all the required fields\n\nsudo su alice\nsu: user alice does not exist or the user entry does not contain all the required fields"
      },
      {
        "type": "p",
        "text": "The first error was my typo. The second is the interesting one: /home/alice exists, but Linux says there is no user called alice. A folder with no account is the opposite of Part 1, where I had an account with no folder."
      },
      {
        "type": "h3",
        "text": "How I solved it"
      },
      {
        "type": "p",
        "text": "There was a folder for alice but no user to go with it, so I deleted the folder, from inside /home."
      },
      {
        "type": "code",
        "code": "rm -rf alice"
      },
      {
        "type": "p",
        "text": "Then I ran ls again, and the alice folder was gone."
      },
      {
        "type": "p",
        "text": "That worked, but rm -rf is permanent: no recycle bin and no confirmation. I did it because I had already seen that the system had no user called alice. Looking inside the folder first, with ls -la /home/alice, is the more careful order."
      },
      {
        "type": "h2",
        "text": "How I troubleshoot new problems"
      },
      {
        "type": "p",
        "text": "When I make a new mistake that I know nothing about, I give the command and its output to an LLM to find out what went wrong. I use the answer to understand the commands along the way, not just to copy a fix."
      },
      {
        "type": "h2",
        "text": "Commands from these two incidents"
      },
      {
        "type": "p",
        "text": "These are here as a record. The delete commands especially should not be copied blindly. Check what a command will remove before you run it."
      },
      {
        "type": "code",
        "code": "# Users\nsudo adduser testuser\nsudo deluser testuser\nsudo deluser --remove-home testuser\n\n# Who is who\nwhoami\nid testuser\nsu - testuser\n\n# Processes and sessions\nps -u testuser -f\nsudo loginctl terminate-user testuser\n\n# Home folders\nls /home\ncd ~\nexit\n\n# Removing a folder that belongs to no user (permanent)\nrm -rf alice"
      }
    ],
    authorNote: "I kept this in the order it happened, with the typos and the failed attempts, because that is what taught me something. The second problem I fixed by deleting the folder. It worked, and it also showed me how permanent rm -rf is.",
    learned: [
      "A user account and its home directory are separate things. One can exist without the other.",
      "Running processes can stop you from deleting a user. Check them with ps -u before trying again.",
      "When a command fails, look at the state of the system first. id, ps and ls told me more than a second attempt would have.",
      "I made two typos, tesuser and aalice. Reading the error message carefully showed me quickly that they were typos.",
      "rm -rf is permanent. A folder that belongs to no user is easy to remove, but looking inside first is safer."
    ],
    references: [
      {
        "title": "Learn Linux on the Command Line (Full 8-Hour Hands-On Course) (YouTube)",
        "url": "https://youtu.be/t8ImptcC0zk"
      }
    ],
  },
  {
    slug: "linux-command-line-basics-first-week",
    title: "Linux command line basics: files, text, permissions and pipes",
    date: "2026-12-19",
    category: "Technical",
    summary: "A scannable map of the Linux basics I learned: moving around, files, text processing, pipes, permissions, packages, archives and Vim.",
    body: [
      {
        "type": "p",
        "text": "This is a map of the Linux command line basics I learned, using the commands from the cheat sheet I'm studying from. It is not a manual. It is meant to be quick to scan, and to show how the pieces fit together. Part 2 covers processes, services, networking, SSH and tmux."
      },
      {
        "type": "h2",
        "text": "Finding your way around"
      },
      {
        "type": "p",
        "text": "Linux files live in one tree that starts at / (called root). A few folders you will keep meeting: /home holds each user's files, /etc holds configuration, /var holds data that changes (like logs), /tmp is for temporary files, and /usr holds installed programs."
      },
      {
        "type": "code",
        "code": "pwd            # where am I?\nls             # what is here?\nls -la         # everything, including hidden files, with details\nls -lah        # the same, with human-readable sizes\ncd /path/to/dir   # go to a specific folder\ncd ~           # go to my home folder\ncd ..          # go up one level\ncd -           # go back to the previous folder\n\nwhoami         # my user name\nhostname       # the machine's name\nman ls         # the manual page for a command\nwhich ls       # where a command lives\nhistory        # commands I have run"
      },
      {
        "type": "p",
        "text": "A path that starts with / is absolute. One that doesn't is relative to where you are now. Most beginner mistakes are really \"I am not where I think I am\", so pwd is the command I type most."
      },
      {
        "type": "h2",
        "text": "Looking at files"
      },
      {
        "type": "code",
        "code": "cat file.txt          # print the whole file\nless file.txt         # page through a large file (q to quit)\nhead -n 20 file.txt   # first 20 lines (10 if you leave out -n)\ntail -n 50 file.txt   # last 50 lines\ntail -f file.txt      # watch a file as it grows\nfile file.txt         # what kind of file is it?\nstat file.txt         # detailed metadata\nwc -l file.txt        # count lines"
      },
      {
        "type": "p",
        "text": "cat is fine for short files. For anything long, less is better, because it doesn't flood the terminal."
      },
      {
        "type": "h2",
        "text": "Creating, moving and deleting"
      },
      {
        "type": "code",
        "code": "touch notes.txt            # create an empty file\nmkdir projects             # create a folder\nmkdir -p a/b/c             # create nested folders in one go\ncp notes.txt backup.txt    # copy a file\ncp -r projects /backup/    # copy a folder (needs -r)\nmv old.txt new.txt         # move, or rename\nrm notes.txt               # delete a file\nrm -i notes.txt            # ask before deleting\nrm -r projects/            # delete a folder and everything in it\nrmdir empty_folder         # remove an empty folder\n\ntree -L 2                  # folder tree, two levels deep\nfind /path -name \"*.txt\"   # find files by name\ndu -sh /path               # how big is this folder?"
      },
      {
        "type": "p",
        "text": "The most important thing here: rm has no recycle bin. What it deletes is gone. rm -rf is worse, because it forces the delete without asking. I check the path before pressing Enter, especially with -r."
      },
      {
        "type": "h2",
        "text": "Searching and processing text"
      },
      {
        "type": "code",
        "code": "grep \"text\" file.txt      # lines that contain 'text'\ngrep -i \"text\" file.txt   # ignore upper and lower case\ngrep -n \"text\" file.txt   # show line numbers\ngrep -v \"text\" file.txt   # lines that do NOT match\ngrep -c \"text\" file.txt   # count matching lines\ngrep -r \"text\" /path/     # search a whole folder\n\nsort file.txt              # sort lines alphabetically\nsort -r file.txt           # reverse order\nsort file.txt | uniq -c    # count how often each line appears\ncut -d: -f1 /etc/passwd    # first field of each line (here: user names)\necho hello | tr 'a-z' 'A-Z'   # turn lowercase into uppercase"
      },
      {
        "type": "p",
        "text": "uniq only removes duplicates that sit next to each other, which is why the sheet pairs it with sort first."
      },
      {
        "type": "h2",
        "text": "Redirection and pipes"
      },
      {
        "type": "p",
        "text": "Redirection sends a command's output to a file. A pipe sends it straight into another command. Each command does one small thing, and pipes let me chain small things into something bigger. This is the idea I find most useful so far."
      },
      {
        "type": "code",
        "code": "command > file.txt       # write output to a file (overwrites it)\ncommand >> file.txt      # append to the file instead\ncommand 2>/dev/null      # throw away error messages\ncommand | tee file.txt   # save to a file and still see the output\ncommand1 | command2      # use one command's output as the next one's input"
      },
      {
        "type": "h2",
        "text": "Users and permissions"
      },
      {
        "type": "code",
        "code": "id                  # my user ID and groups\ngroups              # which groups I belong to\nls -l file.txt\n-rw-r--r-- 1 susmito susmito 120 Dec 17 10:00 file.txt"
      },
      {
        "type": "p",
        "text": "The first column of ls -l holds the permissions. Read it in four parts: the first character is the file type (- is a regular file, d is a directory). The next three are what the owner may do, the next three what the group may do, and the last three what everyone else may do. r is read, w is write, x is execute. So rw-r--r-- means: the owner can read and write, everyone else can only read."
      },
      {
        "type": "code",
        "code": "chmod 755 file.sh        # numeric: 4 = read, 2 = write, 1 = execute, added up (rwxr-xr-x)\nchmod u+x file.sh        # symbolic: let the owner execute it\nchown user:group file.txt   # change owner and group\numask 022                # default permissions for new files\n\nsudo command             # run one command as the superuser\nsu username              # switch to another user\nsudo adduser username    # create a user\nsudo deluser username    # delete a user\ncat /etc/passwd          # all user accounts\ncat /etc/group           # all groups"
      },
      {
        "type": "p",
        "text": "I got a good lesson in how accounts really work from deluser, which I wrote about in my first troubleshooting post."
      },
      {
        "type": "h2",
        "text": "Installing software on Ubuntu"
      },
      {
        "type": "code",
        "code": "sudo apt update               # refresh the package list\nsudo apt upgrade              # upgrade installed packages\nsudo apt install <package>    # install\nsudo apt remove <package>     # remove\nsudo apt purge <package>      # remove, including its config files\napt search <package>          # search\napt list --installed          # what is installed"
      },
      {
        "type": "p",
        "text": "Run update first, so the list is current, then install."
      },
      {
        "type": "h2",
        "text": "Archiving and compression"
      },
      {
        "type": "code",
        "code": "tar -czf archive.tar.gz /path/   # create a compressed archive\ntar -tzf archive.tar.gz          # list what is inside\ntar -xzf archive.tar.gz          # extract it\ngzip file.txt                    # compress a file\ngunzip file.txt.gz               # decompress it\nzip archive.zip file1 file2      # make a zip\nunzip archive.zip                # extract a zip\nrsync -avz /source/ /destination/   # sync folders"
      },
      {
        "type": "h2",
        "text": "Editing in Vim"
      },
      {
        "type": "p",
        "text": "Vim has modes, which is the part that surprises everyone. In normal mode your keys are commands. In insert mode they type text. Esc takes you back to normal mode."
      },
      {
        "type": "code",
        "code": "vim file.txt\n\ni          # insert mode: start typing\nEsc        # back to normal mode\n:w         # save\n:wq        # save and quit\n:q!        # quit without saving\n/word      # search\n:42        # go to line 42"
      },
      {
        "type": "p",
        "text": "If you ever get stuck in Vim: press Esc, then type :q! and Enter. That quits without saving."
      }
    ],
    learned: [
      "Most commands do one small thing. The power comes from combining them with pipes.",
      "ls -l is worth reading closely, because the permissions are all in its first column.",
      "rm has no recycle bin, so check the path before pressing Enter."
    ],
    references: [
      {
        "title": "Learn Linux on the Command Line (Full 8-Hour Hands-On Course) (YouTube)",
        "url": "https://youtu.be/t8ImptcC0zk"
      },
      {
        "title": "Linux Command Line Cheat Sheet (KubeCraft), the cheat sheet I'm learning from",
        "url": "https://linuxcommandlinesheet.netlify.app/"
      }
    ],
  },
  {
    slug: "linux-command-line-processes-networking-tmux",
    title: "Linux command line, part 2: processes, services, networking, SSH and tmux",
    date: "2026-12-20",
    category: "Technical",
    summary: "The second half of my Linux course: what I understand well (processes, tmux), what is only half clear (systemd, SSH), and how I set up my terminal.",
    body: [
      {
        "type": "p",
        "text": "This is the second half of my Linux course. I've tried to be honest about which parts I understand well and which I don't yet, because that is more useful than a tidy list of commands. The first part is in the post about Linux basics."
      },
      {
        "type": "h2",
        "text": "Processes: the part I understand well"
      },
      {
        "type": "p",
        "text": "A process is a running program. Most of this section is about seeing processes and stopping them. It is also exactly what got in my way when I tried to delete a user in my first troubleshooting post: testuser still had processes running."
      },
      {
        "type": "code",
        "code": "ps aux            # list all running processes\ntop               # live view of processes\nhtop              # a friendlier live view\npstree            # processes as a tree\n\nkill <PID>        # ask a process to stop (graceful)\nkill -9 <PID>     # force it to stop\nkillall name      # stop every process with this name\npkill -f \"pattern\"   # stop processes that match a pattern\n\ncommand &         # run in the background\nnohup command &   # keep it running after I log out\njobs              # list background jobs\nfg %1             # bring job 1 to the foreground\nbg %1             # resume a paused job in the background"
      },
      {
        "type": "p",
        "text": "The order I follow: look first with ps aux, try kill, and use kill -9 only when a normal kill is ignored. -9 gives the process no chance to clean up."
      },
      {
        "type": "h2",
        "text": "systemd and services: the part I need more work on"
      },
      {
        "type": "p",
        "text": "systemd manages the services on a Linux system, such as web servers and background programs. I understand the commands, but not yet the full picture of how services, targets and logs fit together, so this is where my next practice should go."
      },
      {
        "type": "code",
        "code": "systemctl status <service>        # is it running?\nsudo systemctl start <service>    # start it now\nsudo systemctl stop <service>     # stop it now\nsudo systemctl restart <service>  # stop and start\nsudo systemctl enable <service>   # start it automatically at boot\nsudo systemctl disable <service>  # don't start it at boot\n\njournalctl -u <service>           # logs for one service\njournalctl -f                     # watch the system logs live"
      },
      {
        "type": "p",
        "text": "One distinction I want to keep straight: start and stop act now, while enable and disable decide what happens at boot. They are independent."
      },
      {
        "type": "h2",
        "text": "Networking: a little"
      },
      {
        "type": "code",
        "code": "ip addr                # network interfaces and IP addresses\nip route               # the routing table\nping google.com        # is the network reachable?\nping -c 4 hostname     # send exactly four packets\ncurl https://example.com        # fetch a URL and print it\ncurl -O https://example.com/file   # download a file\nwget https://example.com/file      # download a file (another tool)\nss -tuln               # listening TCP and UDP ports\ncat /etc/hosts         # local name-to-address overrides"
      },
      {
        "type": "p",
        "text": "In ss -tuln the letters mean: t for TCP, u for UDP, l for listening sockets only, n for numbers instead of names. netstat does a similar job, but it is the older tool."
      },
      {
        "type": "h2",
        "text": "SSH: the confusing one"
      },
      {
        "type": "code",
        "code": "ssh user@server                 # connect to a remote machine\nssh-keygen -t ed25519           # create a key pair\nssh-copy-id user@server         # put my public key on the server\nscp file.txt user@server:/path/ # copy a file to the server\nscp user@server:/path/file.txt ./   # copy a file from the server"
      },
      {
        "type": "p",
        "text": "SSH confused me because I'm on WSL, and I didn't have an SSH server to connect to. The commands above all assume there is a server on the other end, so without one they felt abstract. Later I learned about the OpenSSH server, the software that lets a machine accept SSH connections. That is how I can practise networking, SSH and tmux."
      },
      {
        "type": "p",
        "text": "The idea behind the key commands: ssh-keygen makes two files, a private key that stays with me and a public key that I can share. ssh-copy-id puts the public key on the server, and after that the server can recognise me without a password."
      },
      {
        "type": "h2",
        "text": "tmux"
      },
      {
        "type": "p",
        "text": "tmux keeps terminal sessions alive. If I detach from a session, whatever was running inside it keeps running, and I can come back later. It also splits one terminal window into panes."
      },
      {
        "type": "code",
        "code": "tmux                      # start a session\ntmux new -s name          # start a named session\ntmux ls                   # list sessions\ntmux attach -t name       # reconnect to a session\ntmux kill-session -t name # end a session\n\nCtrl+b then d             # detach (the session keeps running)\nCtrl+b then \"             # split the pane horizontally\nCtrl+b then %             # split the pane vertically\nCtrl+b then arrow keys    # move between panes"
      },
      {
        "type": "h2",
        "text": "Making the terminal mine: dotfiles, .bashrc and Starship"
      },
      {
        "type": "p",
        "text": "Dotfiles are configuration files whose names start with a dot, so they stay hidden unless you run ls -la. The most important one for me is .bashrc, which Bash reads every time it starts an interactive shell. That is the place for aliases and for changing the prompt."
      },
      {
        "type": "code",
        "code": "ls -la ~                 # hidden files show up here, including .bashrc\nsource ~/.bashrc         # reload it without restarting the terminal\n\n# an example of the kind of line that goes in .bashrc:\nalias ll='ls -lah'"
      },
      {
        "type": "p",
        "text": "Starship is a prompt that works in many shells. It is installed separately and switched on with one line at the end of .bashrc. Its settings live in a file called starship.toml."
      },
      {
        "type": "code",
        "code": "# at the end of ~/.bashrc\neval \"$(starship init bash)\"\n\n# settings file\n~/.config/starship.toml"
      }
    ],
    authorNote: "I finished the Linux course, but finishing is not the same as mastering. Processes and tmux made sense quickly. systemd and SSH are only half clear, and I would rather say so than list them as learned.",
    learned: [
      "Processes make sense to me now. systemd doesn't yet, so that is where my next practice goes.",
      "SSH is hard to understand without a server to connect to. An OpenSSH server gives me something to practise on.",
      "A tmux session keeps running after I detach, which is useful for anything long-running."
    ],
    references: [
      {
        "title": "Linux course (YouTube)",
        "url": "https://youtu.be/t8ImptcC0zk"
      },
      {
        "title": "Linux Command Line Cheat Sheet (KubeCraft), the cheat sheet I'm learning from",
        "url": "https://linuxcommandlinesheet.netlify.app/"
      }
    ],
  },
];

export function sortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

// "No. 001" is the order of publication, oldest first.
export function issueNumber(post: Post) {
  const asc = [...posts].sort((a, b) => a.date.localeCompare(b.date));
  const n = asc.findIndex((p) => p.slug === post.slug) + 1;
  return `No. ${String(n).padStart(3, "0")}`;
}

export function readingMinutes(post: Post) {
  const text = post.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : ""))
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
