import './TicketCard.css';
import type { Ticket } from '../types/ticket';
import TicketStatusBadge from './TicketStatusBadge';

interface TicketCardProps {
  ticket: Ticket;
}

const TicketCard = ({ ticket }: TicketCardProps) => {
  const rejected = ticket.status === 'rejected';
  const escalated = ticket.status === 'escalated';
  const waiting = ticket.status === 'waiting' && ticket.extendedDueTime;

  let rowClass = `ticket-row row-${ticket.status}`;
  if (rejected) rowClass += ' is-rejected';
  if (escalated) rowClass += ' is-escalated';

  return (
    <tr className={rowClass}>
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
