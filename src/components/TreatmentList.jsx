import TreatmentCard from './TreatmentCard.jsx';

function TreatmentList({ treatments, onEdit, onDelete, disabled }) {
  return (
    <section className="panel" aria-labelledby="records-heading">
      <h2 id="records-heading" className="panel__title">Treatment Records</h2>
      {treatments.length === 0 ? (
        <p className="empty">No treatments found.</p>
      ) : (
        <ul className="card-grid">
          {treatments.map(record => (
            <TreatmentCard key={record.id} record={record}
              onEdit={onEdit} onDelete={onDelete} disabled={disabled} />
          ))}
        </ul>
      )}
      {treatments.length > 3 && <p className="swipe-hint">Swipe left to see more →</p>}
    </section>
  );
}

export default TreatmentList;
