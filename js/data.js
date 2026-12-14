/* ==========================================================
   SITE CONTENT — edit everything here.
   Lines marked  // EDIT  are placeholders: replace them with
   your real details before publishing.
   Projects are edited in the Google Sheet "Portfolio_projects" (see below), not here.
   ========================================================== */

const PROFILE = {
  name: "Ritushwar Neupane",
  honorific: "",                                     // optional title before the name, e.g. "Er."
  role: { text: "Co-Founder of", org: "Dhruva Tech", url: "https://www.facebook.com/share/1DtHJoEzNj/" },
  field: "Electronics, Communication and Information Engineer",
  avatar: "images/profile-avatar.jpg",               // round photo on the home page (square crop)
  initials: "RN",
  title: "Electronics, Communication & Information Engineer",
  headline: "Engineer focusing on <em>robotic systems</em> and electronics design",
  status: "Open to collab",
  intro: [
    "I'm an Electronics, Communication and Information Engineer who builds robots from the copper up: I design the circuits, lay out the boards, write the firmware and tune the control loops that make machines move.",
    "My work spans embedded systems, PCB design, sensor fusion and robot control with ROS 2, microcontrollers and Raspberry Pi.",
  ],
  heroNote: "Currently exploring autonomous mobile robots and low-power embedded hardware.",
  email: "ritushwarneupane111@gmail.com",
  linkedin: "https://www.linkedin.com/in/ritushwar-neupane",
  github: "https://github.com/ritushwar",
  resume: "#",                                    // EDIT: link to your CV PDF
  location: "Nepal",
  portrait: "images/profile_pics_black.jpg",           // photo on the About page
  aboutText: [
    "I'm Ritushwar Neupane, an Electronics, Communication and Information Engineering student and maker. I like the point where hardware meets software: a sensor signal becomes data, data becomes a decision, and the decision drives a motor.",
    "I've designed motor-driver PCBs, built autonomous rovers on ROS 2, programmed robotic arms with inverse kinematics, and worked on RF and communication systems. I'm looking for roles in robotics, embedded systems and hardware design where I can ship real products.",
  ],
};

const SKILLS_TICKER = [
  "Embedded C/C++", "STM32", "ESP32", "Arduino", "ROS 2", "PCB Design", "KiCad",
  "Altium Designer", "Verilog / FPGA", "Python", "MATLAB / Simulink", "LTspice",
  "PID Control", "Sensor Fusion", "LiDAR & SLAM", "RF & Antennas", "MQTT / IoT", "SolidWorks",
];

/* ----------------------------------------------------------
   PROJECTS are managed in the Google Sheet "Portfolio_projects":
   https://docs.google.com/spreadsheets/d/1N9djcSbpkhqqqlpt6HJEPWkl2RB6TJInNFyGGCZSpMw/edit
   tools/sync_projects.py turns it into js/projects-data.js (see README.md).
   ---------------------------------------------------------- */

/* ----------------------------------------------------------
   PHOTO GALLERY (home page)

   Photos come from two places:

   1. The Google Drive folder "Portfolio_gallery" (recommended for new photos)
      https://drive.google.com/drive/folders/1881GpqpMkeXA9o5RTxXUI3d_kPIRBZn_
      • Drop photos into the folder, then run:  python tools/sync_drive_gallery.py
        (on GitHub Pages this runs automatically, see README.md)
      • The file name becomes the caption: "robocon-finals-2026.jpg" → "Robocon finals 2026"
      • Optional tile size at the end of the name: "techfest-team__big.jpg" (big | wide | tall)
      • New Drive photos appear first. Photos deleted from Drive disappear.

   2. The list below:
      • { driveId, caption, size } sets a custom caption, size and position for a Drive photo
        (the driveId is the long ID in the photo's Drive link).
      • { src, caption, size } adds any other image or .mp4 clip from the site folder.

   size: "big" (2×2), "wide" (2×1), "tall" (1×2); leave out for automatic.
   hide: true keeps a Drive photo out of the gallery (used for the profile picture).
   ---------------------------------------------------------- */
const GALLERY = [
  { driveId: "1uSVJYHgHhQ2MJgj0XwfH5tpErMfoqGS1", caption: "Pitching Dhruva Tech at the U.S.–Nepal Startup Weekend Challenge, February 2026", size: "tall" },
  { driveId: "1KZKrB5rUZx5Wd4O91AaLEJtNrKM5W7UW", caption: "Dhruva Tech founding team on the \u201cMeet the Startups\u201d screen", size: "tall" },
  { driveId: "1oOh3FopUM63mx7CsSWX6gMD3W3g6Q2xg", caption: "At the U.S.–Nepal Startup Weekend Challenge", size: "tall" },
  { driveId: "1KLFnvEMfY9NC2AbP-opqlEkUv9Ohz6Pz", caption: "Team at the UNDP–KOICA GCRU green-jobs project (recycling & upcycling)", size: "big" },
  { driveId: "1K3fgcDD-HJMPmbSKyK61poiXvKC_z_6G", caption: "Hand-built ESP32 + LoRa nodes for the off-grid chat device", size: "tall" },
  { driveId: "1n_HgAh_N2ghHwLpu_qvvjctW2W5S9Ikx", caption: "LoRa chat in action: messages sent with no internet" },
  { src: "images/robotic-arm-ros.mp4", caption: "Robotic arm: ESP32 → ROS 2 → Arduino test" },
  { src: "images/safetronics.jpg", caption: "SafeTronics team at IIT Bombay Techfest 2025", size: "big" },
  { src: "images/waste-segregation.jpg", caption: "Smart waste segregation demo", size: "tall" },
  { src: "images/teen-patti.mp4", caption: "Live YOLOv8 card detection" },
  { src: "images/people-count.mp4", caption: "People counting with SORT tracking" },
  { driveId: "1Ne5f2PYulDaaLQAyaikLQez9iBLwm4mt", caption: "Student workshop session, GCRU project", size: "wide" },
  { driveId: "10QFjZlcsb6DnLPWTTzYpYpPittxBNX0A", hide: true },   // profile_pics_black.jpg is the profile photo, not a gallery photo
];

/* ----------------------------------------------------------
   INSTANT DRIVE UPDATES (optional extra)
   The sync script already keeps the gallery up to date. To make new Drive photos appear
   the moment they're added, with no sync step, add a Google API key here
   (README.md → "Instant updates"). Leave it empty otherwise.
   ---------------------------------------------------------- */
const DRIVE_GALLERY = {
  folderId: "1881GpqpMkeXA9o5RTxXUI3d_kPIRBZn_",
  apiKey: "",
};

const EXPERIENCE = [  // EDIT all entries
  { org: "Robotics Club, Your College", role: "Hardware Lead", place: "Kathmandu, Nepal", date: "2024 – Present", desc: "Lead a team of 12 designing PCBs and drive systems for competition robots." },
  { org: "Embedded Systems Company", role: "Electronics Engineering Intern", place: "Kathmandu, Nepal", date: "Summer 2025", desc: "Designed and tested sensor interface boards; wrote STM32 firmware drivers." },
  { org: "Telecom / ISP Company", role: "Network & RF Intern", place: "Nepal", date: "Summer 2024", desc: "Assisted with RF site surveys, antenna alignment and fibre network testing." },
];

const EDUCATION = [  // EDIT
  { org: "Your University / Institute of Engineering", role: "B.E. in Electronics, Communication & Information Engineering", place: "Nepal", date: "2022 – 2026" },
];

const SKILL_GROUPS = [
  { icon: "⚙", title: "Robotics", items: ["ROS 2", "Nav2", "SLAM", "Kinematics", "PID / Control", "Sensor Fusion"] },
  { icon: "▤", title: "Electronics Design", items: ["KiCad", "Altium", "LTspice", "Power Electronics", "Signal Integrity", "Soldering & Rework"] },
  { icon: "◎", title: "Embedded Systems", items: ["C / C++", "STM32 HAL", "ESP-IDF", "FreeRTOS", "I²C · SPI · UART · CAN"] },
  { icon: "≋", title: "Communication", items: ["RF & Antennas", "SDR / GNU Radio", "LoRa", "DSP", "Networking"] },
  { icon: "◇", title: "Digital & FPGA", items: ["Verilog", "Vivado", "FSM Design", "Logic Analysis"] },
  { icon: "△", title: "Tools", items: ["Python", "MATLAB / Simulink", "SolidWorks", "Git", "Linux", "Oscilloscope & DMM"] },
];

const CERTIFICATIONS = [  // EDIT: add your real certificates and links
  { title: "Introduction to ROS 2", issuer: "Online course", date: "2024", link: "#" },
  { title: "PCB Design with KiCad", issuer: "Online course", date: "2023", link: "#" },
];

const AWARDS = [  // EDIT
  { title: "Top 3, Inter-College Line Follower Competition", desc: "High-speed PID line-following robot.", date: "2024" },
  { title: "Best Hardware Project, Departmental Exhibition", desc: "LoRa environmental monitoring network.", date: "2024" },
];
