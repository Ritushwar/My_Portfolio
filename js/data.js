/* ==========================================================
   SITE CONTENT — edit everything here.
   Lines marked  // EDIT  are placeholders: replace them with
   your real details before publishing.
   To use a real photo for any project, set  image: "images/your-photo.jpg"
   (otherwise a generated blueprint-style illustration is shown).
   ========================================================== */

const PROFILE = {
  name: "Ritushwar Neupane",
  initials: "RN",
  title: "Electronics, Communication & Information Engineer",
  headline: "Engineer focusing on <em>robotic systems</em> and electronics design",
  status: "Open to internships & research roles",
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
  portrait: "",                                   // EDIT: e.g. "images/me.jpg"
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

/* Projects below are taken from github.com/ritushwar. Order = order on the home page. */
const GH = "https://github.com/ritushwar/";

const PROJECTS = [
  {
    id: "food-serving-robot",
    title: "Sophus: Autonomous Food-Serving Robot",
    year: "2026",
    category: "Robotics",
    art: "rover",
    tags: ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Gazebo"],
    role: "Robot software & simulation",
    status: "In progress",
    repo: GH + "ros2_jazzy",
    summary: "A differential-drive service robot for restaurants, built on ROS 2 Jazzy. It maps the café with LiDAR SLAM, localises itself and navigates on its own to deliver food to tables.",
    sections: [
      { h: "Overview", p: "Sophus is my autonomous food-serving robot. I wrote the full robot description in URDF/Xacro, built a custom café world in Gazebo for testing, and brought up mapping, localisation and navigation before moving to the real hardware. The firmware, SLAM and navigation packages are collected in the Autonomous-Food-Serving-Robot-With-Dynamic-Navigation project." },
      { h: "What I built", list: [
        "Robot model (sophus.urdf.xacro) with a LiDAR sensor, motor plugins and a Gazebo ↔ ROS 2 bridge.",
        "A custom restaurant simulation world (ritushwar_cafe.sdf) for repeatable navigation tests.",
        "Mapping with slam_toolbox, localisation with AMCL, and sensor fusion with an EKF (robot_localization).",
        "Autonomous navigation with a tuned Nav2 parameter set, plus launch files for every stage: SLAM, mapping, localisation and navigation.",
        "Joystick teleoperation nodes for manual driving and data collection.",
        "Camera calibration (intrinsics saved as ost.yaml) and a camera publisher node for perception.",
      ]},
      { h: "Learning path", p: "The same workspace has my ROS 2 groundwork: publishers and subscribers, parameters, custom messages and services (RobotStatus.msg, AddTwoInt.srv), launch files and TF2 frame broadcasting." },
    ],
    specs: [["Framework", "ROS 2 Jazzy"], ["Simulation", "Gazebo, custom café world"], ["Navigation", "slam_toolbox, AMCL, EKF, Nav2"], ["Robot model", "URDF / Xacro with LiDAR"]],
  },
  {
    id: "robotic-arm",
    title: "Stepper-Driven Robotic Arm with Closed-Loop Joint Feedback",
    year: "2025–26",
    category: "Robotics",
    image: "images/robotic-arm-ros.mp4",
    art: "arm",
    tags: ["Stepper Motors", "AS5600L", "Kinematics", "ROS 2"],
    role: "Firmware & kinematics",
    repo: GH + "robotic_arm",
    summary: "A robotic arm driven by stepper motors through a CNC shield, with magnetic encoders on each joint for closed-loop position control and a ROS 2 serial bridge.",
    sections: [
      { h: "Overview", p: "I built the arm's firmware up from single-motor tests to coordinated, feedback-controlled joints. I developed it in twelve incremental test programs, each one checking a single hardware or control feature before moving on." },
      { h: "Development steps", list: [
        "Stepper control with AccelStepper: speed and acceleration profiles, then simultaneous moves on two motors.",
        "Position commands over serial, converted from angle to steps.",
        "Joint feedback, first with potentiometers and then with AS5600L 12-bit magnetic encoders over I²C (raw angle → degrees, magnet-strength checks).",
        "Closed-loop control with a deadband so each joint settles on its target angle.",
        "Forward kinematics in Python: the full 4×4 homogeneous transform for a 4-joint arm.",
      ]},
      { h: "ROS 2 integration", p: "The ROS 2 bridge chains two microcontrollers. An ESP32 reads a capacitive touch sensor and streams the value over serial. A ROS 2 reader node publishes it as a topic, and a subscriber node relays it to an Arduino Uno, which drives an output. This is the communication layer for controlling the arm from ROS 2." },
    ],
    specs: [["Actuation", "Stepper motors + CNC shield"], ["Joint sensing", "AS5600L magnetic encoders (I²C)"], ["Controllers", "Arduino Uno, ESP32"], ["Software", "AccelStepper, Python, ROS 2"]],
  },
  {
    id: "lora-p2p-protocol",
    title: "LoRa P2P Protocol & Packet Design with AES and CRC",
    year: "2026",
    category: "Communication",
    art: "packet",
    tags: ["LoRa", "ESP32", "AES-128", "CRC-16"],
    role: "Protocol design & firmware",
    repo: GH + "protocol_and_packet_design_for_lora_p2p",
    summary: "A reliable, encrypted peer-to-peer messaging protocol for LoRa radios on ESP32, with an RTS/CTS handshake, acknowledgements, CRC error detection and AES encryption.",
    sections: [
      { h: "Overview", p: "Raw LoRa gives you a radio link with no addressing, no delivery guarantee and no security. I designed my own protocol layer on top of it so two ESP32 nodes can exchange messages reliably and privately." },
      { h: "Packet design", p: "Every packet is a packed C struct with a header: packet type, flags, sender user/node ID, receiver user/node ID, message ID and payload length, followed by the payload and a 16-bit CRC. Packet types are RTS, CTS, DATA, ACK, RETRY and ERROR." },
      { h: "Protocol features", list: [
        "Finite-state machine that drives an RTS → CTS → DATA → ACK handshake to avoid collisions and confirm delivery.",
        "Addressing so a node accepts only packets meant for it.",
        "CRC-16 with a configurable polynomial for error detection.",
        "AES-128 payload encryption with mbedTLS, with payloads sized to fit AES blocks.",
        "Interrupt-driven receive (DIO0 ISR) and automatic TX/RX mode switching with LED status.",
        "Modular libraries (packet, CRC, encryption, serial I/O, LoRa setup, protocol state), tested one by one.",
      ]},
    ],
    specs: [["MCU", "ESP32 (PlatformIO, Arduino)"], ["Radio", "LoRa (SX127x)"], ["Security", "AES-128 via mbedTLS"], ["Integrity", "CRC-16"]],
  },
  {
    id: "lora-chat",
    title: "Off-Grid LoRa Chat Device with BLE Phone App Link",
    year: "2026",
    category: "Communication",
    art: "wave",
    tags: ["LoRa", "BLE", "ESP32", "JSON"],
    role: "Embedded developer",
    status: "In progress",
    repo: GH + "lora_based_chat_application",
    summary: "Text messaging with no internet or cell coverage: a phone connects to an ESP32 over Bluetooth Low Energy, and the ESP32 relays messages to another device over long-range LoRa.",
    sections: [
      { h: "Overview", p: "Each device pairs with a smartphone over BLE using the Nordic UART Service. Messages typed on the phone are wrapped as JSON, queued, and sent over LoRa with my custom packet protocol. The receiving node pushes them back to its own phone." },
      { h: "Architecture", list: [
        "BLE server (Nordic UART Service) for two-way phone ↔ ESP32 communication.",
        "JSON message handling with ArduinoJson.",
        "Message queue to decouple the BLE and LoRa links.",
        "RTS / CTS / DATA / ACK packet structure with node and user addressing.",
        "Cooperative main loop: LoRa update → BLE update → protocol FSM → app notification.",
      ]},
      { h: "Spin-off", p: "The same BLE stack was reused for a wheelchair command prototype that receives control commands from a phone." },
    ],
    specs: [["MCU", "ESP32"], ["Links", "BLE (NUS) + LoRa"], ["Data format", "JSON (ArduinoJson)"], ["Build", "PlatformIO"]],
  },
  {
    id: "safetronics",
    title: "SafeTronics: Wearable Worker Safety Monitoring System",
    year: "2025",
    category: "Electronics",
    image: "images/safetronics.jpg",
    art: "pulse",
    tags: ["ESP32", "BLE", "PyTorch", "Node.js"],
    role: "AI model & data pipeline (team project)",
    repo: GH + "safetronics",
    summary: "A wearable that monitors each worker's vital signs, detects falls and SOS presses, and uses a neural network to flag health risks on a live dashboard.",
    sections: [
      { h: "Overview", p: "SafeTronics is a team project for industrial worker safety. A wearable ESP32 device streams sensor data over BLE to a Python backend. The backend raises alerts and stores measurements, and a real-time web dashboard shows the status of every worker." },
      { h: "Techfest 2025", p: "Our team exhibited SafeTronics at IIT Bombay's Techfest (22–24 December 2025), demonstrating the sensor-equipped safety helmet prototype live." },
      { h: "System", list: [
        "ESP32 wearable: vital signs (body temperature, pulse rate, SpO₂), an MPU motion sensor for impact and fall detection, and an SOS button.",
        "Python backend: BLE client (bleak) with a thread-safe queue and a processing thread that raises SOS, fall and health alerts.",
        "AI model (my part): a PyTorch neural-network risk classifier with a fitted scaler, plus the dataset, clustering and training notebooks.",
        "Dashboard: Node.js / Express with Socket.io for live updates, and MySQL via Sequelize for workers, measurements, alerts and health history.",
        "Hardware: PCB and 3D-printed enclosure design.",
      ]},
    ],
    specs: [["Wearable", "ESP32 + vital-sign & IMU sensors"], ["Link", "Bluetooth Low Energy"], ["AI", "PyTorch risk classifier"], ["Dashboard", "Node.js, Socket.io, MySQL"]],
  },
  {
    id: "esp32-udp",
    title: "Low-Latency ESP32 UDP Link for Robot Velocity Commands",
    year: "2026",
    category: "Communication",
    art: "wifi",
    tags: ["ESP32", "UDP", "Wi-Fi", "NTP"],
    role: "Embedded networking",
    repo: GH + "udp_protocol_esp32",
    summary: "A set of ESP32 Wi-Fi/UDP tests that build up to streaming binary wheel-velocity packets from a ROS 2 computer to a motor controller with minimal latency.",
    sections: [
      { h: "Overview", p: "A mobile robot needs fast, lightweight commands from its main computer to its motor controller. I chose UDP over Wi-Fi for its low overhead and built the link step by step, testing it on real hardware at each stage." },
      { h: "What it covers", list: [
        "Hardware checks (LED and button) and discovering the receiver's IP address.",
        "Sending and receiving UDP datagrams between ESP32 boards.",
        "Packed binary structs (left and right wheel angular velocity) copied straight from the receive buffer.",
        "NTP time sync and timestamped packets to measure one-way latency.",
        "Connecting the ESP32 to a ROS 2 node.",
      ]},
    ],
    specs: [["MCU", "ESP32"], ["Transport", "UDP over Wi-Fi"], ["Payload", "Packed float struct (ω_left, ω_right)"], ["Timing", "NTP timestamps"]],
  },
  {
    id: "waste-segregation",
    title: "Smart Waste Segregation System",
    year: "2025",
    category: "Electronics",
    image: "images/waste-segregation.jpg",
    art: "circuit",
    tags: ["ESP32", "Sensors", "Stepper", "Servo"],
    role: "Hardware & firmware",
    repo: GH + "waste_segregration",
    summary: "An automatic sorter that detects a piece of waste, measures its moisture and drops it into the dry or wet bin.",
    sections: [
      { h: "Overview", p: "When waste is placed in the chute, a photoelectric sensor detects it. A raindrop sensor then measures moisture through resistance change and classifies the item as dry or wet against a calibrated threshold." },
      { h: "Sorting mechanism", list: [
        "A 28BYJ-48 stepper motor rotates the bin platform to the dry or wet position (angle converted to steps).",
        "A servo motor opens the chute to drop the waste into the selected bin.",
        "A buzzer gives audible feedback, and the stepper coils are de-energised between moves to keep the motor cool.",
        "Each part was tested with its own sketch: IR, object detection, moisture, servo and stepper.",
      ]},
    ],
    specs: [["Controller", "ESP32"], ["Sensors", "Photoelectric, raindrop (moisture)"], ["Actuators", "Stepper (2048 steps/rev), servo"], ["Output", "Buzzer feedback"]],
  },
  {
    id: "vision-detection",
    title: "YOLOv8 Vision: PPE Detection, People & Vehicle Counting",
    year: "2025",
    category: "Vision",
    image: "images/people-count.mp4",
    art: "spectrum",
    tags: ["YOLOv8", "OpenCV", "SORT Tracking", "PyTorch"],
    role: "Computer vision",
    repo: GH + "object_detection",
    summary: "Real-time object detection and tracking pipelines: a custom-trained PPE detector for site safety, plus people and vehicle counters with multi-object tracking.",
    sections: [
      { h: "PPE detection", p: "I trained a YOLOv8 model to detect safety equipment and its absence: hardhats, masks, safety vests, safety cones and people, plus NO-Hardhat, NO-Mask and NO-Safety Vest classes. I evaluated it with precision–recall, F1 curves and confusion matrices." },
      { h: "Counting with tracking", list: [
        "People counter: YOLOv8n detection with SORT tracking gives each person a unique ID and counts them as they cross a line.",
        "Vehicle counter: the same pipeline with a region mask for counting cars on a road.",
        "Webcam inference notebooks for live detection.",
      ]},
      { h: "Why it matters for robots", p: "Perception is what lets a robot act on its surroundings. These pipelines are building blocks for robot vision and tie into the safety-monitoring theme of SafeTronics." },
    ],
    specs: [["Models", "YOLOv8n (pre-trained + custom)"], ["Tracking", "SORT (Kalman filter)"], ["Tools", "Ultralytics, OpenCV, cvzone"], ["Outputs", "PR/F1 curves, confusion matrix"]],
  },
  {
    id: "teen-patti",
    title: "Teen Patti Card Detection & Hand Classification with YOLOv8",
    year: "2025",
    category: "Vision",
    image: "images/teen-patti.mp4",
    art: "spectrum",
    tags: ["YOLOv8", "OpenCV", "cvzone", "Python"],
    role: "Computer vision",
    repo: GH + "teen_patti",
    summary: "A real-time webcam system that recognises playing cards with a custom-trained YOLOv8 model and ranks the three-card Teen Patti hand on screen.",
    sections: [
      { h: "Overview", p: "Teen Patti is a three-card game popular across South Asia. The system watches the table through a webcam, identifies each card's rank and suit, and once three cards are visible it works out the hand and overlays the result live." },
      { h: "Detection", list: [
        "Custom YOLOv8 model trained on Google Colab for 50 epochs on a playing-card dataset (52 rank + suit classes).",
        "Live webcam inference at 640×480, running the model every 4th frame to keep it real time.",
        "Detections above 0.4 confidence are kept, de-duplicated and drawn with cvzone corner boxes and labels.",
      ]},
      { h: "Hand classification", p: "A rule-based Python engine converts card labels into ranks and suits, then ranks the hand from highest to lowest: Trail (three of a kind), Doubly (pure sequence), Run (sequence), Color (flush), Juut (pair) and High Card." },
    ],
    specs: [["Model", "YOLOv8 (custom-trained, 50 epochs)"], ["Input", "Webcam, 640 × 480"], ["Libraries", "Ultralytics, OpenCV, cvzone"], ["Output", "Card labels + hand ranking overlay"]],
  },
  {
    id: "arduino-experiments",
    title: "Hand-Gesture LED Control & Arduino Hardware Experiments",
    year: "2024",
    category: "Electronics",
    image: "images/arduino-circuit.png",
    art: "chip",
    tags: ["Arduino", "MediaPipe", "PySerial", "Tinkercad"],
    role: "Personal learning",
    repo: GH + "Arduino",
    summary: "Hands-on Arduino experiments, including LEDs controlled by hand gestures detected with MediaPipe and sent over serial from Python.",
    sections: [
      { h: "Hand-gesture LED control", p: "MediaPipe tracks hand landmarks from a webcam, Python classifies the hand as open or closed, and PySerial sends the command to an Arduino that switches the LEDs." },
      { h: "Other experiments", list: [
        "Stepper motor direction control with a potentiometer (simulated in Tinkercad first).",
        "Potentiometer analog reading and LED circuits.",
        "Ultrasonic distance measurement and IR sensor basics.",
        "Digital watch and a water-boat controller sketch.",
      ]},
    ],
    specs: [["Board", "Arduino Uno"], ["Vision", "MediaPipe, OpenCV"], ["Link", "PySerial"], ["Simulation", "Tinkercad"]],
  },
];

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
   ---------------------------------------------------------- */
const GALLERY = [
  { driveId: "1KLFnvEMfY9NC2AbP-opqlEkUv9Ohz6Pz", caption: "Team at the UNDP–KOICA GCRU green-jobs project (recycling & upcycling)", size: "big" },
  { driveId: "1K3fgcDD-HJMPmbSKyK61poiXvKC_z_6G", caption: "Hand-built ESP32 + LoRa nodes for the off-grid chat device", size: "tall" },
  { driveId: "1n_HgAh_N2ghHwLpu_qvvjctW2W5S9Ikx", caption: "LoRa chat in action: messages sent with no internet" },
  { src: "images/robotic-arm-ros.mp4", caption: "Robotic arm: ESP32 → ROS 2 → Arduino test" },
  { src: "images/safetronics.jpg", caption: "SafeTronics team at IIT Bombay Techfest 2025", size: "big" },
  { src: "images/waste-segregation.jpg", caption: "Smart waste segregation demo", size: "tall" },
  { src: "images/teen-patti.mp4", caption: "Live YOLOv8 card detection" },
  { src: "images/people-count.mp4", caption: "People counting with SORT tracking" },
  { driveId: "1Ne5f2PYulDaaLQAyaikLQez9iBLwm4mt", caption: "Student workshop session, GCRU project", size: "wide" },
  { src: "images/arduino-circuit.png", caption: "Circuit prototyping in Tinkercad", size: "wide" },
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
