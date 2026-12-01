import { useState } from 'react';
import './App.css';
import TicketHeader from './components/TicketHeader';
import TicketBoard from './components/TicketBoard';
import TicketDetail from './components/TicketDetail';
import { statusInfo } from './components/TicketStatusBadge';
import { sampleTickets } from './data/tickets';
import type { Ticket, TicketStatus } from './types/ticket';

type FilterType = 'all' | 'incident' | 'request';
type StatusFilter = 'all' | TicketStatus;

const typeOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Alle' },
  { value: 'incident', label: 'Störungen' },
  { value: 'request', label: 'Wünsche' },
];

const statusOptions = Object.keys(statusInfo) as TicketStatus[];

const App = () => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const sorted = [...sampleTickets].sort((a, b) =>
    a.dueTime.localeCompare(b.dueTime)
  );
  const filtered = sorted.filter(
    (t) => statusFilter === 'all' || t.status === statusFilter
  );
  const incidents = filtered.filter((t) => t.type === 'incident');
  const requests = filtered.filter((t) => t.type === 'request');

  return (
    <>
      <TicketHeader title="ServiceBoard" teamName="IT-Support der HTL Kolleg Informatik">
        <span>Stand: 10:00 Uhr</span>
      </TicketHeader>
      <main className="app-page">
        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label">Ansicht</span>
            {typeOptions.map((option) => (
              <button
                key={option.value}
                className={filterType === option.value ? 'filter-button is-active' : 'filter-button'}
                onClick={() => setFilterType(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-label">Status</span>
            <button
              className={statusFilter === 'all' ? 'filter-button is-active' : 'filter-button'}
              onClick={() => setStatusFilter('all')}
            >
              Alle
            </button>
            {statusOptions.map((status) => (
              <button
                key={status}
                className={statusFilter === status ? 'filter-button is-active' : 'filter-button'}
                onClick={() => setStatusFilter(status)}
              >
                {statusInfo[status].label}
              </button>
            ))}
          </div>
        </div>

        {filterType !== 'request' && (
          <TicketBoard
            title="Störungen"
            tickets={incidents}
            selectedTicketId={selectedTicket?.id}
            onTicketSelect={setSelectedTicket}
          />
        )}
        {filterType !== 'incident' && (
          <TicketBoard
            title="Wünsche"
            tickets={requests}
            selectedTicketId={selectedTicket?.id}
            onTicketSelect={setSelectedTicket}
          />
        )}
      </main>

      {selectedTicket && (
        <TicketDetail ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
      )}
    </>
  );
};

export default App;
