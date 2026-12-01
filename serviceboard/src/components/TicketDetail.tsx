import './TicketDetail.css';
import type { Ticket } from '../types/ticket';
import TicketStatusBadge from './TicketStatusBadge';

interface TicketDetailProps {
  ticket: Ticket;
  onClose: () => void;
}

const TicketDetail = ({ ticket, onClose }: TicketDetailProps) => {
  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="detail-top">
          <div className="detail-number">{ticket.ticketNumber}</div>
          <button className="detail-close" onClick={onClose}>
            Schließen
          </button>
        </div>
        <h2 className="detail-title">{ticket.title}</h2>

        <div className="detail-row">
          <span className="detail-label">Typ</span>
          <span className="detail-value">
            {ticket.type === 'incident' ? 'Störung' : 'Wunsch'}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Von</span>
          <span className="detail-value">{ticket.requester}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Kategorie</span>
          <span className="detail-value">{ticket.category}</span>
        </div>
        {ticket.room && (
          <div className="detail-row">
            <span className="detail-label">Raum</span>
            <span className="detail-value">{ticket.room}</span>
          </div>
        )}
        <div className="detail-row">
          <span className="detail-label">Frist</span>
          <span className="detail-value">{ticket.dueTime}</span>
        </div>
        {ticket.extendedDueTime && (
          <div className="detail-row">
            <span className="detail-label">Verlängerte Frist</span>
            <span className="detail-value detail-value-warning">{ticket.extendedDueTime}</span>
          </div>
        )}
        <div className="detail-row">
          <span className="detail-label">Status</span>
          <span className="detail-value">
            <TicketStatusBadge status={ticket.status} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
