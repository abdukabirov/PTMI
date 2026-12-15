import { formatDate } from '../utils/formatDate.js';

// Displays one treatment record.
function TreatmentCard({ record, onEdit, onDelete, disabled }) {
  const { id, type, name, startDate } = record;
  return (
    <li className="card">
      <div className="card__header">
        <span className="card__id">{id}</span>
        <span className="badge">{type}</span>
      </div>
      <h3 className="card__name">{name}</h3>
      <p className="card__date">
        <span className="card__date-label">Start date:</span> {formatDate(startDate)}
      </p>
      <div className="card-actions">
        <button disabled={disabled} onClick={() => onEdit(record)} aria-label={'Edit ' + id}>
          Edit
        </button>
        <button disabled={disabled} onClick={() => onDelete(record)} aria-label={'Delete ' + id}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TreatmentCard;
