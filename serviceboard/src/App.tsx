import './App.css';
import TicketHeader from './components/TicketHeader';
import TicketBoard from './components/TicketBoard';
import { sampleTickets } from './data/tickets';

const App = () => {
  const sorted = [...sampleTickets].sort((a, b) =>
    a.dueTime.localeCompare(b.dueTime)
  );
  const incidents = sorted.filter((t) => t.type === 'incident');
  const requests = sorted.filter((t) => t.type === 'request');

  return (
    <>
      <TicketHeader title="ServiceBoard" teamName="IT-Support der HTL Kolleg Informatik">
        <span>Stand: 10:00 Uhr</span>
      </TicketHeader>
      <main className="app-page">
        <TicketBoard title="Störungen" tickets={incidents} />
        <TicketBoard title="Wünsche" tickets={requests} />
      </main>
    </>
  );
};

export default App;
