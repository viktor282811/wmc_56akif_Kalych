import './TicketStatusBadge.css';
import type { TicketStatus } from '../types/ticket';

interface TicketStatusBadgeProps {
  status: TicketStatus;
}

export const statusInfo: Record<TicketStatus, { label: string; className: string }> = {
  new: { label: 'Neu', className: 'status-new' },
  'in-progress': { label: 'In Bearbeitung', className: 'status-in-progress' },
  waiting: { label: 'Wartet auf Antwort', className: 'status-waiting' },
  escalated: { label: 'Eskaliert', className: 'status-escalated' },
  resolved: { label: 'Gelöst', className: 'status-resolved' },
  rejected: { label: 'Abgelehnt', className: 'status-rejected' },
};

const TicketStatusBadge = ({ status }: TicketStatusBadgeProps) => {
  const info = statusInfo[status];
  return <span className={`status-badge ${info.className}`}>{info.label}</span>;
};

export default TicketStatusBadge;
