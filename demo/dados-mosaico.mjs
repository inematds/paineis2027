// Dados INVENTADOS do Mosaico (padaria), no formato que a tela dele recebe por /ws/mosaico. Nada aqui veio de uma máquina real.
const min = (m) => Date.now() - m * 60000, c = (numero, nome, estado, projeto, desde, linhas, x = {}) => ({ id: 'demo-' + numero, numero, nome, estado, tipo: 'tmux', tmux: 'demo-' + numero, projeto, ativo: projeto, conta: 'conta 1', desde: min(desde), linhas, info: { ctx: x.ctx ?? 30, modelo: 'Opus', esforco: 'medium' }, pergunta: x.p ?? null, situacao: x.s ?? null });
export const dadosMosaico = { versao: 'demonstração', avisoRdp: null, semTela: 2, vigias: { rodando: 1, esperando: 3 }, caidas: [], prefs: { ordem: [], campos: {}, usarCores: false, projetos: [], terminais: [] },
  cotas: [{ servico: 'Claude', conta: 'conta 1', h5: 34, h5Zera: '18:00', semana: 41, semanaZera: '29/12' }, { servico: 'Codex', conta: 'conta 1', h5: 12, h5Zera: '17:20', semana: 58, semanaZera: '31/12' }],
  cartoes: [
    c(3, 'Site da padaria', 'esperando', 'site-padaria', 2, ['● Página de encomendas pronta.', '  Testes: 14 de 14 passaram.', '', '! Sua resposta: publico hoje ou', '  espero as fotos novas do bolo?'], { p: 'publico hoje ou espero as fotos novas do bolo?', ctx: 46 }),
    c(7, 'Planilha do estoque', 'esperando', 'estoque', 9, ['● Achei 3 produtos repetidos:', '  farinha, açúcar e fermento.', '', '! Sua resposta: posso juntar os', '  repetidos numa linha só?'], { p: 'posso juntar os repetidos numa linha só?', ctx: 22 }),
    c(9, 'Convite da festa', 'esperando', 'convites', 14, ['! Sua resposta: qual das duas', '  capas você prefere?'], { p: 'qual das duas capas você prefere?', ctx: 12 }),
    c(6, 'Lista de fornecedores', 'trabalhando', 'compras', 3, ['● Conferindo 40 telefones', '', '  ✓ 26 conferidos'], { ctx: 19 }),
    c(8, 'Agenda da equipe', 'trabalhando', 'agenda', 6, ['● Montando a semana', '', '  ✓ segunda', '  ✓ terça'], { ctx: 33 }),
    c(1, 'Aplicativo de reservas', 'trabalhando', 'reservas', 1, ['● Escrevendo os testes do', '  calendário…', '', '  ✓ reservar', '  ✓ cancelar', '  … remarcar'], { ctx: 63 }),
    c(4, 'Tradução do manual', 'trabalhando', 'manual', 4, ['● Capítulo 5 de 8', '', '  ✓ Instalação', '  ✓ Primeiros passos', '  … Cuidados com o forno'], { ctx: 38 }),
    c(5, 'Vídeo da receita', 'fundo', 'videos', 12, ['● O vídeo está sendo montado', '  por um comando no fundo.', '', '  montando: 71%'], { ctx: 17 }),
    c(2, 'Relatório de vendas', 'fechar', 'vendas', 25, ['- Terminei: relatório de', '  dezembro em PDF', '+ Situação: pode fechar o terminal.'], { s: 'terminei minha parte. Pode fechar o terminal.', ctx: 29 }) ] };

export const telaTerminal = '\x1b[1;33m●\x1b[0m A página de encomendas está pronta.\r\n\r\n  O que mudou:\r\n  \x1b[32m✓\x1b[0m formulário com data e hora de retirada\r\n  \x1b[32m✓\x1b[0m aviso quando o pedido passa de 20 pães\r\n  \x1b[32m✓\x1b[0m testes: 14 de 14 passaram\r\n\r\n\x1b[1;33m! Sua resposta: publico hoje ou espero as fotos novas do bolo?\x1b[0m\r\n\r\n────────────────────────────────────────────\r\n❯ pode publicar hoje, troco as fotos amanhã';
