/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export const STORAGE_KEY = "cpps_gestao_vista_v4";
export const ROTATION_SECONDS = 24;

export const DEFAULT_STATE = {
  coffee: "Cheio",
    music: {
    enabled: true,
    title: "Trilha CPPS",
    subtitle: "Playlist atual",
    embedUrl: "https://open.spotify.com/embed/playlist/1rauLxNotUgb1NW2jXUr17?utm_source=generator&si=a4cb00d249ca41c2&theme=0"
  
  },
  equipe: [
    { id: "w1", name: "Bruna da Silva Kehl Fornazieri", role: "Assistente Administrativo", nucleus: "CPPS-DAPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w2", name: "Gisele Gomes", role: "Auxiliar de Enfermagem", nucleus: "CPPS-DAPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w3", name: "Rosimeri Macedo Fagundes", role: "Assistente Administrativo", nucleus: "CPPS-DAPS", ch: "40h", vinculo: "servidor", note: "" },

    { id: "w4", name: "Andrea Christello Mileski", role: "Terapeuta Ocupacional", nucleus: "NEQ", ch: "40h", vinculo: "servidor", note: "Adida - FASC" },
    { id: "w5", name: "Rita Buttes Silva", role: "Terapeuta Ocupacional", nucleus: "NEQ", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w6", name: "Rodrigo Ciconet Dornelles", role: "Professor M5", nucleus: "NEQ", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w7", name: "Veridiana Farias Machado", role: "Monitora", nucleus: "NEQ", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w8", name: "Julio Cesar Conceição de Barros", role: "Auxiliar de Enfermagem", nucleus: "NEQ/NAPE", ch: "40h", vinculo: "servidor", note: "Atuação integrada NEQ/NAPE" },

    { id: "w9", name: "Aline Almeida Silva Bonatto", role: "Professor M5", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w10", name: "Annelise Barreto Krause", role: "Nutricionista", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w11", name: "Cíntia dos Santos Costa", role: "Nutricionista", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w12", name: "Denise Zulmira Beuren", role: "Assistente Social", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w13", name: "Fernanda Kerbes", role: "Psicóloga", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w14", name: "Georgia Volkmer", role: "Assistente Social", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w15", name: "Marcia da Silva Jacobsen", role: "Assessor VI", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w16", name: "Sonia Silvestrin", role: "Enfermeira", nucleus: "NPS", ch: "30h", vinculo: "servidor", note: "" },

    { id: "w17", name: "Clesia Micaele Ziemann", role: "Enfermeira", nucleus: "NAPE", ch: "40h", vinculo: "servidor", note: "" },
    { id: "w18", name: "Marcia Grutcki", role: "Médica GO", nucleus: "NAPE", ch: "20h", vinculo: "servidor", note: "" },
    { id: "w19", name: "Paula Xavier", role: "Médica Pediatra", nucleus: "NAPE", ch: "20h", vinculo: "servidor", note: "" },
    { id: "w20", name: "Rosa Maria Rimolo Vilarino", role: "Psicóloga", nucleus: "NAPE", ch: "40h", vinculo: "servidor", note: "" },

    { id: "w21", name: "Melissa Soares Pires", role: "Auxiliar de Enfermagem", nucleus: "PIMPIÁ", ch: "40h", vinculo: "servidor", note: "AE Santa Marta" }
  ],
  agenda: [],
  ausencias: [],
  politicas: [
    { id: "p1", name: "Saúde da População Negra", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p2", name: "Saúde da População em Situação de Rua", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p3", name: "Saúde da População Indígena", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p4", name: "Saúde das Pessoas Privadas de Liberdade", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p5", name: "Saúde da População LGBT", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p6", name: "Saúde da Pessoa Imigrante", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p7", name: "PICS (Práticas Integrativas)", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p8", name: "DANTS", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p9", name: "Saúde da Pessoa com Deficiência (PCD)", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p10", name: "Amamentação", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p11", name: "Alimentação e Nutrição", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p12", name: "Programa Saúde na Escola (PSE)", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p13", name: "Saúde do Homem", nucleus: "NAPE", owner: "Equipe NAPE", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p14", name: "Saúde da Mulher", nucleus: "NAPE", owner: "Equipe NAPE", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p15", name: "Saúde da Criança e Adolescente", nucleus: "NAPE", owner: "Equipe NAPE", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p16", name: "Primeira Infância Melhor (PIM)", nucleus: "NAPE", owner: "Equipe NAPE", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" },
    { id: "p17", name: "Saúde da Pessoa Idosa", nucleus: "NAPE", owner: "Equipe NAPE", status: "Em curso", update: "Atualize o status desta frente no Modo Gestão (tecla E).", next: "A definir", photo: "" }
  ],
  mural: [
    {
      id: "m1",
      type: "Interno",
      title: "Atualização direta do seu PC",
      text: "Qualquer pessoa das 17 políticas pode pressionar a tecla E neste painel para cadastrar agendas, ausências ou editar o organograma."
    }
  ],
  birthdays: [],
  poll: {
    question: "Trilha sonora da sexta na CPPS?",
    options: [
      { label: "Samba / Partido-alto", votes: 0 },
      { label: "R&B e Black Music", votes: 0 },
      { label: "MPB tranquila", votes: 0 }
    ]
  },
  memes: [
    "Alerta da CPPS: a garrafa térmica de café está operando em modo de sobrevivência.",
    "Lembrete amigável: quem não atualizou sua agenda hoje paga o próximo bolo.",
    "Atenção: o modo sexta-feira será desbloqueado automaticamente às 17h."
  ]
};
