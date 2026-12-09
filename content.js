const DATA = {
  "sessions": [
    {
      "id": "s0",
      "start": "09:00",
      "end": "09:20",
      "title": "Aankomst en koffie",
      "loc": "Jaarbeurs",
      "type": "Vrij"
    },
    {
      "id": "s1",
      "start": "09:20",
      "end": "09:35",
      "title": "Navigating Sovereignty Requirements with Microsoft Sovereign Cloud",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Optioneel",
      "code": "LTG116",
      "why": "Europese dataverwerking, datasoevereiniteit, governance en vertrouwelijkheid. Interessant vanwege de veilige inzet van Claude.",
      "topic": 0
    },
    {
      "id": "s2",
      "start": "09:35",
      "end": "10:00",
      "title": "Vrij rondkijken",
      "loc": "Connection Hub",
      "type": "Vrij"
    },
    {
      "id": "s3",
      "start": "10:00",
      "end": "11:30",
      "title": "Frontier Transformation Keynote",
      "loc": "Hall 12, Mainstage",
      "type": "Hoofdsessie",
      "code": "KEY100",
      "why": "Nieuwe Microsoft-functionaliteiten, ontwikkelingen na Ignite, AI-transformatie en GitHub.",
      "topic": 6
    },
    {
      "id": "s4",
      "start": "11:30",
      "end": "12:15",
      "title": "Lunch en expertgesprekken",
      "loc": "Connection Hub",
      "type": "Vrij"
    },
    {
      "id": "s5",
      "start": "12:15",
      "end": "13:00",
      "title": "FinOps for the Frontier Firm",
      "loc": "Hall 12, Mainstage",
      "type": "Hoofdsessie",
      "code": "BRK126",
      "why": "Agent 365, observability, governance, security, kostenbeheersing en het maximaliseren van AI-waarde.",
      "topic": 5,
      "question": "Kunnen we AI-kosten per model, agent en afdeling inzichtelijk maken?"
    },
    {
      "id": "s6",
      "start": "13:00",
      "end": "13:20",
      "title": "Vrije tijd",
      "loc": "",
      "type": "Vrij"
    },
    {
      "id": "s7",
      "start": "13:20",
      "end": "14:05",
      "title": "What comes after Copilot adoption at scale?",
      "loc": "Hall 12, Breakout 3",
      "type": "Hoofdsessie",
      "code": "BRK009",
      "why": "Praktijkpanel met ASML, Philips, Accenture en Avanade. Ervaringen met grootschalige adoptie, gebruiksmetingen en business value.",
      "topic": 2
    },
    {
      "id": "s8",
      "start": "14:05",
      "end": "14:20",
      "title": "Koffie en zaalwisseling",
      "loc": "",
      "type": "Vrij"
    },
    {
      "id": "s9",
      "start": "14:20",
      "end": "14:35",
      "title": "Agent development beyond Hello World",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Hoofdsessie",
      "code": "LTG232",
      "why": "Van idee naar productie met VS Code, GitHub Copilot, Foundry, debugging en deployment.",
      "topic": 3
    },
    {
      "id": "s10",
      "start": "14:35",
      "end": "15:30",
      "title": "Vrije tijd en expertgesprekken",
      "loc": "Connection Hub",
      "type": "Vrij"
    },
    {
      "id": "s11",
      "start": "15:30",
      "end": "16:15",
      "title": "From Assistant to Autopilot: The AI Spectrum",
      "loc": "Hall 12, Mainstage",
      "type": "Hoofdsessie",
      "code": "BRK221",
      "why": "Copilot Chat, Cowork, Copilot Studio en Agent 365. Hoe ontwikkelt de digitale assistent zich naar zelfstandig werkende agents? Let specifiek op Claude-integratie, maar presenteer die niet als gegarandeerd onderdeel van de sessie.",
      "topic": 0
    },
    {
      "id": "s12",
      "start": "16:15",
      "end": "16:40",
      "title": "Vrij rondkijken",
      "loc": "Connection Hub",
      "type": "Vrij"
    },
    {
      "id": "s13",
      "start": "16:40",
      "end": "16:55",
      "title": "Turn your data into production apps with Rayfin",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Hoofdsessie",
      "code": "LTG291",
      "why": "Applicaties bouwen met GitHub Copilot en de data ervan op een beheerde manier beschikbaar maken in Microsoft Fabric. Interessant voor vibe coding en productieapplicaties.",
      "topic": 4
    },
    {
      "id": "s14",
      "start": "16:55",
      "end": "17:00",
      "title": "Afronden",
      "loc": "",
      "type": "Vrij"
    },
    {
      "id": "s15",
      "start": "12:00",
      "end": "12:15",
      "title": "Fabric IQ: From rows to reliable answers",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Ontdek hoe semantische relaties kunnen bijdragen aan betrouwbare antwoorden uit bedrijfsdata.",
      "topic": 3
    },
    {
      "id": "s16",
      "start": "12:15",
      "end": "13:00",
      "title": "Optimize agents with Microsoft Foundry & GitHub Copilot",
      "loc": "Hall 12, Breakout 3",
      "type": "Alternatief",
      "why": "Bespreek hoe je agents evalueert en verbetert tijdens de ontwikkeling.",
      "topic": 3,
      "code": "BRK330-AMS"
    },
    {
      "id": "s17",
      "start": "12:20",
      "end": "12:35",
      "title": "Measuring real User Experience in Conversational AI",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Vraag hoe teams de gebruikerservaring van een AI-gesprek meten.",
      "topic": 2,
      "code": "LTG81-AMS"
    },
    {
      "id": "s18",
      "start": "13:00",
      "end": "13:15",
      "title": "Rabobank: From AI Chatbot to Agentic Financial Assistant",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Verken de stap van chatbot naar financiële assistent aan de hand van een praktijkvoorbeeld.",
      "topic": 6
    },
    {
      "id": "s19",
      "start": "13:20",
      "end": "14:05",
      "title": "Securing the Frontier: Defense in the Age of Agentic AI",
      "loc": "Hall 12, Breakout 2",
      "type": "Alternatief",
      "why": "Bespreek welke beveiligingsmaatregelen passen bij een groeiend AI-landschap.",
      "topic": 1,
      "code": "BRK250-AMS"
    },
    {
      "id": "s20",
      "start": "13:20",
      "end": "14:05",
      "title": "Your Frontier Transformation Roadmap: From AI Strategy to Execution",
      "loc": "Hall 12, Mainstage",
      "type": "Alternatief",
      "why": "Onderzoek hoe je AI-initiatieven vertaalt naar een uitvoerbaar jaarplan.",
      "topic": 6,
      "code": "BRK110-AMS"
    },
    {
      "id": "s21",
      "start": "13:40",
      "end": "13:55",
      "title": "Show, Don't Tell: Helping Teams Discover the Value of Copilot",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Verzamel voorbeelden waarmee teams zelf de waarde van Copilot ontdekken.",
      "topic": 2
    },
    {
      "id": "s22",
      "start": "14:00",
      "end": "14:15",
      "title": "Xebia: Stop writing code and start building the factory",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Verken hoe teams het bouwen en onderhouden van software kunnen organiseren.",
      "topic": 4
    },
    {
      "id": "s23",
      "start": "14:25",
      "end": "15:10",
      "title": "Turning AI into Outcomes",
      "loc": "Hall 12, Mainstage",
      "type": "Alternatief",
      "why": "Bespreek hoe je de opbrengst van AI-initiatieven zichtbaar maakt.",
      "topic": 5,
      "code": "BRK112-AMS"
    },
    {
      "id": "s24",
      "start": "14:40",
      "end": "14:55",
      "title": "The Copilot Adoption Playbook",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Zoek naar een adoptieaanpak die bruikbaar is voor verschillende afdelingen.",
      "topic": 2
    },
    {
      "id": "s25",
      "start": "15:00",
      "end": "15:15",
      "title": "Knowledge retrieval for AI agents with Foundry IQ",
      "loc": "Hall 11, Lightning Talk 1",
      "type": "Alternatief",
      "why": "Onderzoek hoe een agent informatie uit kennisbronnen terugvindt.",
      "topic": 3
    },
    {
      "id": "s26",
      "start": "15:20",
      "end": "15:35",
      "title": "Accelerate AI Value with Frontier Center of Excellence",
      "loc": "Hall 11, Lightning Talk 1",
      "type": "Alternatief",
      "why": "Vraag welke rollen en afspraken nodig zijn voor een klein expertisecentrum.",
      "topic": 6
    },
    {
      "id": "s27",
      "start": "15:20",
      "end": "15:35",
      "title": "GitHub Copilot App: enabling agentic workflow",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Verken hoe je het werk van coding agents organiseert.",
      "topic": 4
    },
    {
      "id": "s28",
      "start": "15:30",
      "end": "16:15",
      "title": "Building AI applications with Microsoft Databases and Fabric",
      "loc": "Hall 12, Breakout 2",
      "type": "Alternatief",
      "why": "Bespreek hoe applicaties met beheerde gegevensbronnen kunnen werken.",
      "topic": 3,
      "code": "BRK390-AMS"
    },
    {
      "id": "s29",
      "start": "15:40",
      "end": "15:55",
      "title": "From Slow Custom App to SQL Fix with Copilot and Azure Board",
      "loc": "Hall 11, Lightning Talk 2",
      "type": "Alternatief",
      "why": "Vraag hoe teams een verbetering van een app volgen van melding tot oplossing.",
      "topic": 4
    },
    {
      "id": "s30",
      "start": "16:00",
      "end": "16:15",
      "title": "Automating Business Processes with Copilot Studio",
      "loc": "Hall 11, Lightning Talk 1",
      "type": "Alternatief",
      "why": "Onderzoek welke processtappen je aan een agent kunt toevertrouwen.",
      "topic": 3
    },
    {
      "id": "s31",
      "start": "16:20",
      "end": "16:35",
      "title": "Dynamics 365 in your flow of work with Copilot Cowork",
      "loc": "Hall 11, Lightning Talk 1",
      "type": "Alternatief",
      "why": "Verken hoe Cowork aansluit op dagelijkse bedrijfsprocessen.",
      "topic": 0
    },
    {
      "id": "s32",
      "start": "16:40",
      "end": "16:55",
      "title": "Agentic Ops with GitHub Copilot App",
      "loc": "Hall 11, Lightning Talk 1",
      "type": "Alternatief",
      "why": "Bespreek wie verantwoordelijk blijft voor wijzigingen door coding agents.",
      "topic": 4,
      "code": "LTG282-AMS"
    },
    {
      "id": "ltg104",
      "type": "Alternatief",
      "title": "The future of government, built on trusted AI",
      "code": "LTG104-AMS",
      "start": "09:20",
      "end": "09:35",
      "loc": "Hall 11, Lightning Talk 1",
      "why": "Verken hoe de overheid vertrouwen en governance meeneemt bij de inzet van AI.",
      "topic": 0
    },
    {
      "id": "key102",
      "type": "Alternatief",
      "title": "Frontier Transformation-Keynote Livestream Overflow",
      "code": "KEY102-AMS",
      "start": "10:00",
      "end": "11:30",
      "loc": "Hall 12, Breakout 1",
      "why": "Volg dezelfde keynote via de officiële livestream in Breakout 1 en neem de ontwikkelingen rond AI en GitHub mee.",
      "topic": 6
    },
    {
      "id": "key103",
      "type": "Alternatief",
      "title": "Frontier Transformation-Keynote Livestream Overflow 2",
      "code": "KEY103-AMS",
      "start": "10:00",
      "end": "11:30",
      "loc": "Hall 12, Breakout 2",
      "why": "Volg dezelfde keynote via de officiële livestream in Breakout 2 en neem de ontwikkelingen rond AI en GitHub mee.",
      "topic": 6
    },
    {
      "id": "key104",
      "type": "Alternatief",
      "title": "Frontier Transformation-Keynote Livestream Overflow 3",
      "code": "KEY104-AMS",
      "start": "10:00",
      "end": "11:30",
      "loc": "Hall 12, Breakout 3",
      "why": "Volg dezelfde keynote via de officiële livestream in Breakout 3 en neem de ontwikkelingen rond AI en GitHub mee.",
      "topic": 6
    },
    {
      "id": "brk270",
      "type": "Alternatief",
      "title": "Transform business processes with AI",
      "code": "BRK270-AMS",
      "start": "12:15",
      "end": "13:00",
      "loc": "Hall 12, Breakout 1",
      "why": "Zoek voorbeelden van procesverbetering waarmee je de waarde van AI kunt onderbouwen.",
      "topic": 5
    },
    {
      "id": "brk024",
      "type": "Alternatief",
      "title": "Power the next frontier of AI with Celonis Process IQ and Microsoft",
      "code": "BRK024-AMS",
      "start": "13:20",
      "end": "14:05",
      "loc": "Hall 12, Breakout 1",
      "why": "Bespreek hoe procesinformatie agents kan helpen om knelpunten in bedrijfsprocessen te herkennen.",
      "topic": 2
    },
    {
      "id": "ltg030",
      "type": "Alternatief",
      "title": "RAG at its limits: How to tackle context, latency, and costs",
      "code": "LTG030-AMS",
      "start": "14:20",
      "end": "14:35",
      "loc": "Hall 11, Lightning Talk 1",
      "why": "Verdiep je in context, responstijd en API-kosten wanneer je een RAG-toepassing in productie neemt.",
      "topic": 5
    },
    {
      "id": "brk241",
      "type": "Alternatief",
      "title": "Building Smarter Agents with Work IQ",
      "code": "BRK241-AMS",
      "start": "14:25",
      "end": "15:10",
      "loc": "Hall 12, Breakout 1",
      "why": "Onderzoek hoe werkcontext agents relevanter maakt en welke gegevens je daarvoor wilt ontsluiten.",
      "topic": 3
    },
    {
      "id": "brk002",
      "type": "Alternatief",
      "title": "Build secure, sovereign AI with NVIDIA and Microsoft",
      "code": "BRK002-AMS",
      "start": "15:30",
      "end": "16:15",
      "loc": "Hall 12, Breakout 3",
      "why": "Vergelijk ontwerpkeuzes voor soevereine AI met je vragen over zeggenschap en dataverwerking.",
      "topic": 0
    },
    {
      "id": "brk280",
      "type": "Alternatief",
      "title": "From legacy to AI-ready with agentic modernization on Azure",
      "code": "BRK280-AMS",
      "start": "15:30",
      "end": "16:15",
      "loc": "Hall 12, Breakout 1",
      "why": "Ontdek welke stappen bestaande applicaties geschikt kunnen maken voor agents.",
      "topic": 3
    }
  ],
  "groups": [
    {
      "name": "Claude & Security",
      "nl": [
        "Hoe kunnen we Claude veilig beschikbaar stellen binnen een Europese onderneming?",
        "Valt Claude inmiddels daadwerkelijk binnen de EU Data Boundary, inclusief Copilot Cowork?",
        "Welke verschillen bestaan er tussen Claude binnen Microsoft 365 Copilot, GitHub Copilot en Microsoft Foundry?",
        "Welke afspraken gelden voor dataretentie en modeltraining?",
        "Kunnen we modelselectie beperken op basis van Purview sensitivity labels?",
        "Kunnen we zien welk model welke bedrijfsdata heeft verwerkt?",
        "Hoe voorkomen we ongeautoriseerde acties en prompt injection?"
      ],
      "en": [
        "How can we safely offer Claude within a European enterprise?",
        "Does the EU Data Boundary cover Claude, including Copilot Cowork?",
        "How does Claude differ across Microsoft 365 Copilot, GitHub Copilot and Microsoft Foundry?",
        "What terms apply to retention and model training?",
        "Can Purview sensitivity labels restrict model selection?",
        "Can we audit which model processed which business data?",
        "How can we prevent unauthorized actions and prompt injection?"
      ]
    },
    {
      "name": "Shadow AI",
      "nl": [
        "Kunnen jullie live demonstreren welke niet-goedgekeurde AI-tools onze medewerkers gebruiken?",
        "Kunnen we persoonlijk gebruik van Claude, ChatGPT en AI-codingtools detecteren?",
        "Kunnen we zien welke soorten bedrijfsdata worden gedeeld?",
        "Welke mogelijkheden bieden Defender, Purview en Agent 365?",
        "Welke bestaande licenties kunnen we hiervoor benutten?"
      ],
      "en": [
        "Can you demonstrate which unapproved AI tools employees use?",
        "Can we detect personal use of Claude, ChatGPT and AI coding tools?",
        "Can we identify the types of business data being shared?",
        "What can Defender, Purview and Agent 365 do?",
        "Which existing licenses can we use?"
      ]
    },
    {
      "name": "AI-adoptie",
      "nl": [
        "Kunnen jullie een dashboard demonstreren waarmee we AI-gebruik én gerealiseerde waarde meten?",
        "Actieve en terugkerende gebruikers.",
        "Gebruiksfrequentie en gebruiksdiepte.",
        "Adoptie per afdeling en platform.",
        "Productiviteitsverbetering.",
        "Gebruikerssentiment.",
        "Meting buiten het Microsoft-ecosysteem.",
        "Standaard nulmeting en maturity assessment."
      ],
      "en": [
        "Can you demonstrate a dashboard measuring AI usage and realized value?",
        "How do we measure active and returning users?",
        "How do we measure frequency and depth of use?",
        "Can we see adoption by department and platform?",
        "How do we measure productivity improvements?",
        "How do we assess user sentiment?",
        "Can we measure usage outside Microsoft?",
        "Is there a standard baseline and maturity assessment?"
      ]
    },
    {
      "name": "AI App Factory",
      "nl": [
        "Hebben jullie een standaardarchitectuur waarmee medewerkers veilig zelfstandig AI-applicaties kunnen bouwen?",
        "Wanneer kies je Power Apps, Copilot Studio, Foundry of maatwerk?",
        "Hoe organiseer je een veilige selfservice-ontwikkelomgeving?",
        "Hoe bied je herbruikbare API- en MCP-koppelingen aan?",
        "Hoe ontsluit je Salesforce en andere bedrijfsplatformen met behoud van gebruikersautorisaties?",
        "Hoe regel je hosting, monitoring en deployment?"
      ],
      "en": [
        "Do you have a reference architecture for employees to build AI applications safely?",
        "When should we choose Power Apps, Copilot Studio, Foundry or custom development?",
        "How do we provide a secure self-service development environment?",
        "How do we offer reusable API and MCP connections?",
        "How can we connect Salesforce and other platforms while preserving user permissions?",
        "How should we organize hosting, monitoring and deployment?"
      ]
    },
    {
      "name": "Vibe Coding Governance",
      "nl": [
        "Hoe houden we grip op honderden door medewerkers gebouwde applicaties?",
        "Centraal applicatieregister.",
        "Verplicht eigenaarschap.",
        "GitHub-repositories en versiebeheer.",
        "Geautomatiseerde securitychecks.",
        "Codekwaliteit en testen.",
        "Deployment en monitoring.",
        "Onderhoud wanneer de maker vertrekt.",
        "AI inzetten voor onderhoud en verbetering.",
        "Mogelijkheden van Rayfin."
      ],
      "en": [
        "How do we govern hundreds of employee-built applications?",
        "Can we maintain a central application register?",
        "How can we require a named owner?",
        "How do we manage GitHub repositories and version control?",
        "Which security checks can we automate?",
        "How do we ensure code quality and testing?",
        "How should we deploy and monitor apps?",
        "Who maintains an app after its creator leaves?",
        "How can AI help maintain and improve apps?",
        "Where could Rayfin help?"
      ]
    },
    {
      "name": "AI Value & Cost Optimization",
      "nl": [
        "Hoe maximaliseren we de waarde van AI zonder onnodige extra kosten?",
        "Kosten per model, agent, applicatie en afdeling.",
        "Bestaande licenties en entitlements optimaal benutten.",
        "Modelrouting en meerdere AI-modellen.",
        "Agent 365 en beheer van externe agents.",
        "Batchprocessing en nachtelijke AI-workloads.",
        "Autonome coding agents en Dark Factory."
      ],
      "en": [
        "How can we maximize AI value while avoiding unnecessary costs?",
        "Can we track costs by model, agent, app and department?",
        "How can we make full use of existing licenses and entitlements?",
        "How can we route requests across models?",
        "How can Agent 365 help manage external agents?",
        "Which workloads suit batch or overnight processing?",
        "What role could autonomous coding agents and Dark Factory play?"
      ]
    },
    {
      "name": "AI Hub & Center of Excellence",
      "nl": [
        "Hoe richt je een kleine centrale AI Hub in die een hele organisatie faciliteert?",
        "Business blijft eigenaar van use-cases.",
        "Centrale standaarden en herbruikbare bouwblokken.",
        "Governance en risicobeoordeling.",
        "AI-literacy, champions en trainingen.",
        "AI-challenges en workshops.",
        "Microsoft-referentiearchitecturen en frameworks.",
        "Beschikbare Microsoft-ondersteuning en accelerators."
      ],
      "en": [
        "How can a small central AI Hub support an entire organization?",
        "How can business teams retain ownership of use cases?",
        "What central standards and reusable components do we need?",
        "How should we organize governance and risk assessment?",
        "How can we support AI literacy, champions and training?",
        "How should we run AI challenges and workshops?",
        "Which Microsoft reference architectures and frameworks apply?",
        "Which Microsoft support and accelerators are available?"
      ]
    }
  ],
  "features": [
    [
      "Copilot Cowork",
      "complexe werkzaamheden delegeren aan AI"
    ],
    [
      "Claude",
      "alternatieve modelkeuze en security"
    ],
    [
      "Agent 365",
      "centraal beheer en monitoring van agents"
    ],
    [
      "Microsoft Foundry",
      "AI-apps ontwikkelen, evalueren en deployen"
    ],
    [
      "GitHub Copilot App",
      "meerdere coding agents parallel inzetten"
    ],
    [
      "Rayfin",
      "AI-gebouwde applicaties met beheerde bedrijfsdata"
    ],
    [
      "Foundry IQ",
      "kennisbronnen ontsluiten"
    ],
    [
      "Fabric IQ",
      "bedrijfsdata en semantische relaties"
    ],
    [
      "Work IQ",
      "werkcontext en organisatiekennis"
    ],
    [
      "Copilot Studio",
      "agents, skills en workflows"
    ],
    [
      "Defender for Cloud Apps",
      "Shadow AI Discovery"
    ],
    [
      "Microsoft Purview",
      "classificatie, DLP en AI-governance"
    ],
    [
      "Copilot Dashboard en Viva Insights",
      "adoptie en waardemeting"
    ],
    [
      "FinOps for AI",
      "kosten en waarde optimaliseren"
    ],
    [
      "MCP",
      "veilig ontsluiten van bedrijfsplatformen"
    ],
    [
      "Dark Factory",
      "autonome softwareontwikkeling en nachtelijke AI-workloads"
    ]
  ],
  "goals": [
    "Referentiearchitectuur voor een AI App Factory.",
    "Dashboard voor AI-adoptie en waardemeting.",
    "Demonstratie van Shadow AI Discovery.",
    "Governanceframework voor vibe-gecodeerde apps.",
    "Duidelijkheid over Claude en Europese dataverwerking.",
    "Inzicht in Agent 365.",
    "Aanpak voor AI Value & Cost Optimization.",
    "Relevante contacten en ondersteuning van Microsoft."
  ],
  "fallbacks": {
    "s1": [
      "ltg104"
    ],
    "s3": [
      "key102",
      "key103",
      "key104"
    ],
    "s5": [
      "s16",
      "s17",
      "brk270"
    ],
    "s7": [
      "s19",
      "s20",
      "brk024"
    ],
    "s9": [
      "ltg030",
      "brk241",
      "s23"
    ],
    "s11": [
      "s28",
      "brk002",
      "brk280"
    ],
    "s13": [
      "s32"
    ]
  }
};
