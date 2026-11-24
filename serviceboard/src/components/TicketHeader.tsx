import './TicketHeader.css';
import type { ReactNode } from 'react';

interface TicketHeaderProps {
  title: string;
  teamName: string;
  children?: ReactNode;
}

const TicketHeader = ({ title, teamName, children }: TicketHeaderProps) => {
  return (
    <header className="ticket-header">
      <div>
        <h1 className="ticket-header-title">{title}</h1>
        <p className="ticket-header-team">{teamName}</p>
      </div>
      {children && <div className="ticket-header-actions">{children}</div>}
    </header>
  );
};

export default TicketHeader;
