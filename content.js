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
    headline: "Building fast and learning faster.",
    intro:
      "I'm Mustafa, a mechanical engineer finishing my degree at Northeastern University in May 2027. Across two co-ops and our all-electric Formula-style race car, I've tested prototypes, designed enclosures and cooling systems, built test rigs, and cut real costs. I thrive in fast-paced R&D environments, and I'm always trying to learn something new.",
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
    portrait: { src: "images/about/portrait.jpg", alt: "Portrait of Mustafa Saleh" },
    paragraphs: [
      "I'm a mechanical engineering student at Northeastern University, and I'm happiest when I'm creating: scribbling rough shapes on paper, building fully modeled assemblies, or watching an idea come off a 3D printer. Working through a hard problem and landing on a solution that holds up is what pulled me toward mechanical design.",
      "I've worked in fast-paced environments like semiconductor R&D, a chemical-process startup, and Northeastern's electric racing team, and I learn quickly by doing. I taught myself SolidWorks, 3D printer calibration, and simulation along the way, and I hold CSWA and CSWP certifications. I also lead: I'm a project and recruitment lead on the racing team and ASME's mentor coordinator.",
      "I'm looking for full-time work with real impact. Robotics has always captivated me, and I think it will shape society in a big way. I'm also curious about other industries and enjoy testing where my skills fit.",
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
    offDutyPhotos: [
      { src: "images/about/snapshot-1.jpg", caption: "Frisbee with friends" },
      { src: "images/about/snapshot-2.jpg", caption: "Something new in the kitchen" },
      { src: "images/about/snapshot-3.jpg", caption: "Add your own caption" },
    ],
  },

  /* ---------- PROJECTS ---------- */
  projectsSection: {
    title: "Featured projects",
    intro: "Each project is a story: the problem, what I built, and what I learned. Click any project for the full write-up and more photos.",
    moreTitle: "More projects",
    moreIntro: "Swipe or use the arrows. Click a box to open its page.",
  },

  /* featured: true  -> big row in "Featured projects"
     featured: false -> small card in "More projects"
     The order here is the order on the page. */
  projects: [
    {
      id: "motor-cooling",
      featured: true,
      title: "FSAE Motor Cooling System",
      context: "Northeastern Electric Racing",
      date: "July 2025 to June 2026",
      color: "navy",
      summary:
        "A water-to-air cooling system for our electric race car's motor and motor controller, sized from heat exchanger test data, 14% lighter than the previous iteration, on a $600 budget.",
      details: [
        "The goal of this project was to improve the motor cooling system of our F1 style electric race car in preparation for the Formula Hybrid + Electric and Formula SAE competitions. As motor cooling lead for this car's design cycle, I was responsible for the research, design, manufacturing, and testing of the cooling system for our motor and motor controller.",
        "The design is a water-to-air heat exchanger: pumps move coolant through radiators cooled by fans. To size the components properly, I researched and characterized several aspects of the system and our driving conditions, including typical ambient driving temperatures, the maximum temperatures the motor and motor controller can experience, the power drawn by the pumps and fans, the pressure loss through the loop, and how efficient our current heat exchangers are.",
        "To characterize the heat exchangers, I built a test bench from a water heater, two thermocouples connected to an Arduino, and different combinations of radiators and fans. The goal was to derive each configuration's \"UA,\" or overall heat transfer coefficient, which shows whether we can dissipate enough heat to match what the motor and motor controller generate at a given temperature difference. Each run heated a water bath with a known power until the temperatures reached steady state, and I repeated the test with different fan and radiator configurations.",
        "The resulting water-cooled system weighs 14% less than the previous iteration, beating our 10% weight-reduction target.",
      ],
      lists: [
        {
          title: "Goals and requirements",
          items: [
            "Keep the motor and motor controller under 60\u00B0C at an ambient temperature of 90\u00B0C",
            "Keep system weight under 16 lb and aim to reduce it by 10%",
            "Characterize the performance of cooling components along the way",
            "Improve the reliability of the system through better packaging, tube routing, and component selection",
            "Manage a budget of $600",
          ],
        },
        {
          title: "Results",
          items: [
            "Reduced system weight by 14% versus the previous iteration",
            "Characterized the overall heat transfer coefficient (UA) of multiple fan and radiator combinations with a custom steady-state test bench",
          ],
        },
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
      featured: true,
      title: "FSAE Electrical Integration",
      context: "Northeastern Electric Racing",
      date: "July 2026 to present",
      color: "slate",
      summary:
        "Waterproof (IP66 target), accessible, modular enclosures for the race car's low and high voltage electronics, built so electrical and firmware teams can debug fast and pass technical inspection.",
      details: [
        "After our FSAE 2026 competition, our car faced frequent reliability issues that stemmed from electrical problems, whether from the electrical interface with mechanical projects or from poor access to critical components. Several of these issues kept the vehicle from passing technical inspection and competing. In response, the team created a new role so an upperclassman engineer could take on these projects and maximize the club's chances of competing. I took on that role, communicating with 10+ project leads across the powertrain and electronics teams.",
        "The electrical integration project includes the Low Voltage Box (LV Box), Tractive System Interface Panel (TSIP), Tractive System Status Indicator (TSSI), Big Red Buttons (BRBs), Mechanical Sensing Boards (MSBs), and the brake light. The LV Box is the \"motherboard\" of the car: it runs the car through the Vehicle Control Unit (VCU) and handles communication. It is worked on frequently, so it needs to be in an accessible location and be waterproof. The TSIP is its high voltage counterpart, bridging the motor controller, accumulator, and low voltage systems. It also needs to be waterproof, and its outer face must stay accessible because it holds the energy meter, the measuring points for the low and high voltage systems, and the Master Switch Disconnect (MSD). All other enclosures should be waterproof and hold their respective sensor or board securely.",
        "Above all else, the goal of this project is to build an interconnecting system that gives electrical engineers and firmware developers an environment where they can easily install and debug their work, and pass all electrical inspections at competition.",
        "To address the sealing issues, I moved on from our glued-on RTV gasket and invested in engineering a proper one. I researched different types of O-rings and flat gaskets, and I created a bolt spacing calculator to prevent water ingress caused by the lid deflecting between bolts. I also tested different thicknesses, hardnesses, and form factors of gaskets to gauge how well each one seals.",
        "Aside from sealing, the two major enclosures I'm currently focused on are the TSIP and the LV Box.",
      ],
      lists: [
        {
          title: "System goals and primary objectives",
          items: [
            "Sensible mounting and packaging of all enclosures",
            "Waterproofing to at least IP66",
            "A design modular and robust enough to be reused year to year",
            "Emphasis on reliability and maintenance over complexity",
          ],
        },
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
      id: "capstone-flame-impact-tester",
      featured: true,
      title: "Capstone: Automated Flame and Impact Tester",
      context: "BETA Technologies \u00B7 Senior capstone",
      date: "July 2026 to present",
      color: "steel",
      summary:
        "A team of five is building a fully automated rig that simulates thermal runaway with simultaneous flame and impact, for aerospace battery divider materials. I lead the electronics, controls, and a custom dynamic load sensor.",
      details: [
        "BETA Technologies is an all-electric VTOL and CTOL aerospace company. Their aircraft use batteries encased in special materials that prevent thermal runaway. To speed up material characterization, BETA sponsored our group of five senior mechanical engineers to automate testing of battery subpack divider materials under simulated thermal runaway conditions. The system applies flame and mechanical impact at the same time, with the goal of improving testing speed, repeatability, and safety compared to the existing manual setup. We manage a $15,000 budget.",
        "My focus is the electronics and controls architecture. The system integrates an NI CompactDAQ for sensor acquisition, Type K thermocouples for temperature measurement, and pressure instrumentation for the pneumatic impact system and the acetylene torches. LabVIEW provides the operator interface that coordinates gantry movement, monitors sensors, and runs test sequences. Positioning uses Teknic integrated stepper motors with onboard encoders and closed-loop control. I'm responsible for selecting and assembling the controllers that tie the flame, impact, gantry, and CNC systems together.",
        "I'm currently testing the electronics before full integration, including a dedicated test board to verify sensor communication, data acquisition, and motor control. I'm also developing a sophisticated load sensor that can measure dynamic impact with minimal noise and oscillation, under the guidance of our academic advisor, who has published research on strain gauge based load sensors for medium-speed dynamic tests. The goal is a lightweight aluminum mounting shell that we calibrate for sensitivity in our advisor's lab.",
      ],
      lists: [
        {
          title: "Requirements",
          items: [
            "Move test coupons along three axes with \u00B11 mm accuracy across a 6 in \u00D7 6 in testing envelope",
            "Apply controlled flame exposure through an oxy-acetylene torch",
            "Apply 2,200 to 2,600 N of force and a 300 N\u00B7s impulse through a pneumatic cylinder",
            "Measure cold-side temperature, torch temperatures, applied force, and pressures",
            "Integrate motion control, data acquisition, and test sequencing through a LabVIEW GUI",
            "Perform at least eight tests per day while meeting facility and safety constraints",
          ],
        },
      ],
      tags: ["LabVIEW", "NI cDAQ", "Strain gauge load sensor", "Closed-loop motion control", "Pneumatics", "Data acquisition", "Team of 5"],
      images: [
        { src: "images/projects/capstone-flame-impact-tester/01.jpg", alt: "Automated flame and impact tester", caption: "Add a CAD render or photo of the test rig" },
      ],
    },

    {
      id: "sitration-process-equipment",
      featured: false,
      title: "Gas Scrubber, Filter Housing, and Cell Stack Flipping Jig",
      context: "SiTration co-op",
      date: "June 2026",
      color: "slate",
      summary:
        "Supporting equipment for a mining deployment, designed from off-the-shelf parts for about $15,000 versus $85,000 in contractor quotes, plus an ergonomic jig for flipping 45 lb cells.",
      details: [
        "Near the end of my SiTration co-op I designed supporting equipment for an upcoming mining deployment. By building around off-the-shelf parts, the estimated cost came to about $15,000, compared with $85,000 quoted by contractors.",
        "I also created an ergonomic jig to load and flip 11 cells weighing 45 lb each via crane. The jig enabled a new technique for testing cell membrane crossflow.",
      ],
      lists: [
        {
          title: "Results",
          items: [
            "About $15,000 estimated cost versus $85,000 in contractor quotes",
            "Enabled a new cell membrane crossflow testing technique with a crane-assisted flipping jig for 11 cells at 45 lb each",
          ],
        },
      ],
      tags: ["Equipment design", "Cost reduction", "Ergonomics", "Off-the-shelf sourcing", "Process equipment"],
      images: [{ src: "images/projects/sitration-process-equipment/01.jpg", caption: "Add a photo or CAD of the jig or housing" }],
    },

    {
      id: "sitration-copper-scraper",
      featured: false,
      title: "Copper Scraper",
      context: "SiTration co-op",
      date: "April to June 2026",
      color: "sky",
      summary:
        "A scaled-down manual tool for stripping plated copper sheets from steel cathodes, modeled on industrial mining methods, that extracted the largest sheets the team had plated.",
      details: [
        "I researched industrial mining methods for removing copper sheets from steel cathodes, along with the relevant material mechanics, and used them to develop a scaled-down manual extraction tool built from 3D printed components and T-slot framing.",
        "I coordinated with the chemical engineers to plate and extract two double-sided copper sheets measuring 1 ft by 1 ft, the largest the team had plated.",
      ],
      tags: ["Research", "3D printing", "T-slot framing", "Material mechanics", "Cross-functional work"],
      images: [{ src: "images/projects/sitration-copper-scraper/01.jpg", caption: "Add a photo of the scraper or a plated copper sheet" }],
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
        "A flexible connector designed to last about 50,000 cycles in a corrosive environment, tested on a pneumatic fixture I built and programmed.",
      details: [
        "This was the main project of my first co-op at ASMPT. The goal was to create an electrical connector that could uniquely serve our tools' operating conditions.",
        "I spent a significant amount of time researching materials such as aluminum and copper alloys. The metal had to balance conductivity and hardness, flex repeatedly without breaking, and fit within the project's other constraints. I produced several proofs of concept using off-the-shelf McMaster parts and 3D printed parts, and throughout the design cycle I used SolidWorks and FEA to estimate the connector's lifespan.",
        "From there I finalized a design that was ready to be quoted for machining. After calling and sending drawings to a few local vendors, the part was ordered through Xometry. I then built a test fixture from T-slot framing and a pneumatic cylinder to recreate and estimate the force applied and the wear on the connectors, and I wrote PLC code to actuate the cylinder cyclically.",
        "Unfortunately, the co-op ended before the final design that will go on the tool was chosen. I'm confident, though, that the testing, research, and design I did gave the team a strong place to keep iterating.",
      ],
      lists: [
        {
          title: "Requirements",
          items: [
            "Last about 50,000 cycles",
            "Last in a corrosive environment",
            "Minimize metal particulates",
            "Fit within a tight area",
            "Accommodate some misalignment in the horizontal plane",
          ],
        },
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
        "An ISO 9283 positional repeatability test of a 3D printed robot arm under 0 g, 228 g, and 456 g payloads, using a custom three-indicator fixture.",
      details: [
        "For my Measurement and Analysis class, our group was tasked with designing our own experiment, collecting data, and analyzing our findings in a field of our choosing. Our group was particularly interested in robotic arms, since one group member had a 3D printed robotic arm. I proposed a positional repeatability test to collect data that could be used to compensate for pathing and controls when the robot is under load.",
        "Using a measurement system I designed in SolidWorks and following the ISO 9283 testing framework, the experiment quantified positional deviations across three axes under varying load conditions. The results identified the robot's primary sources of positional error and established performance limits for applications that require precision.",
        "I designed a custom measurement setup in SolidWorks, including a mounting fixture that rigidly positions three digital dial indicators and a probe attachment for the robotic arm. The fixture aligned each indicator with a single measurement axis to minimize cross-axis interference. The robot was programmed to repeatedly return to a fixed target position, and payloads were attached to the arm's furthest member to simulate the weight and moment of an end-effector tool. Following ISO 9283, I collected 90 measurements across three payload conditions, with 30 trials per condition.",
        "I processed the data to calculate positional deviations, radial distances from the mean position, and the robot's overall repeatability. I also generated frequency distributions and performed a single-factor ANOVA to evaluate the relationship between payload mass and positioning performance. Repeatability degraded nonlinearly as payload increased, with the X axis remaining comparatively stable, and the statistical analysis confirmed a significant relationship between payload and repeatability.",
        "The experiment established a quantitative baseline for the arm's positioning performance and identified the vertical axis as its primary limitation. Moving forward, the arm could be improved by making sure the fasteners in the gearbox and stepper motors are tightened, developing compensating control algorithms, or reducing weight or increasing torque in the joint that faces the highest load. The project demonstrated mechanical design, experimental testing, instrumentation, and statistical analysis applied to evaluating and improving a robotic system.",
      ],
      lists: [
        {
          title: "Objectives",
          items: [
            "Design a measurement fixture that independently measures positional deviations along the X, Y, and Z axes",
            "Evaluate the effect of payload mass on repeatability at 0 g, 228 g, and 456 g",
            "Collect and analyze experimental data using three digital dial indicators",
            "Apply ISO 9283 repeatability calculations and statistical analysis to quantify performance",
            "Identify mechanical limitations and recommend improvements for precision applications",
          ],
        },
      ],
      tags: ["SolidWorks", "ISO 9283", "ANOVA", "Instrumentation", "Experiment design", "Robotics"],
      images: [
        { src: "images/projects/robot-arm-repeatability/01.jpg", alt: "3D printed robot arm reaching toward a three dial indicator measurement fixture", caption: "The 3D printed arm with the three-indicator measurement fixture" },
      ],
    },

    {
      id: "electronics-chassis",
      featured: false,
      title: "Electronics Chassis",
      context: "Shephard Lab research project",
      date: "September to December 2024",
      color: "slate",
      summary:
        "A modular, back-mounted chassis that carries machine learning modules and their hardware, redesigned so every module can be printed and edited on its own.",
      details: [
        "I volunteered for this project at the Shephard Lab at Northeastern. My role covered weekly meetings on past work and new ideas, finalizing and refining the chassis design, and fabricating it.",
        "When I joined, the entire board was one printed part. I took the initiative to re-model it as an assembly, resize the modules to fit additional hardware, and let each module be printed and changed individually.",
      ],
      lists: [
        {
          title: "Goals",
          items: [
            "An ergonomic design",
            "All electronics fitted tightly",
            "Only materials readily available in the lab",
            "Everything modular",
          ],
        },
      ],
      tags: ["SolidWorks", "3D printing", "Modular design", "Assemblies"],
      images: [
        { src: "images/projects/electronics-chassis/01.jpg", caption: "Attempts at press fit systems" },
        { src: "images/projects/electronics-chassis/02.jpg", caption: "Test pieces for hardware" },
        { src: "images/projects/electronics-chassis/03.jpg" },
        { src: "images/projects/electronics-chassis/04.jpg" },
      ],
    },

    {
      id: "ner-transmission",
      featured: false,
      title: "NER Transmission",
      context: "Northeastern Electric Racing",
      date: "September to December 2024",
      color: "sky",
      summary: "CAD, FEA, and fabrication files supporting the race car's transmission, with a focus on finding weight to cut.",
      details: [
        "A summary of the work I did alongside the transmission lead on Northeastern's electric racing team.",
      ],
      lists: [
        {
          title: "What I did",
          items: [
            "Updated the master assembly to reflect continuous design changes",
            "Designed weld tabs",
            "Made AutoCAD files for waterjet cutting weld tabs and other mounts",
            "Ran FEA on the stator and other mounts to justify removing weight",
            "Compiled system weights to see where weight could be reduced",
          ],
        },
      ],
      tags: ["SolidWorks", "FEA", "AutoCAD", "Weight reduction"],
      images: [
        { src: "images/projects/ner-transmission/01.jpg" },
        { src: "images/projects/ner-transmission/02.jpg" },
      ],
    },

    {
      id: "traveling-museum-expo",
      featured: false,
      title: "Traveling Museum Expo",
      context: "First-year engineering cornerstone",
      date: "January to April 2024",
      color: "charcoal",
      summary: "A planet-hopping rocket for elementary students: touch it to a planet and the screen lights up with facts.",
      details: [
        "As a freshman I led a team of three other engineers to build an interactive exhibit that teaches elementary school children about space. As team leader I kept everyone accountable for each milestone while we balanced the rest of our coursework.",
        "Students move a 3D printed rocket wrapped in copper tape from planet to planet. The tape forms a small capacitor with copper tape on the planet, and when they touch, the Arduino reads a voltage and signals MATLAB to show a picture and information about that planet. At the end, students vote for a favorite planet with a potentiometer slider, and the result is recorded automatically in a MATLAB sheet.",
        "Research and ideation: we studied how to engage kids and looked at existing exhibits, shared ideas, built a decision matrix, and made a cardboard prototype. Proof of concept: I made the capacitive touch sensors from copper tape and soldered wires, tested them with my Arduino kit, and wrote the Arduino code that talks to MATLAB. Final stage: testing, decorating for the student fair, and a full engineering tech report covering the four-month design process.",
      ],
      tags: ["Arduino", "MATLAB", "Capacitive sensing", "3D printing", "Team lead"],
      images: [
        { src: "images/projects/traveling-museum-expo/01.jpg", caption: "Cardboard prototype" },
        { src: "images/projects/traveling-museum-expo/02.jpg", caption: "Planet selection box and internals" },
        { src: "images/projects/traveling-museum-expo/03.jpg" },
        { src: "images/projects/traveling-museum-expo/04.jpg" },
      ],
    },

    {
      id: "3d-printed-sword",
      featured: false,
      title: "3D Printed Sword",
      context: "Personal project",
      date: "July 2024",
      color: "navy",
      summary: "A prop sword that taught me more about 3D printing than any spec sheet.",
      details: [
        "One of the first things I wanted to do with my 3D printer was print props from shows and video games I like. It was just for fun, but I learned a surprising amount: how to calibrate my printer to exact settings, how and why prints fail, and how to shape geometry so it prints properly.",
        "I wasn't happy with the STL files available online, so I designed the sword in CAD myself. It was printed in parts and glued together. The blade is thin, so I put a rod between the two blade halves to give the glue more surface to hold onto.",
      ],
      tags: ["CAD", "3D printing", "Printer calibration"],
      images: [{ src: "images/projects/3d-printed-sword/01.jpg", caption: "The finished sword" }],
    },
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: {
    title: "Experience",
    items: [
      {
        org: "SiTration",
        role: "Mechanical Engineering co-op",
        dates: "January to June 2026 \u00B7 Watertown, MA",
        color: "slate",
        image: { src: "images/experience/sitration.jpg", alt: "Working at SiTration" },
        text: "My second co-op, designing and testing hardware for sustainable mining technology and chemical processing alongside process and chemical engineers.",
        bullets: [
          "Led testing and manufacturing of scaled-down prototypes for a new chemical processing unit, validating flow configurations to optimize velocity and minimize pressure loss. The results informed a proprietary flow path now in development",
          "Compared qualitative and quantitative test data against COMSOL simulations to check predicted versus measured results",
          "Designed and built in-house tools for chemists and process engineers to speed up research on new chemical processes and make existing ones more efficient",
          "Designed mining deployment equipment for about $15,000 that contractors had quoted at $85,000",
          "Serviced and organized the machine shop: 3D printers, laser cutters, routers, band saws, a drill press, and hand tools",
        ],
        projectLink: { label: "See the process equipment project", id: "sitration-process-equipment" },
      },
      {
        org: "ASMPT NEXX",
        role: "Panel R&D Mechanical Engineering co-op",
        dates: "January to August 2025 \u00B7 Billerica, MA",
        color: "steel",
        image: { src: "images/projects/flexible-connector/01.jpg", alt: "Test fixture built during the ASMPT NEXX co-op" },
        text: "My first co-op was a look inside semiconductor manufacturing. I supported development of a new proprietary tool, working with process, chemical, and electrical engineers to solve problems as they came up, and took on a larger project of my own.",
        bullets: [
          "Led research and design on multiple projects supporting a new semiconductor processing tool",
          "Developed and tested an electrical connector for fatigue life using sheet metal, machined parts, and FEA",
          "Maintained existing tools and met customer demands through ECO documentation and engineering drawings",
          "Used SolidWorks and PDM, ran design and research reviews, and requested quotes from vendors and machine shops",
          "Presented my final project to the whole company",
        ],
        projectLink: { label: "See the connector project", id: "flexible-connector" },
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
    title: "Let's build something.",
    text: "I'm graduating in May 2027 and looking for full-time mechanical engineering roles. Have a project, an opportunity, or just want to talk robots? Email is the fastest way to reach me.",
  },
};
