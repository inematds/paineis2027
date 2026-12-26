// Dados INVENTADOS da Central, no formato de GET /api/painel/central do openpcbotv3. Nada aqui veio de uma máquina real.
export function dadosCentral(agora = Math.floor(Date.now() / 1000)) {
  const h = (n) => agora - Math.round(n * 3600), em = (n) => agora + Math.round(n * 3600);
  const zero = new Date(agora * 1000); zero.setHours(0, 0, 0, 0);
  const passou = (agora - zero / 1000) / 3600, dia = (f) => Math.round(zero / 1000 + passou * f * 3600); // fração do dia já vivido
  const CL = ['claude-opus-5-6', 'claude-sonnet-5-6'], CX = ['gpt-6.3-astra', 'gpt-6.2-sol'];
  const lim = (s, c) => [{ nome: 'Semana (todos)', pct: s, reset_em: em(60), dias: 2 }, { nome: '5 horas', pct: c, reset_em: em(2), dias: 0 }];
  const et = (etapa, motor, nivel, q = null) => ({ etapa, motor, modelo: motor === 'claude' ? CL[nivel === 'MENOR' ? 1 : 0] : CX[nivel === 'SUPER' ? 0 : 1], esforco: 'medium', nivel, esforco_proprio: false, ajuste: 'tudo', motivo: null, q });
  const si = (id, nome, estado, n, rot, frase) => ({ id, nome, estado, n: [n, rot], frase });
  const papel = (motor, modelo, esforco) => ({ motor, modelo, esforco, conta_claude: 'casa', gravado: true, opcoes: { claude: CL, codex: CX }, esforcos: { claude: ['', 'low', 'medium', 'high'], codex: ['', 'low', 'medium', 'high'] }, contas: ['casa', 'loja'] });
  const ultima = 4, hist = Array.from({ length: 97 }, (_, i) => [agora - (96 - i) * 900, Math.round(62 + 14 * Math.sin(i / 11) + (i > 70 ? 6 : 0))]);
  const contaLim = (plat, conta, ativa, pct) => ({ plat, conta, ativa, pct, janela: 'semana', reset: em(60), idade: 120, bloqueada: false, janelas: [{ nome: 'semana', pct, reset: em(60), manda: true }], visto: pct, login: true });
  return {
    em: agora, versao: 'demonstração', ok: true,
    contas: [
      { plat: 'claude', conta: 'casa', ativa: true, parada: false, limites: lim(46, 31), idade_s: 90 },
      { plat: 'claude', conta: 'loja', ativa: false, parada: false, limites: lim(12, 0), idade_s: 600 },
      { plat: 'codex', conta: 'casa', ativa: true, parada: false, limites: lim(71, 18), idade_s: 200 }],
    ativa: { claude: 'casa', codex: 'casa' },
    padrao: { claude: { modelo: CL[0], esforco: 'low' }, codex: { modelo: CX[1], esforco: 'medium' } },
    niveis: [['SUPER', CL[0], 'high', CX[0], 'medium'], ['TOPO', CL[0], 'medium', CX[1], 'high'], ['EXECUTOR', CL[0], 'low', CX[1], 'medium'], ['MENOR', CL[1], null, CX[1], 'low']].map(([nivel, claude, claude_esforco, codex, codex_esforco]) => ({ nivel, claude, claude_esforco, codex, codex_esforco, ollama: null })),
    modelos: { claude: CL, codex: CX }, modelo_imagem: CX[0],
    papeis: { traducao: { ...papel('claude', CL[1], 'low'), esforcos: ['', 'low', 'medium', 'high'] }, critico: papel('codex', CX[0], 'low'), revisor: papel('codex', CX[1], 'medium') }, critico_reserva: '',
    recursos: [{ id: 'TRANSCRICAO', nome: 'Transcrição', nota: 'legendas dos vídeos da loja', atual: 'whisper-local:large-v3', reserva: '', motores: ['whisper-local:large-v3'], reservas: ['whisper-local:large-v3'] }, { id: 'IMAGEM', nome: 'Imagem', nota: 'fotos do cardápio', atual: 'codex', reserva: '', motores: ['codex'], reservas: ['codex'] }],
    usos_imagem: { motores: ['codex'], usos: [{ id: 'CARDAPIO', nome: 'cardápio', motor: '' }] },
    voz: { atual: 'edge:pt-BR-FranciscaNeural', reserva: '', opcoes: ['edge:pt-BR-FranciscaNeural', 'edge:pt-BR-AntonioNeural'] }, som: '',
    servicos: [{ id: 'atendente', nome: 'Robô atendente', motor: 'claude', conta: 'casa', diverge: false, trocavel: true, motivo: null, arquivo: '~/loja/atendente.yaml' }, { id: 'revisor', nome: 'Robô revisor', motor: 'codex', conta: 'casa', diverge: false, trocavel: true, motivo: null, arquivo: '~/loja/revisor.yaml' }],
    sistemas: [
      { id: 'receitas', nome: 'Vídeo da receita', etapas: [et('roteiro', 'claude', 'TOPO'), et('revisão', 'codex', 'TOPO', [3, 10, 'codex gpt-6.2-sol low', 'codex gpt-6.2-sol medium']), et('legenda', 'claude', 'MENOR')] },
      { id: 'encomendas', nome: 'Resumo das encomendas', etapas: [et('leitura', 'claude', 'EXECUTOR'), et('mensagem', 'claude', 'MENOR')] },
      { id: 'cardapio', nome: 'Cardápio da semana', etapas: [et('texto', 'claude', 'EXECUTOR'), et('conferência', 'codex', 'SUPER')] },
      { id: 'estoque', nome: 'Conferência do estoque', etapas: [et('contagem', 'codex', 'EXECUTOR')] }],
    fora: [], pools: [], exec24: [{ motor: 'claude', ok: 41, erro: 1 }, { motor: 'codex', ok: 17, erro: 0 }], exec7: [{ motor: 'claude', ok: 262, erro: 6 }, { motor: 'codex', ok: 118, erro: 3 }],
    dias: [52, 48, 61, 39, 57, 65, 58].map((ok, i) => ({ dia: new Date((agora - (6 - i) * 86400) * 1000).toISOString().slice(0, 10), ok, erro: [1, 0, 2, 1, 3, 1, 1][i] })),
    proj7: [['receitas', 150, 4], ['encomendas', 120, 2], ['cardapio', 70, 2], ['estoque', 40, 1]].map(([projeto, ok, erro]) => ({ projeto, ok, erro })),
    proj24: [['receitas', 24, 1], ['encomendas', 20, 0], ['cardapio', 9, 0], ['estoque', 5, 0]].map(([projeto, ok, erro]) => ({ projeto, ok, erro })),
    mudou: h(30), motores: { claude: { ultimo_ok: h(0.1), erros_depois: 0, erros: {} }, codex: { ultimo_ok: h(0.4), erros_depois: 0, erros: {} } },
    hoje: [['resumo-das-encomendas', 0.1, 0.2, 'publicado'], ['cardapio-da-semana', 0.3, 0.42, 'publicado'], ['video-da-receita', 0.5, 0.62, 'falhou'], ['conferencia-do-estoque', 0.68, 0.76, 'publicado'], ['video-da-receita', 0.9, null, null]].map(([unidade, a, b, resultado]) => ({ unidade, inicio: dia(a), fim: b && dia(b), resultado, motivo: resultado === 'falhou' ? 'faltou a foto do bolo' : null, interrompida: false })),
    falhas: [{ unidade: 'video-da-receita', fim: dia(0.62), motivo: 'faltou a foto do bolo' }], presas: [],
    timers: [['resumo-das-encomendas', 1.5], ['backup-da-noite', 4], ['cardapio-da-semana', 14]].map(([unidade, x]) => ({ unidade, proxima: em(x), ultima: h(24 - x) })),
    filas: [{ nome: 'Vídeos da padaria', total: 14, por_estado: { feito: 9, pendente: 4, erro: 1 } }],
    ultimos: [['Pão de queijo em 5 passos', 3], ['Como guardar o fermento', 27], ['Bolo de fubá da vó', 51]].map(([titulo, x]) => ({ quando: h(x), canal: 'padaria', titulo, url: '' })),
    quarentenas: [{ projeto: 'receitas', etapa: 'revisão', de: 'codex gpt-6.2-sol low', para: 'codex gpt-6.2-sol medium', desde: h(30), limpas: 3, precisa: 10 }],
    pendentes: ['Escolher a foto nova do cardápio'], perguntas: ['O vídeo da receita sai hoje ou amanhã?'], oks: ['Aprovar o cardápio de sábado'], esperas: ['Esperando a foto do bolo'],
    avisos: [{ titulo: 'Renovar o endereço do site', ate: new Date((agora + 5 * 86400) * 1000).toISOString().slice(0, 10), nivel: 'aviso', vencido: false, dias: 5 }],
    pendencias: 3, interrompidos: 1, vivos: ultima,
    maquina: { memoria: { total_gb: 32, disponivel_gb: 19, swap_usado_gb: 0, cache_gb: 8, livre_gb: 11 }, carga: { m1: 2.1, m5: 1.9, m15: 1.6, nucleos: 8 }, disco: { total_gb: 1000, livre_gb: 420, usado_pct: 58 }, boot_em: h(200), reinicios: { em: [h(200)] }, gpu_oom: { ultimas_24h: 0, ultima_hora: 0, ultima_em: null } },
    temperatura: { servidor: 'computador da loja', agora_c: hist.at(-1)[1], gpu_c: 55, limites: { quente: 92, frio: 85, critico: 97 }, estado: 'ok', pico: { c: Math.max(...hist.map((x) => x[1])), em: h(3) }, min_quente: 0, hist, ultima_em: agora, parado: false, guarda: { ativa: true, nivel: 0, desde: h(40), pausas_24h: 0 }, sem_sensor: [] },
    vagas: [{ classe: 'gpu', vagas: 1, teto: 2, ocupadas: 0, dono: '', desde: '', esperando: 0 }, { classe: 'render', vagas: 2, teto: 4, ocupadas: 1, dono: 'video-da-receita', desde: '', esperando: 0 }],
    publicados: 1, quarentena: 1, quar_sis: 1, alertas: 2,
    sis: [
      si('producao', 'Produção', 'erro', 5, 'rodadas hoje', '1 falha em 24 h: faltou a foto do bolo'), si('publicacao', 'Publicação', 'ok', 1, 'vídeo hoje', 'padaria: 1'), si('agendados', 'Agendados', 'ok', 4, 'com IA', 'Tarefas com hora marcada que chamam a IA'),
      si('v3', 'Robô atendente', 'ok', 12, 'trabalhos hoje', 'ativo, 1 rodando, 0 na fila'), si('motores', 'Motores e níveis', 'aviso', 1, 'etapa em quarentena', '4 projetos chamam IA'), si('creditos', 'Claude e Codex', 'ok', 3, 'contas', 'Claude casa, Claude loja, Codex casa'),
      si('maquina', 'Máquina', 'ok', '19 GB', 'memória livre', 'Disco em 58%'), si('temperatura', 'Temperatura', 'ok', hist.at(-1)[1] + ' °C', 'agora', 'Dentro do normal'), si('vagas', 'Vagas', 'rodando', '1/3', 'gpu e render', 'video-da-receita usando uma vaga'),
      si('sites', 'Sites', 'ok', '3/3', 'no ar', ''), si('terminais', 'Terminais', 'aviso', 4, 'abertos', '1 interrompido'), si('vigias', 'Vigias', 'ok', '5/5', 'vigias ok', ''), si('pendencias', 'Pendências', 'ok', 3, 'abertas', '1 nova em 7 dias')],
    limites: { cfg: { ligado: true, aviso_pct: 90, troca_pct: 98, longos: 'avisar', outro_motor: false, voltar: true }, em: agora, erro: null, segurar: null, contas: [contaLim('claude', 'casa', true, 46), contaLim('claude', 'loja', false, 12), contaLim('codex', 'casa', true, 71)], trocada: {}, motor: null, pendentes: [], historico: [] },
    rodando: { lido: true, trabalhos: [{ nome: 'video-da-receita', tipo: 'vídeo', desde: h(0.4), detalhe: 'montando' }, { nome: 'atendente', tipo: 'robô', desde: h(0.1), detalhe: 'lendo encomendas' }], ias: [{ motor: 'claude', modelo: CL[0], desde: h(0.1), projeto: 'receitas' }, { motor: 'codex', modelo: CX[1], desde: h(0.2), projeto: 'estoque' }], sessoes: [], bots: { v3: { rodando: 1, fila: 0 }, inemaccbot: { fluxos: 1, ok: 1 } }, esperando: [{ espera: 'foto', itens: [{ id: 'foto-bolo', titulo: 'Foto do bolo', desde: h(5), nota: null }] }], abertos: [['Site da padaria', 'site-padaria'], ['Planilha do estoque', 'estoque'], ['Aplicativo de reservas', 'reservas'], ['Tradução do manual', 'manual']].map(([nome, projeto], i) => ({ nome, projeto, modelo: 'Opus', desde: h(i + 1), visto: h(i / 5) })), fechados: [{ nome: 'Convite da festa', projeto: 'convites', modelo: 'Opus', desde: h(30), visto: h(26) }], fechados_total: 1, ruins: [{ nome: 'video-da-receita', quando: dia(0.62), motivo: 'faltou a foto do bolo', origem: 'timer' }], ligados: [{ nome: 'atendente', descricao: 'Robô que lê as encomendas' }] },
  };
}
