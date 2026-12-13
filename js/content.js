/*
  All text on the website lives in this file.
  Every piece of text has an English (en) and a German (de) version.
  To change something, edit it here; index.html and main.js don't need to change.
*/

const CONTENT = {
  meta: {
    name: "Muhammad Sufyan Raza",
    shortName: "Sufyan",
    email: "msufyanraza.26@gmail.com",
    location: { en: "Ingolstadt, Germany", de: "Ingolstadt, Deutschland" },
    links: {
      linkedin: "https://www.linkedin.com/in/muhammadsufyanraza/",
      youtube: "https://www.youtube.com/@sufyanraza5273",
      hackaday: "https://hackaday.io/projects/hacker/1127842"
    }
  },

  ui: {
    nav: {
      about: { en: "About", de: "Über mich" },
      experience: { en: "Experience", de: "Erfahrung" },
      projects: { en: "Projects", de: "Projekte" },
      skills: { en: "Skills", de: "Kenntnisse" },
      education: { en: "Education", de: "Ausbildung" },
      contact: { en: "Contact", de: "Kontakt" }
    },
    // The line decoded on the UART channel in the hero
    uartGreeting: { en: "Hi, I'm Sufyan", de: "Hallo, ich bin Sufyan" },
    traceCaption: {
      en: "Captured on the UART line. Below it: SPI clock, a J1939 frame on CAN, and I²C data.",
      de: "Mitgeschnitten auf der UART-Leitung. Darunter: SPI-Takt, ein J1939-Frame auf CAN und I²C-Daten."
    },
    role: { en: "Embedded Software Developer", de: "Embedded Software Developer" },
    emailMe: { en: "Email me", de: "E-Mail schreiben" },
    linkedin: { en: "LinkedIn", de: "LinkedIn" },
    showAll: { en: "Show all {n} points", de: "Alle {n} Punkte anzeigen" },
    showLess: { en: "Show fewer", de: "Weniger anzeigen" },
    readMore: { en: "Read the details", de: "Details lesen" },
    close: { en: "Close", de: "Schließen" },
    featured: { en: "Selected work", de: "Ausgewählte Arbeiten" },
    moreBuilds: { en: "Earlier builds", de: "Frühere Projekte" },
    moreBuildsNote: {
      en: "Hardware projects from my student years. Photos and write-ups are on Hackaday.",
      de: "Hardwareprojekte aus dem Studium. Fotos und Beschreibungen gibt es auf Hackaday."
    },
    onHackaday: { en: "View on Hackaday", de: "Auf Hackaday ansehen" },
    watchVideo: { en: "Demo video", de: "Demovideo" },
    thesis: { en: "Thesis", de: "Abschlussarbeit" },
    certifications: { en: "Certifications", de: "Zertifikate" },
    languages: { en: "Languages", de: "Sprachen" },
    activities: { en: "Achievements", de: "Auszeichnungen und Engagement" },
    footer: { en: "Ingolstadt, Germany", de: "Ingolstadt, Deutschland" }
  },

  hero: {
    intro: {
      en: "I write firmware for microcontrollers that have to work every time: ECU software running on more than 1,000 John Deere vehicles, motor control on TI C2000, and peripheral drivers on STM32.",
      de: "Ich entwickle Firmware für Mikrocontroller, die jedes Mal zuverlässig funktionieren muss: Steuergerätesoftware in über 1.000 John-Deere-Fahrzeugen, Motorsteuerung auf TI C2000 und Peripherietreiber für STM32."
    }
  },

  about: [
    {
      en: "I'm an embedded software developer in Ingolstadt with more than five years of C and C++ on real hardware. I studied Electronics Engineering at IIEE in Karachi, built bare-metal products and RTOS drivers in Pakistan, and came to Germany in 2020 for an MSc in Applied Computer Science at TH Deggendorf.",
      de: "Ich bin Embedded-Softwareentwickler in Ingolstadt und arbeite seit über fünf Jahren mit C und C++ direkt an der Hardware. Ich habe Electronics Engineering am IIEE in Karachi studiert, in Pakistan Bare-Metal-Produkte und RTOS-Treiber entwickelt und bin 2020 für den Master in Angewandter Informatik an der TH Deggendorf nach Deutschland gekommen."
    },
    {
      en: "Since then I've worked on motor-control firmware as an intern at Texas Instruments, and on agricultural and automotive ECUs at ALTEN for John Deere and Volkswagen: porting to Infineon AURIX, J1939 and UDS diagnostics, and CAPL-based test setups in CANoe.",
      de: "Seitdem habe ich als Praktikant bei Texas Instruments an Motorsteuerungs-Firmware gearbeitet und bei ALTEN an Steuergeräten für Landtechnik und Automotive, für John Deere und Volkswagen: Portierung auf Infineon AURIX, Diagnose nach J1939 und UDS sowie CAPL-basierte Testumgebungen in CANoe."
    },
    {
      en: "The part of the job I like most is when the datasheet, the oscilloscope and the code finally agree.",
      de: "Am liebsten mag ich den Moment, in dem Datenblatt, Oszilloskop und Code endlich übereinstimmen."
    }
  ],

  experience: [
    {
      role: { en: "Embedded Software Developer", de: "Embedded Software Developer" },
      company: "ALTEN GmbH",
      place: "Ingolstadt",
      dates: { en: "Apr 2023 – present", de: "Apr. 2023 – heute" },
      context: {
        en: "Projects for John Deere (agricultural ECUs on Infineon AURIX) and Volkswagen (data processing and validation).",
        de: "Projekte für John Deere (Landtechnik-Steuergeräte auf Infineon AURIX) und Volkswagen (Datenverarbeitung und Validierung)."
      },
      points: [
        {
          en: "Ported and integrated the Front Loader Controller (FLC) firmware onto Infineon AURIX TC36x (TriCore), adapting the architecture to the real-time constraints of the new platform. The software runs on more than 1,000 vehicles.",
          de: "Portierung und Integration der Firmware des Frontlader-Steuergeräts (FLC) auf Infineon AURIX TC36x (TriCore) inklusive Anpassung der Architektur an die Echtzeitanforderungen der neuen Plattform. Die Software läuft in über 1.000 Fahrzeugen."
        },
        {
          en: "Merged the hydraulics (HYDR) and FLC control functions into one ECU architecture, cutting communication overhead between controllers by about 20%.",
          de: "Zusammenführung der Hydraulik- (HYDR) und FLC-Funktionen in eine gemeinsame Steuergerätearchitektur; der Kommunikationsaufwand zwischen den Steuergeräten sank um rund 20 %."
        },
        {
          en: "Designed and implemented diagnostic functions to J1939, then migrated them to UDS (ISO 14229).",
          de: "Entwurf und Umsetzung von Diagnosefunktionen nach J1939 und anschließende Migration auf UDS (ISO 14229)."
        },
        {
          en: "Added features to the diagnostic debug console that cut debugging and issue-triage time by 25–30%.",
          de: "Erweiterung der Diagnose-Debugkonsole, wodurch Fehlersuche und -analyse 25–30 % schneller wurden."
        },
        {
          en: "Built CAPL-based software-in-the-loop simulations in Vector CANoe/CANalyzer: IMU controller, display (VI/VT protocol), Dynamic Weighing System and RTP feature tests, and valve calibration.",
          de: "Aufbau CAPL-basierter Software-in-the-Loop-Simulationen in Vector CANoe/CANalyzer: IMU-Steuergerät, Display (VI/VT-Protokoll), Tests für Dynamic Weighing System und RTP sowie Ventilkalibrierung."
        },
        {
          en: "Used a BeagleBone-based micro-HIL rig to feed simulated pressure-sensor and other sensor signals into the ECU.",
          de: "Einsatz eines BeagleBone-basierten Micro-HIL-Aufbaus, um simulierte Drucksensor- und weitere Sensorsignale in das Steuergerät einzuspeisen."
        },
        {
          en: "Implemented control of new actuators driven by CAN messages from an external controller, and enabled controller security and CAN bridging.",
          de: "Ansteuerung neuer Aktoren auf Basis von CAN-Botschaften eines externen Steuergeräts sowie Aktivierung von Controller-Security und CAN-Bridging."
        },
        {
          en: "Reduced compiler and static-analysis warnings across the C/C++ codebase by more than 80%.",
          de: "Reduzierung der Compiler- und Static-Analysis-Warnungen in der C/C++-Codebasis um über 80 %."
        },
        {
          en: "For Volkswagen: wrote Python scripts to validate generated navigation commands and pipelines to synchronise multi-camera datasets, making training-data processing 35–40% faster. Post-processing with ADTF.",
          de: "Für Volkswagen: Python-Skripte zur Validierung generierter Navigationsbefehle und Pipelines zur Synchronisierung von Multikamera-Datensätzen; die Aufbereitung der Trainingsdaten wurde dadurch 35–40 % schneller. Nachverarbeitung mit ADTF."
        }
      ]
    },
    {
      role: { en: "Application Engineering Intern", de: "Praktikant Application Engineering" },
      company: "Texas Instruments",
      place: "Freising",
      dates: { en: "Jan 2022 – Jul 2022", de: "Jan. 2022 – Juli 2022" },
      points: [
        {
          en: "Ported and optimised motor-control firmware across TI C2000 devices (F28003x, F2837xD) behind a clean hardware abstraction.",
          de: "Portierung und Optimierung von Motorsteuerungs-Firmware zwischen TI-C2000-Bausteinen (F28003x, F2837xD) mit sauberer Hardwareabstraktion."
        },
        {
          en: "Implemented CAN FD on the F28003x: up to 4× the data throughput and about 30% less bus load.",
          de: "Implementierung von CAN FD auf dem F28003x: bis zu vierfacher Datendurchsatz und rund 30 % weniger Buslast."
        },
        {
          en: "Integrated a delta-sigma ADC with the F2837xD for high-resolution signal acquisition in motor monitoring.",
          de: "Integration eines Delta-Sigma-ADCs mit dem F2837xD für hochauflösende Signalerfassung in der Motorüberwachung."
        },
        {
          en: "Configured and validated ADC, PWM, SPI and CAN peripherals for real-time motor control.",
          de: "Konfiguration und Validierung der Peripherie (ADC, PWM, SPI, CAN) für die Echtzeit-Motorsteuerung."
        },
        {
          en: "Supported the customer Kärcher in debugging FOC-based BLDC motor-control firmware at high electrical frequencies.",
          de: "Technischer Support für den Kunden Kärcher beim Debugging FOC-basierter BLDC-Motorsteuerungs-Firmware bei hohen elektrischen Frequenzen."
        }
      ]
    },
    {
      role: { en: "Software Development Engineer", de: "Software Development Engineer" },
      company: "Mentor Graphics, Siemens",
      place: "Lahore",
      dates: { en: "Dec 2019 – Mar 2020", de: "Dez. 2019 – März 2020" },
      points: [
        {
          en: "Worked in the Board Support Package team on Nucleus RTOS v4.0: real-time scheduling, task management and system integration.",
          de: "Mitarbeit im Board-Support-Package-Team mit Nucleus RTOS v4.0: Echtzeit-Scheduling, Task-Management und Systemintegration."
        },
        {
          en: "Wrote low-level UART, I²C and SPI drivers for STM32 microcontrollers.",
          de: "Entwicklung von Low-Level-Treibern (UART, I²C, SPI) für STM32-Mikrocontroller."
        },
        {
          en: "Built an attendance-tracking application on the Nucleus RTOS APIs.",
          de: "Entwicklung einer Anwendung zur Anwesenheitserfassung auf Basis der Nucleus-RTOS-APIs."
        },
        {
          en: "Tracked down a customer-reported I²C driver bug with a logic analyzer.",
          de: "Analyse eines vom Kunden gemeldeten I²C-Treiberfehlers mit dem Logikanalysator."
        }
      ]
    },
    {
      role: { en: "Embedded Systems Engineer", de: "Embedded Systems Engineer" },
      company: "Systems Integration",
      place: "Karachi",
      dates: { en: "Feb 2019 – Dec 2019", de: "Feb. 2019 – Dez. 2019" },
      points: [
        {
          en: "Wrote bare-metal firmware for AVR-based products: SPI, USART and I²C networks driving daisy-chained shift registers, RTCs, LED matrices, IR remotes, GSM modules and sensors.",
          de: "Bare-Metal-Firmware für AVR-basierte Produkte: SPI, USART und I²C-Netzwerke zur Ansteuerung von kaskadierten Schieberegistern, RTCs, LED-Matrizen, IR-Fernbedienungen, GSM-Modulen und Sensoren."
        },
        {
          en: "Wrote a custom bootloader that flashes the controller from EEPROM.",
          de: "Entwicklung eines eigenen Bootloaders, der den Controller aus dem EEPROM flasht."
        },
        {
          en: "Calibrated and validated analog and digital sensors for better signal accuracy and stability.",
          de: "Kalibrierung und Validierung analoger und digitaler Sensoren für genauere und stabilere Signale."
        },
        {
          en: "Built C# desktop tools for data visualisation and hardware configuration.",
          de: "Entwicklung von C#-Desktop-Tools zur Datenvisualisierung und Hardwarekonfiguration."
        }
      ]
    },
    {
      role: { en: "Intern", de: "Praktikant" },
      company: "Cheetal Tech",
      place: "Karachi",
      dates: { en: "Sep 2017 – Dec 2017", de: "Sep. 2017 – Dez. 2017" },
      points: [
        {
          en: "Built a TCP echo server in C on Fedora Linux running on a Raspberry Pi.",
          de: "Entwicklung eines TCP-Echo-Servers in C unter Fedora Linux auf einem Raspberry Pi."
        },
        {
          en: "Worked with RS485 Modbus communication.",
          de: "Arbeit mit RS485-Modbus-Kommunikation."
        }
      ]
    }
  ],

  featured: [
    {
      id: "scheduler",
      channel: 1,
      title: { en: "Preemptive task scheduler from scratch", de: "Präemptiver Task-Scheduler ohne RTOS" },
      platform: "STM32F407, ARM Cortex-M4, bare metal",
      summary: {
        en: "A round-robin preemptive scheduler written without any RTOS, to see exactly what happens on every context switch.",
        de: "Ein präemptiver Round-Robin-Scheduler ohne RTOS, um genau zu verstehen, was bei jedem Kontextwechsel passiert."
      },
      tags: ["C", "ARM Cortex-M4", "PendSV", "SysTick", "MSP/PSP"],
      details: [
        {
          en: "Each task, plus an idle task, gets its own stack region carved out of SRAM.",
          de: "Jeder Task und zusätzlich ein Idle-Task erhält einen eigenen Stackbereich im SRAM."
        },
        {
          en: "Initial stack frames are built by hand so the core enters each task as if returning from an exception. Tasks run on the PSP, the kernel on the MSP.",
          de: "Die initialen Stack-Frames werden von Hand aufgebaut, sodass der Kern jeden Task wie bei der Rückkehr aus einer Exception betritt. Tasks laufen auf dem PSP, der Kernel auf dem MSP."
        },
        {
          en: "SysTick drives the tick counter and unblocks delayed tasks. The context switch runs in PendSV at the lowest priority, so it never preempts time-critical interrupts.",
          de: "SysTick treibt den Tick-Zähler und gibt verzögerte Tasks frei. Der Kontextwechsel läuft im PendSV mit niedrigster Priorität und unterbricht dadurch nie zeitkritische Interrupts."
        },
        {
          en: "task_delay() blocks voluntarily and switches context immediately instead of busy-waiting.",
          de: "task_delay() blockiert freiwillig und wechselt sofort den Kontext, statt aktiv zu warten."
        },
        {
          en: "A register-level GPIO driver lets four tasks blink LEDs at different periods as visible proof that scheduling works.",
          de: "Ein GPIO-Treiber auf Registerebene lässt vier Tasks LEDs mit unterschiedlichen Perioden blinken, als sichtbarer Nachweis für das Scheduling."
        },
        {
          en: "MemManage, BusFault, UsageFault and HardFault handlers are enabled as safety nets.",
          de: "MemManage-, BusFault-, UsageFault- und HardFault-Handler sind als Sicherheitsnetz aktiviert."
        }
      ]
    },
    {
      id: "ids",
      channel: 2,
      title: { en: "Intrusion detection for industrial networks", de: "Angriffserkennung für Industrienetzwerke" },
      platform: { en: "Master's thesis, TH Deggendorf, 2023", de: "Masterarbeit, TH Deggendorf, 2023" },
      summary: {
        en: "Extending AlphaWatch, an intrusion detection system in production use, so it recognises new attack types on SCADA networks.",
        de: "Erweiterung von AlphaWatch, einem produktiv eingesetzten Intrusion-Detection-System, um neue Angriffsarten in SCADA-Netzwerken zu erkennen."
      },
      tags: ["Snort", "Scapy", "Wireshark", "Modbus TCP", "Python"],
      thesisTitle: {
        en: "Definition of new alert types and metrics to be created by an intrusion detection system for improving forensic analysis",
        de: "Definition von neuen Alarmtypen und Metriken, die von einem Intrusion Detection System zur Verbesserung der forensischen Analyse erzeugt werden"
      },
      details: [
        {
          en: "Built whitelist rules from clean, anomaly-free traffic, then tested them against datasets containing specific attack scenarios.",
          de: "Erstellung von Whitelist-Regeln aus sauberem, anomaliefreiem Datenverkehr und anschließender Test gegen Datensätze mit gezielten Angriffsszenarien."
        },
        {
          en: "Generated clean and malicious packets with Scapy because public datasets didn't cover the cases needed, analysed traffic in Wireshark, and used Snort as the detection engine.",
          de: "Erzeugung sauberer und schädlicher Pakete mit Scapy, da öffentliche Datensätze die benötigten Fälle nicht abdeckten; Analyse in Wireshark, Snort als Erkennungs-Engine."
        },
        {
          en: "Wrote detection rules for Modbus TCP (the main focus), SSH, TCP-flag and BGP attacks. Python generated the rule sets and shell scripts automated the test-and-refine loop.",
          de: "Erkennungsregeln für Angriffe auf Modbus TCP (Schwerpunkt), SSH, TCP-Flags und BGP. Python erzeugte die Regelsätze, Shell-Skripte automatisierten den Zyklus aus Testen und Verfeinern."
        },
        {
          en: "New attack types were detected with fewer false positives and high accuracy on TCP and Modbus; SSH was slightly lower.",
          de: "Neue Angriffsarten wurden mit weniger Fehlalarmen und hoher Genauigkeit bei TCP und Modbus erkannt; bei SSH etwas geringer."
        },
        {
          en: "Proposed a concept for correlating and merging alerts, since floods produce more alerts than an analyst can handle.",
          de: "Konzept zur Korrelation und Zusammenführung von Alarmen, da Flooding-Angriffe mehr Alarme erzeugen, als ein Analyst bearbeiten kann."
        }
      ]
    },
    {
      id: "ecc",
      channel: 3,
      title: { en: "Elliptic-curve key exchange through a Linux driver", de: "Elliptische-Kurven-Schlüsselaustausch über einen Linux-Treiber" },
      platform: { en: "Linux device driver, CryptoCore accelerator", de: "Linux-Gerätetreiber, CryptoCore-Beschleuniger" },
      summary: {
        en: "Hardware-accelerated ECC Diffie-Hellman: I extended the driver with the curve arithmetic and wrote the user-space program that runs the exchange.",
        de: "Hardwarebeschleunigter ECC-Diffie-Hellman: Ich habe den Treiber um die Kurvenarithmetik erweitert und das User-Space-Programm für den Austausch geschrieben."
      },
      tags: ["C", "Linux kernel", "ECC GF(p)", "SageMath"],
      details: [
        {
          en: "Added ECC functions over GF(p) to the driver: Montgomery transformation, affine-to-Jacobian conversion, point doubling and point addition, and the conversions back.",
          de: "Erweiterung des Treibers um ECC-Funktionen über GF(p): Montgomery-Transformation, Umrechnung von affinen in Jacobi-Koordinaten, Punktverdopplung und Punktaddition sowie die Rücktransformationen."
        },
        {
          en: "Jacobian projective coordinates avoid costly modular inversions, so only one back-transformation is needed at the end.",
          de: "Projektive Jacobi-Koordinaten vermeiden aufwendige modulare Inversionen; am Ende ist nur eine einzige Rücktransformation nötig."
        },
        {
          en: "A user-space application runs the complete key exchange through the driver.",
          de: "Eine User-Space-Anwendung führt den kompletten Schlüsselaustausch über den Treiber durch."
        },
        {
          en: "Results were checked against SageMath, and timing was benchmarked with the real-time library (-lrt) across precision widths.",
          de: "Die Ergebnisse wurden mit SageMath überprüft und die Laufzeiten mit der Real-Time-Library (-lrt) für verschiedene Genauigkeiten gemessen."
        }
      ]
    },
    {
      id: "pathplanning",
      channel: 4,
      title: { en: "Camera-guided path planning for two robots", de: "Kamerabasierte Pfadplanung für zwei Roboter" },
      platform: { en: "Bachelor's final-year project, IIEE, 2018", de: "Bachelor-Abschlussprojekt, IIEE, 2018" },
      summary: {
        en: "A roof-mounted camera maps the floor, plans a path for each robot and corrects their course while they drive.",
        de: "Eine Deckenkamera erfasst den Boden, plant für jeden Roboter einen Pfad und korrigiert den Kurs während der Fahrt."
      },
      tags: ["ROS", "OpenCV", "A*", "MPU6050", "Encoders"],
      video: "n3JZdu7Vqkg",
      hackaday: "https://hackaday.io/project/177752-image-processing-based-path-planning-and-tracking",
      details: [
        {
          en: "Obstacles are found by differencing against a reference image. Black-and-white tags on each robot give its position and heading without colour processing.",
          de: "Hindernisse werden per Differenzbild gegenüber einem Referenzbild erkannt. Schwarz-weiße Markierungen auf den Robotern liefern Position und Ausrichtung ohne Farbverarbeitung."
        },
        {
          en: "The image is grid-averaged, thresholded and inflated around obstacles. A* (4-connected, Manhattan heuristic, priority-queue open list) then plans each path, and the shorter one runs first.",
          de: "Das Bild wird gerastert, gemittelt, binarisiert und um Hindernisse herum vergrößert. Anschließend plant A* (4er-Nachbarschaft, Manhattan-Heuristik, Priority Queue als Open List) jeden Pfad; der kürzere wird zuerst gefahren."
        },
        {
          en: "Encoder DC motors drive the straight segments while an MPU6050 gyro holds the heading. After each 90° turn the camera corrects the accumulated drift.",
          de: "DC-Motoren mit Encodern fahren die geraden Abschnitte, ein MPU6050-Gyroskop hält die Richtung. Nach jeder 90°-Drehung korrigiert die Kamera die aufgelaufene Drift."
        },
        {
          en: "An ultrasonic sensor catches moving obstacles, stops the robot and triggers a re-plan.",
          de: "Ein Ultraschallsensor erkennt bewegliche Hindernisse, stoppt den Roboter und löst eine Neuplanung aus."
        }
      ]
    }
  ],

  builds: [
    {
      title: { en: "Tetris with a wireless Android controller", de: "Tetris mit kabellosem Android-Controller" },
      text: {
        en: "16×8 LED matrix driven directly by an ATmega2560, phone as controller over Bluetooth. No libraries.",
        de: "16×8-LED-Matrix direkt am ATmega2560, Smartphone als Controller über Bluetooth. Ohne Bibliotheken."
      },
      url: "https://hackaday.io/project/177747-tetris-with-wireless-android-controller"
    },
    {
      title: { en: "6-DOF robotic arm", de: "Roboterarm mit 6 Freiheitsgraden" },
      text: {
        en: "Inverse kinematics solved in MATLAB and turned into a servo-angle lookup table that runs on an Arduino.",
        de: "Inverse Kinematik in MATLAB gelöst und als Lookup-Tabelle für Servowinkel auf einem Arduino umgesetzt."
      },
      url: "https://hackaday.io/project/177746-6-dof-robotic-arm"
    },
    {
      title: { en: "Line following robot", de: "Linienfolgender Roboter" },
      text: {
        en: "Arduino Mega, an IR sensor strip and differential PWM steering through an H-bridge.",
        de: "Arduino Mega, IR-Sensorleiste und Differenziallenkung per PWM über eine H-Brücke."
      },
      url: "https://hackaday.io/project/177749-line-following-robot"
    },
    {
      title: { en: "Rotating LED display", de: "Rotierendes LED-Display" },
      text: {
        en: "An ATtiny spinning on a motor; timer interrupts draw text in the air by persistence of vision.",
        de: "Ein ATtiny dreht sich auf einem Motor; Timer-Interrupts zeichnen Text in die Luft (Persistence of Vision)."
      },
      url: "https://hackaday.io/project/177739-rotating-leds-display"
    },
    {
      title: { en: "Matrix scrolling display", de: "Laufschrift-Matrix" },
      text: {
        en: "Speech captured by an Android app scrolls across a 16×8 LED matrix in real time over Bluetooth.",
        de: "Sprache, die eine Android-App erfasst, läuft per Bluetooth in Echtzeit über eine 16×8-LED-Matrix."
      },
      url: "https://hackaday.io/project/177740-matrix-scrolling-display"
    },
    {
      title: { en: "Shoot the spaceships", de: "Shoot the Spaceships" },
      text: {
        en: "LCD game on an ATmega328p with the display driver written straight from the datasheet.",
        de: "LCD-Spiel auf einem ATmega328p, der Displaytreiber direkt nach Datenblatt geschrieben."
      },
      url: "https://hackaday.io/project/177742-shoot-the-spaceships"
    },
    {
      title: { en: "LCD typewriter", de: "LCD-Schreibmaschine" },
      text: {
        en: "Pick letters with a potentiometer read through the ADC, confirm with a button.",
        de: "Buchstaben per Potentiometer über den ADC auswählen und mit einem Taster bestätigen."
      },
      url: "https://hackaday.io/project/177738-lcd-typewriter"
    },
    {
      title: { en: "LED matrix display", de: "LED-Matrix-Anzeige" },
      text: {
        en: "100 hand-soldered LEDs, column-multiplexed at 1 ms per column for a flicker-free A to Z.",
        de: "100 handgelötete LEDs, spaltenweise mit 1 ms pro Spalte gemultiplext für ein flimmerfreies A bis Z."
      },
      url: "https://hackaday.io/project/177615-led-matrix-display"
    },
    {
      title: { en: "Snake game", de: "Snake-Spiel" },
      text: {
        en: "Python and pygame, with movement, collision and growth logic written from scratch.",
        de: "Python und pygame, Bewegung, Kollision und Wachstum selbst programmiert."
      },
      url: "https://hackaday.io/project/177765-snake-game"
    }
  ],

  skills: [
    {
      group: { en: "Languages", de: "Programmiersprachen" },
      items: "C, Embedded C, C++, Python, CAPL, C#, Shell, ARM/AVR/8086 Assembly, Rust"
    },
    {
      group: { en: "Microcontrollers", de: "Mikrocontroller" },
      items: "STM32 (Cortex-M4), Infineon AURIX TC3xx, TI C2000, AVR (ATmega, ATtiny), ESP32/ESP8266, Raspberry Pi, BeagleBone"
    },
    {
      group: { en: "Operating systems", de: "Betriebssysteme" },
      items: { en: "Bare metal, FreeRTOS, Zephyr, Nucleus RTOS, TI-RTOS, Embedded Linux", de: "Bare Metal, FreeRTOS, Zephyr, Nucleus RTOS, TI-RTOS, Embedded Linux" }
    },
    {
      group: { en: "Buses and protocols", de: "Busse und Protokolle" },
      items: "CAN, CAN FD, J1939, UDS, OBD, SPI, I²C, UART, RS485/Modbus, Ethernet, MQTT, Bluetooth"
    },
    {
      group: { en: "Test and validation", de: "Test und Validierung" },
      items: { en: "Vector CANoe/CANalyzer, CAPL, SIL, HIL, Python test automation, Jenkins", de: "Vector CANoe/CANalyzer, CAPL, SIL, HIL, Python-Testautomatisierung, Jenkins" }
    },
    {
      group: { en: "Debugging", de: "Debugging" },
      items: { en: "JTAG/SWD, J-Link, ST-Link, OpenOCD, GDB, logic analyzer, oscilloscope", de: "JTAG/SWD, J-Link, ST-Link, OpenOCD, GDB, Logikanalysator, Oszilloskop" }
    },
    {
      group: { en: "Build", de: "Build" },
      items: { en: "GNU Arm toolchain, CMake, Make, Kconfig, Device Tree, West, linker scripts", de: "GNU-Arm-Toolchain, CMake, Make, Kconfig, Device Tree, West, Linkerskripte" }
    },
    {
      group: { en: "Ways of working", de: "Arbeitsweise" },
      items: { en: "Git, Jira, Scrum, static analysis, modular firmware architecture, state machines", de: "Git, Jira, Scrum, statische Codeanalyse, modulare Firmware-Architektur, Zustandsautomaten" }
    }
  ],

  education: [
    {
      degree: { en: "MSc Applied Computer Science (Embedded Systems)", de: "M.Sc. Angewandte Informatik (Embedded Systems)" },
      school: { en: "Deggendorf Institute of Technology (TH Deggendorf)", de: "Technische Hochschule Deggendorf" },
      dates: { en: "Oct 2020 – Mar 2023", de: "Okt. 2020 – März 2023" },
      thesisRef: "ids"
    },
    {
      degree: { en: "BE Electronics Engineering (Industrial Electronics)", de: "B.E. Electronics Engineering (Industrieelektronik)" },
      school: { en: "Institute of Industrial Electronics Engineering (IIEE), Karachi", de: "Institute of Industrial Electronics Engineering (IIEE), Karachi" },
      dates: { en: "Jan 2015 – Dec 2018", de: "Jan. 2015 – Dez. 2018" },
      thesisRef: "pathplanning",
      thesisLabel: { en: "Final-year project", de: "Abschlussprojekt" }
    }
  ],

  certifications: [
    { en: "Zephyr RTOS Fundamentals, IOMICO", de: "Zephyr RTOS Fundamentals, IOMICO" },
    { en: "Zephyr RTOS Intermediate, IOMICO (in progress)", de: "Zephyr RTOS Intermediate, IOMICO (laufend)" },
    { en: "AUTOSAR Architecture, Udemy", de: "AUTOSAR-Architektur, Udemy" },
    { en: "AUTOSAR Diagnostics: DEM, DCM, OBD, UDS, Udemy", de: "AUTOSAR-Diagnose: DEM, DCM, OBD, UDS, Udemy" },
    { en: "Embedded Systems Programming on ARM Cortex-M3/M4 (STM32), Udemy", de: "Embedded-Programmierung auf ARM Cortex-M3/M4 (STM32), Udemy" }
  ],

  languages: [
    { name: { en: "English", de: "Englisch" }, level: "C2" },
    { name: { en: "German", de: "Deutsch" }, level: "B2" },
    { name: { en: "Urdu", de: "Urdu" }, level: { en: "Native", de: "Muttersprache" } }
  ],

  activities: [
    { en: "3rd place, SUPARCO World Space Week, 2018", de: "3. Platz, SUPARCO World Space Week, 2018" },
    { en: "General Secretary, IEEE Student Branch at IIEE, 2016–2018", de: "Generalsekretär, IEEE Student Branch am IIEE, 2016–2018" }
  ],

  contact: {
    text: {
      en: "I'm open to embedded and firmware roles in Germany. Email is the quickest way to reach me.",
      de: "Ich bin offen für Stellen in der Embedded- und Firmware-Entwicklung in Deutschland. Am schnellsten erreichen Sie mich per E-Mail."
    }
  }
};
