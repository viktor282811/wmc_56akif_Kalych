import './EmptyState.css';

interface EmptyStateProps {
  message?: string;
}

const EmptyState = ({
  message = 'Keine Tickets in dieser Liste. Neue Meldungen erscheinen hier.',
}: EmptyStateProps) => {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
};

export default EmptyState;
