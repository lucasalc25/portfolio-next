export const priorities = ["Crítica", "Alta", "Média", "Baixa"] as const;
export const statuses = ["Aberto", "Em atendimento", "Resolvido"] as const;
export type Priority = (typeof priorities)[number];
export type Status = (typeof statuses)[number];

export type Ticket = {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  team: string;
  category: string;
  dueIn: number;
};

export type TicketEvent = { ticketId: number; label: string; time: string };
export type DeskData = { tickets: Ticket[]; events: TicketEvent[] };
export const code = (id: number) => `SD-${id}`;
export const searchText = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
