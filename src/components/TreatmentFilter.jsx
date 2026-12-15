function TreatmentFilter({
  treatmentTypes, selectedType, onTypeChange, resultCount, total, disabled, loading, error,
}) {
  return (
    <section className="panel" aria-labelledby="filter-heading">
      <h2 id="filter-heading" className="panel__title">Filter Treatments</h2>
      <label htmlFor="type-filter" className="field__label">Treatment Type</label>
      <select id="type-filter" className="field__control" disabled={disabled}
        value={selectedType} onChange={event => onTypeChange(event.target.value)}>
        <option value="">All types</option>
        {treatmentTypes.map(type => <option key={type}>{type}</option>)}
      </select>
      {!error && (
        <p className="filter__count" role="status">
          {loading ? 'Loading treatments…' : `Showing ${resultCount} of ${total} treatments`}
        </p>
      )}
    </section>
  );
}

export default TreatmentFilter;
