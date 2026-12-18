export const STORAGE_KEY = "cpps_gestao_vista_v3";
export const ROTATION_SECONDS = 24;
const todayISO = new Date().toISOString().slice(0, 10);

export const DEFAULT_STATE = {
  coffee: "Cheio",
  agenda: [
    { id: "a1", date: todayISO, time: "09:30", title: "Reunião de Alinhamento NEQ / NPS / NAPE", owner: "Coordenação CPPS", local: "Sala 4 · CPPS", status: "Em andamento" },
    { id: "a2", date: todayISO, time: "14:00", title: "Oficina de Educação Permanente em Equidade", owner: "Júlio Barros", local: "CS Oeste", status: "Confirmado" },
    { id: "a3", date: todayISO, time: "16:00", title: "Revisão do Boletim Epidemiológico", owner: "Gisele Martins", local: "Online", status: "Confirmado" },
    { id: "a4", date: "2026-12-18", time: "10:00", title: "Articulação Intersetorial Território", owner: "Equipe NPS", local: "Auditório SMS", status: "Agendado" }
  ],
  ausencias: [
    { id: "u1", name: "Ana Paula", team: "NEQ", type: "Trabalho em campo", period: "Hoje · 08h às 17h", today: true, note: "Visita técnica em Coordenadoria" },
    { id: "u2", name: "Lucas Mendes", team: "NAPE/NAP", type: "Férias", period: "14/12 a 28/12", today: true, note: "Substituição: equipe NAPE" },
    { id: "u3", name: "Carla Ribeiro", team: "NPS", type: "Teletrabalho", period: "Hoje · turno tarde", today: true, note: "Consolidação de indicadores" },
    { id: "u4", name: "Rafael Costa", team: "NEQ", type: "Folga", period: "18/12 (sexta)", today: false, note: "Compensação de banco de horas" }
  ],
  politicas: [
    { id: "p1", name: "Saúde da População Negra", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Consolidação das ações pós-Novembro Negro e encerramento da turma de Promotores Jovens.", next: "Publicação do relatório anual", photo: "" },
    { id: "p2", name: "Saúde da População em Situação de Rua", nucleus: "NEQ", owner: "Equipe NEQ", status: "Evento próximo", update: "Articulação com Consultório na Rua para ações integradas de verão.", next: "Reunião de rede na próxima semana", photo: "" },
    { id: "p3", name: "Saúde da População Indígena", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Mapeamento de demandas nas aldeias e fortalecimento do cuidado intercultural.", next: "Visita territorial programada", photo: "" },
    { id: "p4", name: "Saúde das Pessoas Privadas de Liberdade", nucleus: "NEQ", owner: "Equipe NEQ", status: "Aguardando retorno", update: "Alinhamento de fluxos de referência com a atenção primária.", next: "Retorno técnico intersetorial", photo: "" },
    { id: "p5", name: "Saúde da População LGBT", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Revisão técnica de material de acolhimento e cuidado integral.", next: "Validação final da cartilha", photo: "" },
    { id: "p6", name: "Saúde da Pessoa Imigrante", nucleus: "NEQ", owner: "Equipe NEQ", status: "Em curso", update: "Ampliação de materiais multilíngues de orientação ao acesso no SUS.", next: "Atualização dos canais digitais", photo: "" },
    { id: "p7", name: "PICS (Práticas Integrativas)", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Organização dos registros de oferta de práticas nos serviços municipais.", next: "Encontro de facilitadores", photo: "" },
    { id: "p8", name: "DANTS", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Monitoramento de indicadores de doenças e agravos não transmissíveis.", next: "Fechamento do quadrimestre", photo: "" },
    { id: "p9", name: "Saúde da Pessoa com Deficiência (PCD)", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Qualificação da acessibilidade comunicacional nos serviços.", next: "Oficina com equipes", photo: "" },
    { id: "p10", name: "Amamentação", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Apoio às salas de amamentação e capacitação da rede básica.", next: "Monitoramento semestral", photo: "" },
    { id: "p11", name: "Alimentação e Nutrição", nucleus: "NPS", owner: "Equipe NPS", status: "Em curso", update: "Acompanhamento das ações de promoção da alimentação saudável.", next: "Campanha de verão", photo: "" },
    { id: "p12", name: "Programa Saúde na Escola (PSE)", nucleus: "NPS", owner: "Equipe NPS", status: "Evento próximo", update: "Planejamento do calendário anual de atividades junto às escolas.", next: "Reunião com Educação", photo: "" },
    { id: "p13", name: "Saúde do Homem", nucleus: "NAPE/NAP", owner: "Equipe NAPE", status: "Em curso", update: "Fortalecimento do acesso e prevenção na atenção primária.", next: "Avaliação de indicadores", photo: "" },
    { id: "p14", name: "Saúde da Mulher", nucleus: "NAPE/NAP", owner: "Equipe NAPE", status: "Em curso", update: "Qualificação das linhas de cuidado e pré-natal no município.", next: "Reunião do comitê técnico", photo: "" },
    { id: "p15", name: "Saúde da Criança e Adolescente", nucleus: "NAPE/NAP", owner: "Equipe NAPE", status: "Em curso", update: "Articulação da rede de proteção e cuidado integral.", next: "Alinhamento com CAPSi", photo: "" },
    { id: "p16", name: "Primeira Infância Melhor (PIM)", nucleus: "NAPE/NAP", owner: "Equipe NAPE", status: "Em curso", update: "Acompanhamento territorial dos visitadores e famílias.", next: "Encontro mensal de supervisão", photo: "" },
    { id: "p17", name: "Saúde da Pessoa Idosa", nucleus: "NAPE/NAP", owner: "Equipe NAPE", status: "Respiro necessário", update: "Atualização do diagnóstico de cuidado à pessoa idosa nos territórios.", next: "Retomada de grupo condutor", photo: "" }
  ],
  mural: [
    { id: "m1", type: "Comunicado", title: "Fechamento de agendas de dezembro", text: "Favor registrar férias, folgas e saídas externas até sexta-feira às 16h para manter o painel atualizado." },
    { id: "m2", type: "Campanha", title: "Cuidados no calor em Porto Alegre", text: "Reforçar orientações de hidratação e atenção redobrada às populações vulneráveis durante as ondas de calor." },
    { id: "m3", type: "Interno", title: "Atualização direta do seu PC", text: "Qualquer pessoa das 17 políticas pode pressionar a tecla E neste painel para atualizar sua frente." }
  ],
  birthdays: [
    { name: "Equipe CPPS · Fechamento do ano", date: "18/12" },
    { name: "Aniversariantes de Dezembro", date: "Mês todo" }
  ],
  poll: {
    question: "Trilha sonora da sexta na CPPS?",
    options: [
      { label: "Samba / Partido-alto", votes: 7 },
      { label: "R&B e Black Music", votes: 5 },
      { label: "MPB tranquila", votes: 3 }
    ]
  },

    music: {
    enabled: true,
    title: "Trilha CPPS",
    subtitle: "Samba, Partido-alto & R&B",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUsuxWHRQd?utm_source=generator&theme=0"
  },
  memes: [
    "Alerta da CPPS: a garrafa térmica de café está operando em modo de sobrevivência.",
    "Status do servidor: funcionando à base de café, planilha e força de vontade.",
    "Lembrete amigável: quem não atualizou sua agenda hoje paga o próximo bolo.",
    "Atenção: o modo sexta-feira será desbloqueado automaticamente às 17h."
  ]
};


