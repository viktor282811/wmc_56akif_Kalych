import './TicketBoard.css';
import type { Ticket } from '../types/ticket';
import TicketCard from './TicketCard';
import EmptyState from './EmptyState';

interface TicketBoardProps {
  title: string;
  tickets: Ticket[];
  selectedTicketId?: number;
  onTicketSelect: (ticket: Ticket) => void;
}

const TicketBoard = ({ title, tickets, selectedTicketId, onTicketSelect }: TicketBoardProps) => {
  return (
    <section className="ticket-board">
      <h2 className="board-heading">
        {title} <span className="board-count">{tickets.length}</span>
      </h2>
      {tickets.length === 0 ? (
        <EmptyState />
      ) : (
        <table className="ticket-table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Titel</th>
              <th>Von</th>
              <th>Kategorie</th>
              <th>Raum</th>
              <th>Frist</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                isSelected={ticket.id === selectedTicketId}
                onSelect={onTicketSelect}
              />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default TicketBoard;
