/* =============================================================
   YOUR CONTENT LIVES HERE.
   Edit text, swap photo paths, add projects. You should rarely
   need to touch index.html, css/style.css or js/main.js.

   PHOTOS
   - Put image files in the images/ folder and list their path below.
   - If a path doesn't exist yet, the site shows a labelled
     placeholder with the exact path it expects, so you always
     know where to drop the file.
   - A photo can be a plain path:      "images/hero/car.jpg"
     or an object with extras:         { src: "images/hero/car.jpg",
                                         alt: "Race car on track",
                                         caption: "Our 2025 car",
                                         position: "center 30%" }
     (position = which part of the photo stays visible when cropped)

   COLORS
   Each project/section can use one of:
   "navy", "slate", "steel", "sky", "charcoal"
   ============================================================= */

window.SITE = {
  meta: {
    title: "Mustafa Saleh | Mechanical Engineer | Northeastern University",
    description:
      "Portfolio of Mustafa Saleh, a mechanical engineer graduating from Northeastern University in May 2027. SolidWorks (CSWP), FEA, test fixture design, enclosure sealing, and prototyping across electric race car systems, semiconductor R&D, and chemical process equipment.",
  },

  name: "Mustafa Saleh",
  email: "saleh.m@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/mustafa-saleh-3b60a1256/",
  github: "", // optional, e.g. "https://github.com/yourname"
  phone: "", // optional. Leave blank if you'd rather not publish it.
  resume: "resume/Mustafa-Saleh-Resume.pdf", // put your PDF at this path

  /* ---------- HERO (top of page) ---------- */
  hero: {
    headline: "Mustafa Saleh",
    title: "Mechanical engineer. Northeastern University, class of 2027.",
    status: "Graduating May 2027 \u00B7 Open to full-time mechanical engineering roles",
    images: [
      { src: "images/projects/flexible-connector/01.jpg", alt: "Pneumatic test fixture cycling a flexible electrical connector", color: "navy" },
      { src: "images/projects/motor-cooling/01.jpg", alt: "Water cooling system installed on the electric race car", color: "steel" },
      { src: "images/projects/robot-arm-repeatability/01.jpg", alt: "3D printed robot arm with a three-indicator measurement fixture", color: "slate" },
    ],
  },

  /* ---------- ABOUT ---------- */
  about: {
    title: "About me",
    portrait: { src: "images/about/portrait.jpg", alt: "Mustafa Saleh smiling with arms crossed in the Northeastern Electric Racing workshop, wearing a team jacket in front of a wall of tools", position: "50% 30%" },
    paragraphs: [
      "I got into engineering by building with my hands: sketching on paper, modeling, and trying my ideas out in real life. I still start every project that way, and being a mechanical engineer lets me do that every day.",
      "I taught myself SolidWorks, 3D printer calibration, and simulation. I've led projects and recruiting for Northeastern Electric Racing, the student team that designs and builds an electric Formula-style race car. I also coordinate mentors for the American Society of Mechanical Engineers (ASME).",
      "I'm looking for a full-time mechanical engineering role. I'm most interested in robotics, but I'd consider any industry that needs careful design and testing.",
    ],

    skillsTitle: "What I work with",
    skills: [
      {
        title: "Design and CAD",
        color: "navy",
        items: ["SolidWorks", "SolidWorks PDM", "Onshape", "Engineering drawings", "GD&T", "AutoCAD (waterjet files)", "Sheet metal design", "Enclosure and sealing design", "Engineering change orders"],
      },
      {
        title: "Analysis",
        color: "steel",
        items: ["FEA and simulation", "COMSOL comparison", "Fluids and heat transfer", "Heat exchanger testing", "Statistics and ANOVA", "Weight budgeting", "MATLAB", "Grafana"],
      },
      {
        title: "Manufacturing",
        color: "slate",
        items: ["FDM and SLA 3D printing", "CNC routing", "Waterjet and laser cutting", "CAM", "Hand and machine shop tools", "Rapid prototyping", "Vendor and machine shop quotes"],
      },
      {
        title: "Electronics and controls",
        color: "sky",
        items: ["LabVIEW", "NI CompactDAQ", "Arduino", "Basic PLC programming", "Thermocouples and sensors", "Soldering", "Circuit analysis", "Test benches"],
      },
      {
        title: "Working with people",
        color: "charcoal",
        items: ["Project leadership", "Design reviews", "Company-wide presentations", "Cross-functional collaboration", "Confluence documentation", "Mentoring"],
      },
      {
        title: "Certifications",
        color: "navy",
        items: ["CSWA", "CSWP", "CSWA Simulation", "CSWA Additive Manufacturing"],
      },
    ],

    offDutyTitle: "Off the clock",
    offDutyText:
      "I play whatever sport my friends pick up (frisbee and basketball are favorites, and I captained my high school track team). I also cook, usually something I've never made before.",
    offDutyPhotos: [],
  },

  /* ---------- PROJECTS ---------- */
  projectsSection: {
    title: "Projects",
    intro: "Click a project for its requirements, my role, and the results.",
  },

  /* featured: true  -> big row in "Featured projects"
     featured: false -> small card in "More projects"
     The order here is the order on the page. */
  projects: [
    {
      id: "capstone-flame-impact-tester",
      featured: true,
      title: "Capstone: Automated Flame and Impact Tester",
      context: "BETA Technologies \u00B7 Senior capstone",
      date: "July 2026 to present",
      color: "steel",
      summary:
        "A team of five is building an automated rig that applies flame and impact at the same time to test aerospace battery materials. I lead the electronics, controls, and a custom load sensor.",
      sections: [
              {
                      "title": "The problem",
                      "paragraphs": [
                              "BETA Technologies builds all-electric aircraft. Their batteries are packed in divider materials that stop thermal runaway, where one overheating cell ignites the cells next to it.",
                              "BETA sponsored our team of five senior mechanical engineers to automate testing of these materials. Our rig applies flame and mechanical impact at once. The goal is testing that is faster, more repeatable, and safer than the current manual setup. We manage a $15,000 budget."
                      ]
              },
              {
                      "title": "Requirements",
                      "items": [
                              "Move test coupons along three axes with ±1 mm accuracy across a 6 in × 6 in testing area",
                              "Apply controlled flame with an oxy-acetylene torch",
                              "Apply 2,200 to 2,600 N of force and a 300 N·s impulse with a pneumatic cylinder",
                              "Measure cold-side temperature, torch temperatures, applied force, and pressures",
                              "Run motion control, data acquisition, and test sequences from one LabVIEW interface",
                              "Complete at least eight tests per day within facility and safety limits"
                      ]
              },
              {
                      "title": "My role: electronics and controls",
                      "paragraphs": [
                              "I design the system that senses, moves, and controls the rig:"
                      ],
                      "items": [
                              "Data acquisition: an NI CompactDAQ reads Type K thermocouples and the pressure sensors on the impact cylinder and torches",
                              "Operator interface: a LabVIEW program that moves the gantry, monitors sensors, and runs test sequences",
                              "Motion: Teknic integrated stepper motors with built-in encoders and closed-loop control",
                              "Controllers: I select and assemble the controllers that link the flame, impact, gantry, and CNC systems"
                      ]
              },
              {
                      "title": "Where it stands",
                      "paragraphs": [
                              "I'm testing the electronics before full integration. A dedicated test board lets me check sensor communication, data acquisition, and motor control.",
                              "I'm also developing a load sensor that measures dynamic impact with little noise or oscillation. Our academic advisor, who has published research on strain gauge load sensors, guides this work. The sensor will sit in a lightweight aluminum mounting shell that we calibrate in our advisor's lab."
                      ]
              }
      ],
      tags: ["LabVIEW", "NI cDAQ", "Strain gauge load sensor", "Closed-loop motion control", "Pneumatics", "Data acquisition", "Team of 5"],
      images: [
        { src: "images/projects/capstone-flame-impact-tester/01.jpg", alt: "Automated flame and impact tester running a test, with the torch flame on a test coupon inside the aluminum T-slot frame", caption: "The rig mid-test: torch flame on a coupon, impact cylinder overhead", position: "center 55%" },
        { src: "images/projects/capstone-flame-impact-tester/02.jpg", alt: "Open control cabinet with NI cDAQ, strain gauge amplifier, ClearCore controller, relays, DIN rail terminals and power supplies", caption: "Control cabinet I assembled: NI cDAQ, load cell amplifier, ClearCore motion controller, relays and power supplies" },
      ],
    },
    {
      id: "motor-cooling",
      featured: false,
      title: "FSAE Motor Cooling System",
      context: "Northeastern Electric Racing",
      date: "July 2025 to June 2026",
      color: "navy",
      summary:
        "A water-to-air cooling system for the race car's motor and motor controller. Sized from heat exchanger test data, it weighs 14% less than the previous design and fit a $600 budget.",
      sections: [
              {
                      "title": "The goal",
                      "paragraphs": [
                              "Improve the motor cooling system of our electric race car before the Formula Hybrid + Electric and Formula SAE (FSAE) competitions. As motor cooling lead, I handled the research, design, manufacturing, and testing for the motor and motor controller."
                      ]
              },
              {
                      "title": "Requirements",
                      "items": [
                              "Keep the motor and motor controller under 60°C at a 90°C ambient temperature",
                              "Keep system weight under 16 lb, and reduce it by 10% if possible",
                              "Characterize the cooling components' performance",
                              "Improve reliability through better packaging, tube routing, and component selection",
                              "Stay within a $600 budget"
                      ]
              },
              {
                      "title": "The design",
                      "paragraphs": [
                              "The system is a water-to-air heat exchanger. Pumps move coolant through radiators, and fans cool the radiators.",
                              "To size the components, I researched and characterized:"
                      ],
                      "items": [
                              "Typical ambient driving temperatures",
                              "The maximum temperatures the motor and motor controller can reach",
                              "The power drawn by the pumps and fans",
                              "The pressure loss through the loop",
                              "The efficiency of our current heat exchangers"
                      ]
              },
              {
                      "title": "Testing the heat exchangers",
                      "paragraphs": [
                              "I built a test bench from a water heater, two thermocouples wired to an Arduino, and different radiator and fan combinations.",
                              "The goal was to find each configuration's UA, its overall heat transfer coefficient. UA shows whether we can shed as much heat as the motor and motor controller produce at a given temperature difference.",
                              "Each run heated a water bath at a known power until the temperatures reached steady state. I repeated the run for each fan and radiator configuration."
                      ]
              },
              {
                      "title": "Results",
                      "items": [
                              "The system weighs 14% less than the previous design, beating the 10% target",
                              "I measured the UA of several fan and radiator combinations with a steady-state test bench"
                      ]
              }
      ],
      tags: ["Heat transfer", "Test bench design", "Arduino", "Thermocouples", "Fluids", "Thermal design"],
      images: [
        { src: "images/projects/motor-cooling/01.jpg", alt: "Cooling system installed on the race car chassis", caption: "Cooling system installed on the car" },
        { src: "images/projects/motor-cooling/02.jpg", alt: "CAD of the cooling loop in the race car chassis", caption: "Cooling system in the chassis CAD" },
        { src: "images/projects/motor-cooling/03.jpg", alt: "Heat exchanger test bench with water heater, thermocouples and Arduino", caption: "Heat exchanger test bench: water bath, thermocouples, and Arduino" },
        { src: "images/projects/motor-cooling/04.jpg", alt: "Top view of the race car with the cooling loop installed", caption: "Top view of the installed cooling loop" },
      ],
    },
    {
      id: "electrical-integration",
      featured: false,
      title: "FSAE Electrical Integration",
      context: "Northeastern Electric Racing",
      date: "July 2026 to present",
      color: "slate",
      summary:
        "Waterproof, accessible enclosures for the race car's low and high voltage electronics. They let electrical and firmware teams debug quickly and pass technical inspection.",
      sections: [
              {
                      "title": "The problem",
                      "paragraphs": [
                              "After the FSAE 2026 competition, our car kept having reliability problems. Many came from electrical issues, either where electrical and mechanical systems met or where critical components were hard to reach. Some problems kept the car from passing technical inspection, so it could not compete.",
                              "The team created a new role so an upperclassman engineer could own these projects. I took it, and I now work with more than 10 project leads across the powertrain and electronics teams."
                      ]
              },
              {
                      "title": "What I'm building",
                      "paragraphs": [
                              "Enclosures and interfaces for the car's electronics:"
                      ],
                      "items": [
                              "Low Voltage Box (LV Box): the car's “motherboard.” It runs the car through the Vehicle Control Unit (VCU) and handles communication. Engineers work on it often, so it must be accessible and waterproof",
                              "Tractive System Interface Panel (TSIP): the high voltage counterpart. It links the motor controller, accumulator, and low voltage systems, and it must be waterproof. Its outer face must stay accessible because it holds the energy meter, the voltage measuring points, and the Master Switch Disconnect (MSD)",
                              "Smaller parts: the Tractive System Status Indicator (TSSI), Big Red Buttons (BRBs), Mechanical Sensing Boards (MSBs), and the brake light. Each must be waterproof and hold its sensor or board securely"
                      ]
              },
              {
                      "title": "Goals",
                      "items": [
                              "Give electrical engineers and firmware developers an environment where they can easily install and debug their work",
                              "Pass every electrical inspection at competition",
                              "Waterproof every enclosure to at least IP66",
                              "Make the design modular and robust enough to reuse year to year",
                              "Favor reliability and maintenance over complexity"
                      ]
              },
              {
                      "title": "Fixing the sealing",
                      "paragraphs": [
                              "Our old enclosures used a glued-on RTV gasket. I replaced it with a properly engineered seal:"
                      ],
                      "items": [
                              "Researched O-ring and flat gasket types",
                              "Built a bolt spacing calculator to stop water getting in where the lid flexes between bolts",
                              "Tested gasket thickness, hardness, and form factor to see how well each seals"
                      ]
              },
              {
                      "title": "Current focus",
                      "paragraphs": [
                              "The TSIP and LV Box enclosures."
                      ]
              }
      ],
      tags: ["IP66 sealing", "Gasket design", "O-rings", "Enclosure design", "Design calculators", "Reliability"],
      images: [
        { src: "images/projects/electrical-integration/01.jpg", alt: "CAD of electrical enclosures mounted in the race car chassis", caption: "Electrical enclosures integrated into the chassis (CAD)" },
        { src: "images/projects/electrical-integration/03.jpg", alt: "CAD of the Tractive System Interface Panel enclosure with HV connectors", caption: "Tractive System Interface Panel (TSIP) enclosure" },
        { src: "images/projects/electrical-integration/04.jpg", alt: "Front face of the TSIP with energy meter, measuring points and master switch disconnect", caption: "TSIP outer face: accessible measuring points and Master Switch Disconnect" },
        { src: "images/projects/electrical-integration/02.jpg", alt: "3D printed enclosure lids and O-rings laid out for gasket testing", caption: "Gasket and lid test pieces" },
      ],
    },
    {
      id: "flexible-connector",
      featured: false,
      title: "Flexible Electrical Connector",
      context: "ASMPT NEXX R&D co-op",
      date: "January to August 2025",
      color: "steel",
      note: "Because of the nature of this co-op, I can only share limited details.",
      summary:
        "A flexible electrical connector designed for about 50,000 cycles in a corrosive environment, tested on a pneumatic fixture I built and programmed.",
      sections: [
              {
                      "title": "The goal",
                      "paragraphs": [
                              "This was the main project of my first co-op at ASMPT NEXX. I designed an electrical connector built for the conditions inside the company's tools."
                      ]
              },
              {
                      "title": "Requirements",
                      "items": [
                              "Last about 50,000 cycles",
                              "Survive a corrosive environment",
                              "Minimize metal particulates",
                              "Fit within a tight area",
                              "Tolerate some misalignment in the horizontal plane"
                      ]
              },
              {
                      "title": "Research and design",
                      "paragraphs": [
                              "I researched metals such as aluminum and copper alloys. The metal had to balance conductivity and hardness, flex repeatedly without breaking, and meet the other constraints."
                      ],
                      "items": [
                              "Built proofs of concept from off-the-shelf McMaster parts and 3D printed parts",
                              "Used SolidWorks and FEA to estimate the connector's lifespan",
                              "Finalized a design and requested quotes from local machine shops by phone and with drawings",
                              "Ordered the part through Xometry"
                      ]
              },
              {
                      "title": "Testing",
                      "paragraphs": [
                              "I built a test fixture from T-slot framing and a pneumatic cylinder. It recreates the force on the connectors so I could estimate their wear. I wrote PLC code to run the cylinder in a repeating cycle."
                      ]
              },
              {
                      "title": "Outcome",
                      "paragraphs": [
                              "My co-op ended before the team chose the final design for the tool. The research, testing, and design I did gave the team a strong starting point for further iteration."
                      ]
              }
      ],
      tags: ["SolidWorks", "FEA", "Material selection", "3D printing", "PLC", "Pneumatics"],
      images: [
        { src: "images/projects/flexible-connector/01.jpg", alt: "T-slot test fixture with a pneumatic cylinder cycling two copper connectors", caption: "Test fixture: T-slot frame with a pneumatic cylinder cycling the connectors" },
      ],
    },
    {
      id: "robot-arm-repeatability",
      featured: false,
      title: "Robot Arm Repeatability Test",
      context: "Measurement and Analysis class",
      color: "navy",
      summary:
        "An ISO 9283 repeatability test of a 3D printed robot arm carrying 0 g, 228 g, and 456 g payloads, measured with a custom three-indicator fixture.",
      sections: [
              {
                      "title": "The experiment",
                      "paragraphs": [
                              "For my Measurement and Analysis class, our group designed its own experiment. We chose robotic arms, since one group member owned a 3D printed arm.",
                              "I proposed a positional repeatability test. The data could help compensate for pathing and controls when the robot carries a load."
                      ]
              },
              {
                      "title": "How I ran it",
                      "items": [
                              "Designed a measurement fixture in SolidWorks that holds three digital dial indicators and gives the arm a probe. Each indicator aligns with one axis to limit cross-axis interference",
                              "Programmed the arm to return repeatedly to a fixed target position",
                              "Attached payloads of 0 g, 228 g, and 456 g to the arm's furthest member to simulate an end-effector tool",
                              "Followed ISO 9283 and collected 90 measurements, 30 for each payload"
                      ]
              },
              {
                      "title": "Analysis",
                      "paragraphs": [
                              "I calculated positional deviations, radial distances from the mean position, and overall repeatability. I also built frequency distributions and ran a single-factor ANOVA to test the link between payload mass and positioning."
                      ]
              },
              {
                      "title": "Findings",
                      "items": [
                              "Repeatability got worse as payload increased, but not in a straight line",
                              "The X axis stayed comparatively stable",
                              "The ANOVA confirmed a significant relationship between payload and repeatability",
                              "The vertical axis is the arm's main limitation"
                      ]
              },
              {
                      "title": "Possible improvements",
                      "items": [
                              "Tighten the fasteners in the gearbox and stepper motors",
                              "Develop control algorithms that compensate for payload",
                              "Reduce weight or add torque in the joint under the highest load"
                      ]
              }
      ],
      tags: ["SolidWorks", "ISO 9283", "ANOVA", "Instrumentation", "Experiment design", "Robotics"],
      images: [
        { src: "images/projects/robot-arm-repeatability/01.jpg", alt: "3D printed robot arm reaching toward a three dial indicator measurement fixture", caption: "The 3D printed arm with the three-indicator measurement fixture" },
      ],
    },
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: {
    title: "Experience",
    intro: "Two co-ops: one in semiconductor R&D, one at a chemical processing startup.",
    items: [
      {
        org: "SiTration",
        role: "Mechanical Engineering co-op",
        dates: "Jan to Jun 2026",
        place: "Watertown, MA",
        color: "slate",
        text: "Sustainable mining and chemical processing startup. I designed and tested hardware with chemical and process engineers and maintained the machine shop.",
        highlights: [
          { big: "$15K vs $85K", label: "mining deployment equipment, designed in-house instead of contractor quotes" },
          { big: "1 ft \u00D7 1 ft", label: "largest plated copper sheets the team had extracted, using my scraper tool" },
        ],
        bullets: [
          "Led testing of scaled-down prototypes that informed a proprietary flow path now in development",
          "Compared test data against COMSOL simulations to check predicted versus measured results",
          "Built in-house tools that sped up research for chemists and process engineers",
        ],
      },
      {
        org: "ASMPT NEXX",
        role: "Panel R&D Mechanical Engineering co-op",
        dates: "Jan to Aug 2025",
        place: "Billerica, MA",
        color: "steel",
        text: "Semiconductor equipment R&D. I supported a new proprietary tool and owned a connector fatigue-life project from research through testing.",
        highlights: [
          { big: "50,000", label: "cycle life target for a flexible connector in a corrosive environment" },
          { big: "Company-wide", label: "presentation of my final co-op project" },
        ],
        bullets: [
          "Designed, quoted, and tested a connector using FEA, vendor quotes, and a pneumatic fixture I programmed",
          "Maintained existing tools through ECO documentation and engineering drawings in SolidWorks PDM",
        ],
        projectLink: { label: "Read the connector project", id: "flexible-connector" },
      },
    ],
  },

  /* ---------- EXTRA SECTIONS (optional) ----------
     Add as many as you like. They appear between Experience and Contact.
     type "cards":   a grid of items, each with an optional photo, text and link
     type "gallery": a wall of photos that open in a viewer when clicked
     See README.md ("Add a new section") for copy-paste examples. */
  extraSections: [],

  /* ---------- CONTACT ---------- */
  contact: {
    title: "Contact",
    text: "I graduate in May 2027 and am looking for full-time mechanical engineering roles. Email is the fastest way to reach me.",
  },
};
