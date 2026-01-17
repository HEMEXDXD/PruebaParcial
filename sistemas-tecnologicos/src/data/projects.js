const projects = [
  {
    id: 1,
    name: "SmartFarm IoT",
    area: "IoT",
    shortDesc: "Monitoreo agrícola inteligente con sensores en tiempo real para optimizar cultivos.",
    longDesc: "SmartFarm IoT es una solución completa de agricultura inteligente que utiliza sensores de humedad, temperatura, pH y luminosidad conectados a través de LoRaWAN. Los datos se procesan en tiempo real usando algoritmos de predicción para optimizar riego, fertilización y cosecha. Incluye dashboard web responsive y notificaciones push.",
    technologies: ["React", "Node.js", "LoRaWAN", "MQTT", "Chart.js", "MongoDB"],
    images: [
      "/images/smartfarm1.jpg",
      "/images/smartfarm2.jpg",
      "/images/smartfarm3.jpg"
    ],
    status: "Finalizado",
    impact: "Alto"
  },
  {
    id: 2,
    name: "SafeNet",
    area: "Seguridad",
    shortDesc: "Plataforma de ciberseguridad proactiva para proteger a pequeñas empresas.",
    longDesc: "SafeNet es un sistema de seguridad perimetral que utiliza inteligencia artificial para detectar amenazas en tiempo real. Analiza patrones de tráfico, detecta anomalías y bloquea ataques DDoS, phishing y malware. Incluye panel de administración multiusuario y reportes automatizados.",
    technologies: ["Python", "TensorFlow", "Docker", "PostgreSQL", "React", "FastAPI"],
    images: [
      "/images/safenet1.jpg",
      "/images/safenet2.jpg",
      "/images/safenet3.jpg"
    ],
    status: "En Desarrollo",
    impact: "Alto"
  },
  {
    id: 3,
    name: "EduBot",
    area: "IA",
    shortDesc: "Asistente virtual educativo que adapta contenido a niños de primaria.",
    longDesc: "EduBot utiliza procesamiento de lenguaje natural para responder preguntas de estudiantes de primaria. Adapta el contenido según el nivel de aprendizaje, incluye juegos educativos, evaluaciones interactivas y reportes para padres. Compatible con voz y texto.",
    technologies: ["OpenAI API", "Python", "React", "Web Speech API", "Firebase"],
    images: [
      "/images/edubot1.jpg",
      "/images/edubot2.jpg",
      "/images/edubot3.jpg"
    ],
    status: "Propuesto",
    impact: "Medio"
  },
  {
    id: 4,
    name: "RedSwift",
    area: "Redes",
    shortDesc: "Optimizador inteligente de redes LAN para instituciones educativas.",
    longDesc: "RedSwift analiza el tráfico de red en tiempo real, identifica cuellos de botella y optimiza el ancho de banda. Utiliza algoritmos de machine learning para prevenir congestiones y mejorar la velocidad de conexión. Incluye mapa de red en tiempo real y alertas proactivas.",
    technologies: ["Python", "Scapy", "Django", "Chart.js", "WebSockets", "Redis"],
    images: [
      "/images/redswift1.jpg",
      "/images/redwift2.png",
      "/images/redwift3.jpg"
    ],
    status: "Finalizado",
    impact: "Medio"
  },
  {
    id: 5,
    name: "EcoTrack",
    area: "Web",
    shortDesc: "Dashboard interactivo para trazabilidad ecológica de residuos sólidos.",
    longDesc: "EcoTrack permite a las instituciones registrar, monitorear y analizar la generación de residuos sólidos. Utiliza geolocalización para rutas de recolección optimizadas, genera reportes de sostenibilidad y certificados de reducción de carbono. Incluye app móvil para recolectores.",
    technologies: ["Vue.js", "Node.js", "Mapbox", "PostgreSQL", "JWT", "Express"],
    images: [
      "/images/eco1.jpg",
      "/images/eco2.jpg",
      "/images/eco3.jpg"
    ],
    status: "En Desarrollo",
    impact: "Bajo"
  },
  {
    id: 6,
    name: "CodeLearn",
    area: "Software",
    shortDesc: "Plataforma gamificada para aprender programación desde cero.",
    longDesc: "CodeLearn enseña programación mediante lecciones interactivas, desafíos diarios y proyectos reales. Incluye sistema de puntos, tablas de clasificación, certificados digitales y mentoría virtual. Compatible con Python, JavaScript y C++.",
    technologies: ["React", "Node.js", "Docker", "MongoDB", "WebRTC", "Socket.io"],
    images: [
      "/images/code1.jpg",
      "/images/code2.jpg",
      "/images/code3.jpg"
    ],
    status: "Finalizado",
    impact: "Alto"
  }
];

export default projects;