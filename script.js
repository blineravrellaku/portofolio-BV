const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (window.location.search || window.location.hash) {
  window.history.replaceState(null, "", window.location.pathname);
}

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  const isEnglish = document.documentElement.lang === "en";
  menuButton.setAttribute("aria-label", isOpen
    ? (isEnglish ? "Close menu" : "Mbyll menynë")
    : (isEnglish ? "Open menu" : "Hap menynë"));
});

navigation.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    event.preventDefault();
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    const target = document.querySelector(event.target.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
});

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("top").scrollIntoView({ behavior: "smooth" });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const sectionLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
const indexedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

indexedSections.forEach((section) => sectionObserver.observe(section));

const translations = {
  "PROFILI PROFESIONAL": "PROFESSIONAL PROFILE",
  "ARSIMI": "EDUCATION",
  "PËRVOJA PROFESIONALE": "PROFESSIONAL EXPERIENCE",
  "PROJEKTET PROFESIONALE DHE AKADEMIKE": "PROFESSIONAL AND ACADEMIC PROJECTS",
  "CERTIFIKATA DHE TRAJNIME": "CERTIFICATIONS AND TRAINING",
  "AFTËSITË TEKNIKE": "TECHNICAL SKILLS",
  "PREZANTIME, KONFERENCA DHE ARRITJE": "PRESENTATIONS, CONFERENCES AND ACHIEVEMENTS",
  "AKTIVITETE ARTISTIKE, SPORTIVE DHE RINORE": "ARTISTIC, SPORTS AND YOUTH ACTIVITIES",
  "AFTËSITË PERSONALE": "PERSONAL SKILLS",
  "TELEFON / E-POSTË": "PHONE / EMAIL",
  "GITHUB / LINKEDIN": "GITHUB / LINKEDIN",
  "TELEFON / E-POSTË / GITHUB / LINKEDIN": "PHONE / EMAIL / GITHUB / LINKEDIN",
  "Studente e Inxhinierisë Softuerike | Zhvilluese e softuerit për AAB Chatbot | Praktikante e IT-së": "Software Engineering Student | AAB Chatbot Software Developer | IT Intern",
  "“Rrugëtimi im ka filluar me artin, komunikimin dhe disiplinën, ndërsa sot vazhdon me teknologjinë, inovacionin dhe dëshirën për të krijuar zgjidhje që kanë vlerë për të tjerët.”": "“My journey began with art, communication and discipline, and continues today with technology, innovation and the desire to create solutions that bring value to others.”",
  "Rrugëtimi im ka filluar me artin, komunikimin dhe disiplinën, ndërsa sot vazhdon me teknologjinë, inovacionin dhe dëshirën për të krijuar zgjidhje që kanë vlerë për të tjerët.": "My journey began with art, communication and discipline, and continues today with technology, innovation and the desire to create solutions that bring value to others.",
  "Jam studente në vitin e tretë të programit të Inxhinierisë Softuerike në Fakultetin e Shkencave Kompjuterike të Kolegjit AAB. Jam e interesuar për zhvillimin e softuerit, inteligjencën artificiale, mësimin makinerik, aplikacionet ueb dhe desktop, si dhe sistemet e bazave të të dhënave. Kam përvojë akademike dhe praktike në zhvillimin e aplikacioneve, programimin front-end dhe back-end, bazat relacionale të të dhënave dhe algoritmet e mësimit makinerik. Më motivojnë të mësuarit e vazhdueshëm, mendimi analitik dhe krijimi i zgjidhjeve teknologjike. Përvojat e mia në gazetari, prezantime publike dhe aktivitete sportive kanë forcuar aftësitë komunikuese, disiplinën dhe vetëbesimin.": "I am a third-year student in the Software Engineering program at the Faculty of Computer Science, AAB College. I am interested in software development, artificial intelligence, machine learning, web and desktop applications, and database systems. I have academic and practical experience in application development, front-end and back-end programming, relational databases, and machine learning algorithms. I am motivated by continuous learning, analytical thinking, and creating technological solutions. My experience in journalism, public presentations, and sports has strengthened my communication skills, discipline, and confidence.",
  "Kolegji AAB – Fakulteti i Shkencave Kompjuterike": "AAB College – Faculty of Computer Sciences",
  "Bachelor në Inxhinieri Softuerike | Viti i tretë – aktualisht": "Bachelor's Degree in Software Engineering | Third year – current",
  "Gjimnazi i Shkencave Natyrore “Hivzi Sulejmani” – Fushë Kosovë": "“Hivzi Sulejmani” Natural Sciences High School – Fushe Kosove",
  "Diplomë e shkollës së mesme | Sukses i shkëlqyeshëm": "High school diploma | Excellent results",
  "Arsimi fillor": "Primary education",
  "Përfunduar me sukses të shkëlqyeshëm dhe sjellje shembullore": "Completed with excellent results and exemplary conduct",
  "Zhvilluese Softuerike – Projekti AAB Chatbot": "Software Developer – AAB Chatbot Project",
  "Kolegji AAB | Janar 2026 – aktualisht": "AAB College | January 2026 – present",
  "Zhvillimi i asistentit virtual të Kolegjit AAB, me fokus në organizimin e informacionit institucional dhe lehtësimin e qasjes në të për studentët aktualë dhe të ardhshëm, profesorët dhe të gjithë të interesuarit për Kolegjin.": "Developing AAB College's virtual assistant, with a focus on organizing institutional information and improving access for current and prospective students, professors and everyone interested in the College.",
  "Praktikante e IT-së": "IT Intern",
  "Kolegji AAB | 2026 – aktualisht": "AAB College | 2026 – present",
  "Monitorimi i laboratorëve kompjuterikë; kontrolli i funksionimit të kompjuterëve dhe pajisjeve; identifikimi dhe raportimi i problemeve teknike; verifikimi i programeve të instaluara; instalimi dhe konfigurimi i aplikacioneve të nevojshme për mësim; mirëmbajtja bazë dhe ndihma në zgjidhjen e problemeve.": "Monitoring computer laboratories; checking the functionality of computers and equipment; identifying and reporting technical issues; verifying installed software; installing and configuring applications required for learning; basic maintenance and assistance with problem-solving.",
  "Arkëtare – Albi Market, Albi Mall": "Cashier – Albi Market, Albi Mall",
  "Arkëtare – KAM Market": "Cashier – KAM Market",
  "Arkëtare – Adi Bakery": "Cashier – Adi Bakery",
  "AAB Chatbot": "AAB Chatbot",
  "Python | Projekt real, ende në zhvillim dhe testim.": "Python | Real project currently under development and testing.",
  "Asistent virtual që u lehtëson studentëve, profesorëve dhe përdoruesve të jashtëm të Kolegjit AAB qasjen në informacionet për fakultetet, programet akademike, shërbimet dhe vendndodhjet.": "A virtual assistant that helps AAB College students, professors and external users access information about faculties, academic programs, services and locations.",
  "Kontribut në zhvillimin e logjikës së sistemit, duke përfshirë përpunimin e pyetjeve, organizimin e informacionit institucional dhe gjenerimin e përgjigjeve.": "Contributing to the system's logic, including question processing, organizing institutional information and generating responses.",
  "Sistem i ndërtuar mbi logjikë algoritmike, pa integrim të një modeli të jashtëm të inteligjencës artificiale gjeneruese. Funksionalitetet testohen dhe përmirësohen vazhdimisht.": "A system based on algorithmic logic, without an external generative AI model. Its features are continuously tested and improved.",
  "Projekti është prezantuar në aktivitete akademike dhe teknologjike. Pas përfundimit të zhvillimit dhe testimit, sistemi pritet të publikohet në faqen zyrtare të Kolegjit AAB, ku do t'u përgjigjet pyetjeve të të interesuarve.": "The project has been presented at academic and technology events. After development and testing are complete, it is expected to be published on AAB College's official website, where it will answer questions from interested users.",
  "Sistem i Monitorimit të Sjelljes së Dyshimtë i Bazuar në Inteligjencë Artificiale": "AI-Based Suspicious Behavior Monitoring System",
  "Python | AI/ML | Computer Vision | Projekt akademik ende në zhvillim dhe testim…": "Python | AI/ML | Computer Vision | Academic project under development and testing...",
  "Koncept për analizimin e pamjeve nga kamerat dhe identifikimin e aktiviteteve potencialisht të dyshimta, si përleshjet fizike, personat me maska dhe prania e armëve.": "A concept for analyzing camera footage and identifying potentially suspicious activities, including physical fights, masked individuals and the presence of weapons.",
  "Parashikohet përdorimi i teknikave Computer Vision dhe Machine Learning, gjenerimi i alarmeve dhe ruajtja e pamjeve si dëshmi, me verifikim nga personeli përgjegjës.": "Planned features include Computer Vision and Machine Learning techniques, alert generation, and saving footage as evidence for review by authorized personnel.",
  "Sistem për Zbulimin e Mashtrimeve me Kartela Bankare": "Bank Card Fraud Detection System",
  "Python | Machine Learning": "Python | Machine Learning",
  "Klasifikim i transaksioneve si të ligjshme ose potencialisht mashtruese, përmes Logistic Regression dhe Random Forest; përfshin analizimin e të dhënave dhe identifikimin e modeleve të pazakonta.": "Classification of transactions as legitimate or potentially fraudulent using Logistic Regression and Random Forest; includes data analysis and identification of unusual patterns.",
  "Sistem për Menaxhimin e Klinikës Dentare": "Dental Clinic Management System",
  "Aplikacion për menaxhimin e pacientëve, termineve dhe shërbimeve dentare, i organizuar sipas arkitekturës Model-View-Controller (MVC), me logjikë backend-i dhe operacione CRUD.": "An application for managing patients, appointments and dental services, organized using the Model-View-Controller (MVC) architecture, with backend logic and CRUD operations.",
  "Sistem për Menaxhimin e Projekteve": "Project Management System",
  "Cisco Packet Tracker | Ipv4,Subnetting, Router, Switch | Configurim": "Cisco Packet Tracer | IPv4, Subnetting, Router, Switch | Configuration",
  "Aplikacion për organizimin e projekteve, ekipeve dhe detyrave, me funksionalitete administrative, operacione CRUD dhe integrim me bazën e të dhënave.": "An application for organizing projects, teams and tasks, with administrative features, CRUD operations and database integration.",
  "Platformë për Menaxhimin e Kurseve Online": "Online Course Management Platform",
  "Aplikacion ueb për administrimin e kurseve dhe materialeve mësimore, me integrim të frontend-it, backend-it dhe bazës së të dhënave.": "A web application for managing courses and learning materials, integrating the frontend, backend and database.",
  "Projekte Frontend dhe Algoritmike": "Frontend and Algorithmic Projects",
  "Ueb-faqe për produkte kozmetike, me fokus në dizajn dhe përvojën e përdoruesit, si dhe aplikacione të vogla logjike në Java për ushtrimin e algoritmeve, kushteve, cikleve dhe metodave.": "A website for cosmetic products, focused on design and user experience, as well as small Java applications for practicing algorithms, conditions, loops and methods.",
  "Lojë me numra": "Number Game",
  "Lojë e thjeshtë logjike që, bazuar në numrat e dhënë, paraqet numrin më të madh, numrin më të vogël dhe mesataren në mënyrë tërheqëse.": "A simple logic-based game that presents the largest number, the smallest number and the average based on the entered numbers.",
  "Lojë: Drita dhe Hija": "Game: Light and Shadow",
  "Java | Projekt akademik ende në zhvillim…": "Java | Academic project currently in development...",
  "HTML | CSS | Python | Projekt akademik ende në zhvillim…": "HTML | CSS | Python | Academic project currently in development...",
  "Lojë bashkëpunuese për dy lojtarë, me mekanika interaktive, nivele të ndryshme, kontrolle të njëkohshme dhe zbulim të përplasjeve.": "A cooperative two-player game with interactive mechanics, different levels, simultaneous controls and collision detection.",
  "Weather App": "Weather App",
  "Zhvillimi i një aplikacioni ueb që analizon kushtet e motit në vendndodhje të ndryshme në Kosovë dhe rekomandon destinacione, aktivitete dhe kohën më të përshtatshme për dalje. Përfshin parashikimin orë pas ore, krahasimin e vendndodhjeve, sugjerime për veshje dhe një asistent bisedor për rekomandime të personalizuara.": "Development of a web application that analyzes weather conditions in different locations in Kosovo and recommends destinations, activities and the best time to go outside. It includes hourly forecasts, location comparisons, clothing suggestions and a conversational assistant for personalized recommendations.",
  "Dyqan online – baza e të dhënave": "Online shop database",
  "Projektimi dhe organizimi i bazës së të dhënave për një dyqan online, duke përfshirë krijimin e diagramit ER, modelimin e entiteteve dhe relacioneve, krijimin dhe popullimin e tabelave, si dhe menaxhimin e të dhënave për produktet, klientët dhe porositë.": "Designing and organizing the database for an online store, including creating the ER diagram, modeling entities and relationships, creating and populating tables, and managing product, customer and order data.",
  "Sistem për analizën e kodit Java": "Java Code Analysis System",
  "Zhvillimi i një aplikacioni ueb në Python që analizon në mënyrë statike kodin Java, identifikon gabimet sintaksore dhe strukturore, vlerëson cilësinë e kodit dhe gjeneron sugjerime për përmirësim përmes një motori të bazuar në rregulla (Rule-Based Engine).": "Development of a Python web application that statically analyzes Java code, identifies syntax and structural errors, evaluates code quality and generates improvement suggestions through a rule-based engine.",
  "Projektimi dhe simulimi i një rrjeti kompjuterik për dy departamente, duke përfshirë konfigurimin e ruterit dhe komutatorëve, adresimin IP, subnetimin dhe testimin e komunikimit ndërmjet pajisjeve përmes komandës Ping.": "Designing and simulating a computer network for two departments, including router and switch configuration, IP addressing, subnetting and testing communication between devices using the Ping command.",
  "Gjuhët programuese": "Programming Languages",
  "Zhvillimi i aplikacioneve ueb": "Web Application Development",
  "Bazat e të dhënave": "Databases",
  "Kornizat dhe veglat e zhvillimit": "Frameworks and Development Tools",
  "Inteligjenca artificiale dhe mësimi makinerik": "Artificial Intelligence and Machine Learning",
  "Logistic Regression, Random Forest, Computer Vision, klasifikimi binar, përgatitja e të dhënave (Dataset Preparation) dhe trajnimi i modeleve (Model Training).": "Logistic Regression, Random Forest, Computer Vision, binary classification, dataset preparation and model training.",
  "Komunikim efektiv dhe prezantim publik.": "Effective communication and public presentation.",
  "Përgjegjësi, organizim i detyrave dhe menaxhim i kohës.": "Responsibility, task organization and time management.",
  "Përshtatje me teknologjitë dhe veglat e reja.": "Adaptability to new technologies and tools.",
  "Gatishmëri për të mësuar, për të përballuar sfida dhe për zhvillim të vazhdueshëm profesional në IT.": "Eager to learn, face challenges and pursue continuous professional development in IT.",
  "“Besoj se profesionalizmi ndërtohet përmes përkushtimit, të mësuarit të vazhdueshëm dhe guximit për të sfiduar veten. Synimi im është të rritem çdo ditë si profesioniste dhe të bëhem një inxhiniere që kontribuon me dije, inovacion dhe zgjidhje konkrete në botën e teknologjisë.”": "“I believe in continuous learning, purposeful innovation, and building technology that makes a difference.”",
  "Balet – Ballet Club of Prishtina": "Ballet – Ballet Club of Prishtina",
  "Gazetari dhe Prezantime Publike – Akademia Evolucion": "Journalism and Public Presentations – Evolucion Academy",
  "Karate Club – Fushë Kosovë": "Karate Club – Fushe Kosove",
  "Women's Football Club – Fushë Kosovë": "Women's Football Club – Fushe Kosove",
  "Arritje akademike": "Academic achievements",
  "Angazhim në aktivitete artistike që nga fëmijëria, përmes recitimeve, skeçeve, shfaqjeve të baletit dhe aktiviteteve të tjera artistike.": "Involvement in artistic activities since childhood through recitations, sketches, ballet performances and other artistic activities.",
  "Pjesëmarrje në moderim dhe prezantime para kamerës, me udhëzim profesional nga gazetari Amir Mjeku, i cili në atë periudhë ishte pjesë e KTV-së.": "Participation in moderation and on-camera presentations, with professional guidance from journalist Amir Mjeku, who was working for KTV at that time.",
  "Pjesëmarrje në ushtrime dhe aktivitete sportive të karatesë, që kanë ndihmuar në zhvillimin e disiplinës, përkushtimit dhe vetëkontrollit.": "Participation in karate training and sports activities that have helped develop discipline, dedication and self-control.",
  "Pjesëmarrje në aktivitete dhe lojëra të ekipit të futbollit të femrave, duke zhvilluar bashkëpunimin dhe frymën ekipore.": "Participation in women's football team activities and matches, developing cooperation and team spirit.",
  "Rezultate të shkëlqyera gjatë arsimit fillor dhe të mesëm dhe studimeve aktuale, të shoqëruara me përkushtim ndaj mësimit, disiplinë dhe përgjegjësi.": "Excellent results in primary and secondary education and current studies, accompanied by dedication to learning, discipline and responsibility.",
  "Përfaqësimi i Kolegjit AAB në Kuvendin e Republikës së Kosovës": "Representing AAB College at the Assembly of the Republic of Kosovo",
  "Nga ideja te prototipi yt me AI – Punëtori": "From Idea to Your AI Prototype – Workshop",
  "2 dhjetor 2026 | Fakulteti i Shkencave Kompjuterike, Kolegji AAB": "December 2, 2026 | Faculty of Computer Sciences, AAB College",
  "E udhëhequr nga Drin Perçuku (Senior Software Engineer). Punëtori praktike e fokusuar në përdorimin e mjeteve të inteligjencës artificiale për shndërrimin e ideve në prototipe digjitale. Në kuadër të punës në grup, identifikuam një problem, zhvilluam një ide dhe krijuam një prototip të një detektivi me AI përmes ushtrimeve praktike dhe zgjidhjes kreative të problemeve.": "Led by Drin Perçuku (Senior Software Engineer). Hands-on workshop focused on using AI tools to transform ideas into digital prototypes. Worked in a team to identify a problem, develop an idea and create an AI detective prototype through practical exercises and creative problem-solving.",
  "BEYOND AI – Workshop mbi Inteligjencën Artificiale": "BEYOND AI – Artificial Intelligence Workshop",
  "2 Dhjetor 2026 | Kolegji AAB, Prishtinë, Kosovë": "2 December 2026 | AAB College, Prishtina, Kosovo",
  "Mora pjesë në workshop-in “BEYOND AI”, organizuar nga Qendra për Karrierë e Kolegjit AAB në bashkëpunim me OLL KORRECT L.L.C., me rastin e Ditës Ndërkombëtare të Aftësive Kompjuterike (Computer Literacy Day).": "Participated in the “BEYOND AI” workshop, organized by the AAB Career Center in collaboration with OLL KORRECT L.L.C., on the occasion of International Computer Literacy Day.",
  "Gjatë aktivitetit u prezantuan mundësitë e inteligjencës artificiale përmes shfaqjes së filmave të gjeneruar me AI dhe diskutimeve mbi modelet e mëdha gjuhësore (LLM – Large Language Models).": "During the workshop, the possibilities of Artificial Intelligence were explored through screenings of AI-generated films and discussions about Large Language Models (LLMs).",
  "Një nga pjesët më interesante ishte prezantimi i platformës:": "One of the highlights was the presentation of the platform:",
  "Një platformë e zhvilluar nga vetë kompania OLL KORRECT L.L.C. Përfaqësuesit shpjeguan procesin e krijimit, trajnimit dhe përshtatjes së saj për të kuptuar gjuhën shqipe, dokumentet juridike dhe legjislacionin e Kosovës.": "An AI-powered platform developed by OLL KORRECT L.L.C. The company's representatives explained the development and training process behind the platform, including how it was adapted to understand the Albanian language, legal documents, and the legislation of Kosovo.",
  "U demonstrua funksionimi i platformës në analizimin e dosjeve gjyqësore, identifikimin e fakteve dhe kundërthënieve, shqyrtimin e provave, krijimin e kronologjisë së rasteve, kërkimin e neneve ligjore dhe gjenerimin e argumenteve e strategjive juridike nga perspektiva e gjykatës, mbrojtjes dhe prokurorisë.": "The demonstration showcased the platform's capabilities in analyzing court case files, identifying facts and contradictions, examining evidence, creating case timelines, searching relevant legal provisions, and generating structured legal arguments and strategies from the perspectives of the court, defense, and prosecution.",
  "Workshop-i më ofroi mundësinë të shoh nga afër se si njohuritë në AI dhe LLM mund të shndërrohen në produkte konkrete teknologjike, të zhvilluara për të zgjidhur nevoja specifike profesionale.": "The workshop provided an opportunity to explore how AI and LLM technologies can be transformed into practical technological solutions designed to address specific professional needs.",
  "12 gusht 2026 | Dita Ndërkombëtare e Rinisë": "August 12, 2026 | International Youth Day",
  "Përfaqësim i Kolegjit AAB dhe Fakultetit të Shkencave Kompjuterike si pjesë e ekipit studentor, me prezantimin e projektit AAB Chatbot në Kuvendin e Republikës së Kosovës.": "Representing AAB College and the Faculty of Computer Sciences as part of the student team, presenting the AAB Chatbot project at the Assembly of the Republic of Kosovo.",
  "Në aktivitet ishte e pranishme edhe Presidentja e Republikës së Kosovës, Albulena Haxhiu.": "The President of the Republic of Kosovo, Albulena Haxhiu, was also present.",
  "AI & Tech Summit 2026 – Kolegji AAB": "AI & Tech Summit 2026 – AAB College",
  "4 shtator 2026": "September 4, 2026",
  "Pjesëmarrje në konferencë dhe prezantim i AAB Chatbot në ekspozitën e projekteve studentore (Student Project Exhibition), para profesionistëve të teknologjisë, përfaqësuesve të industrisë dhe mediave.": "Conference participation and presentation of AAB Chatbot at the Student Project Exhibition for technology professionals, industry representatives and media.",
  "DOKU.TECH 2026 – DIY Fair": "DOKU.TECH 2026 – DIY Fair",
  "5–6 tetor 2026": "October 5–6, 2026",
  "Pjesëmarrje në ekipin prezantues të AAB Chatbot gjatë të dy ditëve të panairit; prezantim para vizitorëve dhe për televizionin ATV.": "Participating in the AAB Chatbot presentation team during both fair days, presenting to visitors and ATV television.",
  "Prezantimi para nxënësve të British School of Kosovo": "Presentation at the British School of Kosovo",
  "15 tetor 2026": "October 15, 2026",
  "Prezantim i AAB Chatbot para nxënësve, duke shpjeguar funksionalitetin, teknologjitë, procesin e zhvillimit dhe organizimin e të dhënave.": "Presentation of AAB Chatbot to students, explaining its functionality, technologies, development process and data organization.",
  "KosICT 2025": "KosICT 2025",
  "10–11 tetor 2025": "October 10–11, 2025",
  "Pjesëmarrje në ngjarjen e teknologjisë dhe inovacionit; ndjekje e prezantimeve dhe demonstrimeve të projekteve, përfshirë edhe ndjekjen nga afër të një projekti të zhvilluar me Python.": "Participation in the technology and innovation event; attending project presentations and demonstrations, including close observation of a Python project.",
  "Build with AI: From Prompts to AI Agents and Real-World Solutions": "Build with AI: From Prompts to AI Agents and Real-World Solutions",
  "4 nëntor 2026 | Fakulteti i Shkencave Kompjuterike, AAB, në bashkëpunim me AI Everywhere": "November 4, 2026 | Faculty of Computer Sciences, AAB, in collaboration with AI Everywhere",
  "Njohuri për agjentët e inteligjencës artificiale, automatizimin dhe zbatimet praktike të saj.": "Knowledge of AI agents, automation and practical applications of artificial intelligence.",
  "GitHub Copilot Dev Days Workshop 2026": "GitHub Copilot Dev Days Workshop 2026",
  "27 tetor 2026 | Albanian Azure User Group, Kolegji AAB": "October 27, 2026 | Albanian Azure User Group, AAB College",
  "Njohje me mjetet e zhvillimit të softuerit të mbështetura nga inteligjenca artificiale dhe përdorimin e GitHub Copilot.": "Introduction to AI-assisted software development tools and the use of GitHub Copilot.",
  "Projektimi dhe zbatimi i rrjetit kompjuterik": "Computer Network Design and Implementation",
  "Cisco Packet Tracer | IPv4, subnetimi, ruteri, komutatori | konfigurimi": "Cisco Packet Tracer | IPv4, subnetting, router, switch | configuration",
  "Mirënjohje nga Fakulteti i Shkencave Kompjuterike – AAB Chatbot": "Recognition from the Faculty of Computer Sciences – AAB Chatbot",
  "17 shtator 2026": "September 17, 2026",
  "Mirënjohje për angazhimin e vazhdueshëm, përkushtimin dhe kontributin në projektin AAB Chatbot.": "Recognition for continuous engagement, dedication and contribution to the AAB Chatbot project.",
  "Ndarë nga Fakulteti i Shkencave Kompjuterike në Kolegjin AAB për profesionalizmin dhe përkushtimin në praktikë.": "Awarded by the Faculty of Computer Sciences at AAB College for professionalism and dedication during the internship.",
  "FOTOGRAFI DHE MOMENTE": "PHOTOS AND MOMENTS",
  "GALERIA IME": "MY GALLERY",
  "Foto profesionale": "Professional portrait",
  "Intervistë për ATV gjatë prezantimit të projektit AAB Chatbot": "ATV interview during the presentation of the AAB Chatbot project",
  "SHIKO GALERINË": "VIEW GALLERY",
  "Për të mësuar më shumë rreth eventeve dhe certifikimeve, shtypni butonin «Shiko galerinë».": "To learn more about events and certifications, click the “View Gallery” button.",
  "Mirënjohje për projektin AAB Chatbot – Fakulteti i Shkencave Kompjuterike, AAB": "Recognition for the AAB Chatbot project – Faculty of Computer Sciences, AAB",
  "KosICT 2025 – 10–11 tetor 2025, TechPark Prishtina": "KosICT 2025 – October 10–11, 2025, TechPark Prishtina",
  "KosICT 2025 – pjesëmarrje në ngjarjen e teknologjisë dhe inovacionit": "KosICT 2025 – participation in the technology and innovation event",
  "Kuvendi i Republikës së Kosovës – përfaqësimi i Kolegjit AAB dhe AAB Chatbot": "Assembly of the Republic of Kosovo – representing AAB College and AAB Chatbot",
  "Kuvendi i Republikës së Kosovës – prezantimi i AAB Chatbot para të pranishmëve": "Assembly of the Republic of Kosovo – presenting AAB Chatbot to the attendees",
  "AI & Tech Summit 2026 – prezantimi i AAB Chatbot në Kolegjin AAB": "AI & Tech Summit 2026 – presenting AAB Chatbot at AAB College",
  "GitHub Copilot DevDays Workshop 2026 – Albanian Azure User Group": "GitHub Copilot DevDays Workshop 2026 – Albanian Azure User Group",
  "GitHub Copilot DevDays Workshop – aktivitet praktik në laboratorin e Kolegjit AAB": "GitHub Copilot DevDays Workshop – practical activity in the AAB College laboratory",
  "Build with AI – workshop për AI Agents dhe zgjidhje reale": "Build with AI – workshop on AI Agents and real-world solutions",
  "BEYOND AI – workshop mbi inteligjencën artificiale në Kolegjin AAB": "BEYOND AI – Artificial Intelligence Workshop at AAB College",
  "DOKU.TECH 2026 – ekipet prezantuese të AAB Chatbot": "DOKU.TECH 2026 – the AAB Chatbot presentation teams",
  "DOKU.TECH 2026 – prezantim para vizitorëve dhe mediave": "DOKU.TECH 2026 – presentation to visitors and media",
  "DOKU.TECH 2026 – ekipi i Kolegjit AAB dhe ekipet studente": "DOKU.TECH 2026 – AAB College team and student teams",
  "Stenda e AAB-së në DOKU.TECH 2026": "AAB Chatbot stand at DOKU.TECH 2026",
  "LINKPLUS IT – aktivitet profesional dhe vizitë studimore": "LINKPLUS IT – professional activity and study visit",
  "LINKPLUS IT – pjesëmarrje në aktivitetin profesional": "LINKPLUS IT – participation in the professional activity",
  "Women's Football Club – Fushë Kosovë": "Women's Football Club – Fushe Kosove",
  "Karate Club – Fushë Kosovë, aktivitet dhe diplomim sportiv": "Karate Club – Fushe Kosove, sports activity and graduation",
  "Trajnim profesional i organizuar me USAID dhe KCSF": "Professional training organized by USAID and KCSF",
  "Gazetari dhe prezantime publike – Akademia Evolucion": "Journalism and public presentations – Evolucion Academy",
  "Introduction to Java Programming – Kolegji AAB": "Introduction to Java Programming – AAB College",
  "Shkurt 2024": "February 2024",
  "Trajnim në programimin Java, i ndjekur gjatë periudhës së shkollimit të mesëm kur isha nxënëse.": "Java programming training completed during secondary school.",
  "Soft Skills and Career Guidance – KCSF dhe USAID Kosovo": "Soft Skills and Career Guidance – KCSF and USAID Kosovo",
  "Trajnim për të rinj, i fokusuar në zhvillimin e aftësive ndërpersonale dhe orientimin profesional.": "Youth training focused on developing interpersonal skills and professional orientation.",
  "Gazetari televizive dhe radio – Akademia Evolucion": "Television and Radio Journalism – Evolucion Academy",
  "2017/2018": "2017/2018",
  "Certifikim në fushën e gazetarisë televizive dhe radiofonike.": "Certification in television and radio journalism.",
  "KONTAKT": "CONTACT",
  "Më kontaktoni": "Contact me",
  "Për mundësi pune, bashkëpunime ose pyetje, mund të më kontaktoni:": "For job opportunities, collaborations or questions, feel free to contact me:",
  "TELEFON": "PHONE",
  "E-POSTË": "EMAIL",
  "E-POSTË ALTERNATIVE": "ALTERNATIVE EMAIL"
};

const translatableElements = document.querySelectorAll(
  ".main-nav a, .eyebrow, .hero-quote, .section-heading h2, .profile-text, .timeline-item h3, " +
  ".timeline-item p:not(.external-link), .timeline-item li, .certificate-media figcaption, .project-card h3, .project-card .tags, .project-card li, " +
  ".skill-group h3, .skill-group p, .personal-skills li, .closing-quote, .hero-meta span, " +
  ".contact-toggle, .gallery-toggle, .contact-dialog-eyebrow, .contact-dialog h2, .contact-dialog-description, " +
  ".contact-dialog-label, .gallery-eyebrow, .gallery-dialog h2, .gallery-grid figcaption, .footer-gallery-description"
);

translatableElements.forEach((element) => {
  element.dataset.originalText = element.textContent.replace(/\s+/g, " ").trim();
});

const languageToggle = document.querySelector(".language-toggle");
const languagePreferenceKey = "portfolio-language-preference";

function setLanguage(language) {
  const isEnglish = language === "en";
  document.documentElement.lang = isEnglish ? "en" : "sq";

  translatableElements.forEach((element) => {
    const original = element.dataset.originalText;
    element.textContent = isEnglish ? (translations[original] || original) : original;
  });

  document.querySelectorAll(".language-option").forEach((option) => {
    option.classList.toggle("active", option.dataset.language === language);
  });
  if (languageToggle) {
    languageToggle.setAttribute("aria-label", isEnglish ? "Switch to Albanian" : "Kalo në anglisht");
  }
  navigation.setAttribute("aria-label", isEnglish ? "Main navigation" : "Navigimi kryesor");
  const menuIsOpen = navigation.classList.contains("open");
  menuButton.setAttribute("aria-label", menuIsOpen
    ? (isEnglish ? "Close menu" : "Mbyll menynë")
    : (isEnglish ? "Open menu" : "Hap menynë"));
  contactModal.querySelector(".contact-modal-backdrop").setAttribute(
    "aria-label",
    isEnglish ? "Close contact dialog" : "Mbyll dritaren e kontaktit"
  );
  contactModal.querySelector(".contact-dialog-close").setAttribute("aria-label", isEnglish ? "Close" : "Mbyll");
  galleryModal.querySelector(".gallery-modal-backdrop").setAttribute(
    "aria-label",
    isEnglish ? "Close gallery" : "Mbyll galerinë"
  );
  galleryModal.querySelector(".gallery-dialog-close").setAttribute("aria-label", isEnglish ? "Close" : "Mbyll");
  galleryLightboxCloseButtons.forEach((button) => {
    button.setAttribute("aria-label", isEnglish ? "Close enlarged photo" : "Mbyll fotografinë e zmadhuar");
  });
  localStorage.setItem(languagePreferenceKey, language);
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "sq" ? "en" : "sq";
    setLanguage(nextLanguage);
  });
}

const contactToggle = document.querySelector(".contact-toggle");
const contactModal = document.getElementById("contact-modal");
const contactCloseButtons = contactModal.querySelectorAll(".contact-modal-backdrop, .contact-dialog-close");
const contactDialog = contactModal.querySelector(".contact-dialog");
let lastFocusedElement;

function closeContactDialog() {
  contactModal.hidden = true;
  contactToggle.setAttribute("aria-expanded", "false");
  if (lastFocusedElement) lastFocusedElement.focus();
}

contactToggle.addEventListener("click", () => {
  lastFocusedElement = document.activeElement;
  contactModal.hidden = false;
  contactToggle.setAttribute("aria-expanded", "true");
  contactModal.querySelector(".contact-dialog-close").focus();
});

contactCloseButtons.forEach((button) => button.addEventListener("click", closeContactDialog));

const galleryModal = document.getElementById("gallery-modal");
const galleryToggleButtons = document.querySelectorAll(".gallery-toggle");
const galleryCloseButtons = galleryModal.querySelectorAll(".gallery-modal-backdrop, .gallery-dialog-close");
const galleryDialog = galleryModal.querySelector(".gallery-dialog");
const galleryLightbox = galleryModal.querySelector(".gallery-lightbox");
const galleryLightboxImage = galleryLightbox.querySelector(".gallery-lightbox-image");
const galleryLightboxCloseButtons = galleryLightbox.querySelectorAll(".gallery-lightbox-backdrop, .gallery-lightbox-close");
const galleryImages = galleryDialog.querySelectorAll(".gallery-grid img");
let activeGalleryImage;

function closeGalleryLightbox() {
  galleryLightbox.hidden = true;
  if (activeGalleryImage) activeGalleryImage.focus();
}

function closeGalleryDialog() {
  galleryLightbox.hidden = true;
  galleryModal.hidden = true;
  galleryToggleButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
  if (lastFocusedElement) lastFocusedElement.focus();
}

function openGalleryLightbox(image) {
  activeGalleryImage = image;
  galleryLightboxImage.src = image.currentSrc || image.src;
  galleryLightboxImage.alt = image.alt;
  galleryLightbox.hidden = false;
  galleryLightbox.querySelector(".gallery-lightbox-close").focus();
}

galleryImages.forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", image.alt);
  image.addEventListener("click", () => openGalleryLightbox(image));
  image.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openGalleryLightbox(image);
  });
});

galleryToggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    lastFocusedElement = document.activeElement;
    galleryModal.hidden = false;
    galleryToggleButtons.forEach((toggle) => toggle.setAttribute("aria-expanded", "true"));
    galleryModal.querySelector(".gallery-dialog-close").focus();
  });
});

galleryCloseButtons.forEach((button) => button.addEventListener("click", closeGalleryDialog));
galleryLightboxCloseButtons.forEach((button) => button.addEventListener("click", closeGalleryLightbox));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!contactModal.hidden) closeContactDialog();
    if (!galleryModal.hidden) {
      if (!galleryLightbox.hidden) closeGalleryLightbox();
      else closeGalleryDialog();
    }
  }
});

contactDialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusableElements = Array.from(contactDialog.querySelectorAll("a[href], button:not([disabled])"));
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
});

galleryDialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const selector = galleryLightbox.hidden
    ? "button:not([disabled]), .gallery-grid img[tabindex='0']"
    : ".gallery-lightbox-close";
  const focusableElements = Array.from(galleryDialog.querySelectorAll(selector));
  if (!focusableElements.length) return;
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
});

const savedLanguage = localStorage.getItem(languagePreferenceKey);
setLanguage(savedLanguage === "en" ? "en" : "sq");
