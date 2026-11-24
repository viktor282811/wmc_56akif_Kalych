export type TicketType = 'incident' | 'request';

export type TicketStatus =
  | 'new'
  | 'in-progress'
  | 'waiting'
  | 'escalated'
  | 'resolved'
  | 'rejected';

export type TicketCategory = 'IT' | 'Netzwerk' | 'Facility';

export interface Ticket {
  id: number;
  ticketNumber: string;
  title: string;
  type: TicketType;
  dueTime: string;
  extendedDueTime?: string;
  status: TicketStatus;
  requester: string;
  category: TicketCategory;
  room?: string;
}
