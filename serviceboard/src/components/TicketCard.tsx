import './TicketCard.css';
import type { Ticket } from '../types/ticket';
import TicketStatusBadge from './TicketStatusBadge';

interface TicketCardProps {
  ticket: Ticket;
  isSelected: boolean;
  onSelect: (ticket: Ticket) => void;
}

const TicketCard = ({ ticket, isSelected, onSelect }: TicketCardProps) => {
  const rejected = ticket.status === 'rejected';
  const escalated = ticket.status === 'escalated';
  const waiting = ticket.status === 'waiting' && ticket.extendedDueTime;

  const rowClass = [
    'ticket-row',
    `row-${ticket.status}`,
    rejected ? 'is-rejected' : '',
    escalated ? 'is-escalated' : '',
    isSelected ? 'is-selected' : '',
  ].filter(Boolean).join(' ');

  return (
    <tr className={rowClass} onClick={() => onSelect(ticket)}>
      <td className={rejected ? 'ticket-number is-struck' : 'ticket-number'}>
        {ticket.ticketNumber}
      </td>
      <td>{ticket.title}</td>
      <td>{ticket.requester}</td>
      <td>{ticket.category}</td>
      <td>{ticket.room ?? '–'}</td>
      <td className="ticket-time">
        {waiting ? (
          <>
            <span className="time-old">{ticket.dueTime}</span>
            {' → '}
            <span className="time-new">{ticket.extendedDueTime}</span>
          </>
        ) : (
          ticket.dueTime
        )}
      </td>
      <td>
        <TicketStatusBadge status={ticket.status} />
      </td>
    </tr>
  );
};

export default TicketCard;
