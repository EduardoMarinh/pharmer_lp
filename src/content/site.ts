export const site = {
  brand: "PHARMER",
  whatsappE164: "5596991788432",
  phoneDisplay: "(96) 99178-8432",
  email: "pharmer.ap@gmail.com",
  nav: [
    { href: "#home", label: "Home" },
    { href: "#quem-somos", label: "Quem Somos" },
    { href: "#servicos", label: "Serviços" },
    { href: "#parceiros", label: "Parceiros" },
    { href: "#contato", label: "Contato" },
  ],
  hero: {
    title: "Sua Saúde em Primeiro Lugar",
    subtitle: "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos.",
    ctaPrimary: "Falar no WhatsApp",
    ctaSecondary: "Quem somos",
  },
  about: {
    id: "quem-somos",
    title: "Quem Somos",
    paragraphs: [
      "A PHARMER é uma distribuidora nacional de OPMEs e correlatos cirúrgicos, comprometida com a excelência, inovação e confiança no atendimento a médicos, clínicas e hospitais em todo o Brasil.",
      "Nossa empresa se destaca pela qualidade dos produtos oferecidos e pela rapidez no atendimento, garantindo que profissionais da saúde tenham acesso aos melhores equipamentos e materiais para seus procedimentos.",
    ],
    commitment: "Compromisso com a saúde",
  },
  services: {
    id: "servicos",
    title: "Nossos Serviços",
    intro:
      "Oferecemos soluções completas em OPMEs e correlatos cirúrgicos com excelência e confiabilidade",
    items: [
      {
        key: "ortho" as const,
        title: "OPMEs Ortopédicas",
        description:
          "Órteses, Próteses e Materiais Especiais para cirurgias ortopédicas de alta complexidade",
        bullets: [
          "Implantes de joelho",
          "Implantes de quadril",
          "Placas e parafusos",
          "Materiais de coluna",
        ],
      },
      {
        key: "surgical" as const,
        title: "Correlatos Cirúrgicos",
        description:
          "Instrumentais e materiais auxiliares para procedimentos cirúrgicos diversos",
        bullets: [
          "Instrumentais cirúrgicos",
          "Fios de sutura",
          "Materiais descartáveis",
          "Equipamentos auxiliares",
        ],
      },
      {
        key: "logistics" as const,
        title: "Logística Especializada",
        description:
          "Distribuição nacional com armazenamento controlado e rastreabilidade total",
        bullets: [
          "Entrega em todo Brasil",
          "Armazenamento controlado",
          "Rastreamento em tempo real",
          "Gestão de estoque",
        ],
      },
      {
        key: "support" as const,
        title: "Suporte Técnico",
        description:
          "Assessoria técnica especializada e treinamentos para profissionais da saúde",
        bullets: [
          "Consultoria técnica",
          "Treinamentos",
          "Suporte 24h",
          "Acompanhamento pós-venda",
        ],
      },
    ],
  },
  quality: {
    title: "Qualidade Certificada",
    body: "Todos os nossos produtos possuem certificação ANVISA e seguem os mais rigorosos padrões de qualidade e segurança.",
    points: [
      "Certificação ANVISA",
      "ISO 13485 - Qualidade em Dispositivos Médicos",
      "Rastreabilidade completa dos produtos",
    ],
  },
  partners: {
    id: "parceiros",
    title: "Nossos Parceiros",
    intro:
      "Trabalhamos com uma ampla rede de parceiros para garantir o melhor atendimento em todo o Brasil",
    stat: "Mais de 500 parceiros ativos em todo o Brasil",
    items: [
      {
        title: "Hospitais Públicos",
        description: "Parcerias com hospitais da rede pública",
      },
      {
        title: "Clínicas Especializadas",
        description: "Atendimento a clínicas ortopédicas",
      },
      {
        title: "Cirurgiões Ortopedistas",
        description: "Fornecimento direto para especialistas",
      },
      {
        title: "Rede Privada",
        description: "Hospitais e clínicas da rede privada",
      },
    ],
  },
  contact: {
    id: "contato",
    title: "Entre em Contato",
    intro:
      "Estamos prontos para atender suas necessidades em OPMEs e correlatos cirúrgicos",
    hours: {
      title: "Horário de Atendimento",
      weekdays: "Segunda à Sexta: 8h às 18h",
      saturday: "Sábado: 8h às 12h",
      emergency: "Emergências: 24h via WhatsApp",
    },
  },
} as const;
