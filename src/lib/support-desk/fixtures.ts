import type { Priority, Status } from "./model";

export const teams = ["Infraestrutura", "Service Desk", "Sistemas"] as const;
export const categories = ["Rede", "Acesso", "Impressão", "Aplicações", "Hardware"] as const;

type Fixture = [number, string, string, Priority, Status, number, number, number];
export const tickets: Fixture[] = [
  [1042, "Wi-Fi indisponível na expedição", "A equipe não está conseguindo acessar o sistema de expedição pelo Wi-Fi. A estação cabeada segue operando. Validar se a falha afeta mais de um ponto de acesso antes de escalar.", "Crítica", "Aberto", 0, 0, -35],
  [1041, "VPN não conecta após troca de senha", "Uma colaboradora consegue entrar no e-mail, mas o cliente de VPN rejeita a nova senha. Confirmar a sincronização da conta antes de alterar a configuração.", "Alta", "Em atendimento", 0, 1, 55],
  [1040, "Fila de impressão parou de avançar", "Os trabalhos aparecem na fila, mas a impressora do estoque não recebe novos documentos. Comparar o acesso direto com o envio pelo servidor.", "Alta", "Aberto", 1, 2, 90],
  [1039, "Acesso ao painel de inventário", "O setor solicitou acesso de leitura para consultar o inventário. A aprovação do responsável foi registrada e falta aplicar o perfil.", "Média", "Em atendimento", 2, 1, 120],
  [1038, "Relatório exporta colunas em branco", "Ao exportar o relatório semanal, duas colunas chegam em branco no CSV. Registrar o filtro e comparar com o resultado na tela.", "Média", "Aberto", 2, 3, 240],
  [1037, "Monitor externo sem sinal", "Notebook detecta o monitor, mas a tela permanece preta. O atendimento confirmou que a troca do cabo resolveu.", "Baixa", "Resolvido", 1, 4, 330],
  [1036, "Impressão frente e verso desativada", "O usuário perdeu a opção de impressão frente e verso após trocar de estação. A configuração padrão foi restaurada.", "Baixa", "Resolvido", 1, 2, 420],
  [1035, "Novo atalho para chamados internos", "O time solicitou um atalho para o portal em uma estação recém-configurada. A entrega pode ser feita na próxima janela de suporte.", "Baixa", "Aberto", 1, 3, 640],
];

export const events: Array<[number, string, string]> = [
  [1042, "Chamado aberto pela expedição", "08:10"],
  [1042, "Impacto confirmado em três estações", "08:24"],
  [1041, "Encaminhado para Infraestrutura", "08:18"],
  [1039, "Aprovado pelo responsável do setor", "08:31"],
  [1037, "Cabo substituído e imagem validada", "08:42"],
  [1036, "Configuração restaurada e testada", "08:48"],
];
