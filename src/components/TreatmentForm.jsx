import { useState } from 'react';

const emptyForm = { id: '', type: '', name: '', startDate: '' };

function TreatmentForm({ initial, onSave, onCancel, busy }) {
  const [form, setForm] = useState(initial ?? emptyForm);
  const [error, setError] = useState('');

  function change(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setError('');
  }

  function clear() {
    setForm(emptyForm);
    setError('');
    onCancel();
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    if (Object.values(form).some(value => !value.trim())) {
      setError('Complete all four fields.');
      return;
    }
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(form.id.trim())) {
      setError('Use letters, digits, hyphens or underscores for the ID.');
      return;
    }
    try {
      await onSave(form);
      setForm(emptyForm);
      setError('');
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section className="panel" aria-labelledby="form-heading">
      <h2 id="form-heading" className="panel__title">
        {initial ? 'Edit Treatment' : 'Add New Treatment'}
      </h2>
      <form onSubmit={submit} noValidate>
        <fieldset disabled={busy} className="form-grid">
          <label className="field">
            <span className="field__label">Treatment ID</span>
            <input className="field__control" name="id" value={form.id}
              onChange={change} readOnly={Boolean(initial)} maxLength={32}
              placeholder="e.g. TR-007" required />
          </label>
          <label className="field">
            <span className="field__label">Treatment Type</span>
            <input className="field__control" name="type" value={form.type}
              onChange={change} maxLength={60} autoFocus={Boolean(initial)}
              placeholder="e.g. Physiotherapy" required />
          </label>
          <label className="field">
            <span className="field__label">Treatment Name</span>
            <input className="field__control" name="name" value={form.name}
              onChange={change} maxLength={120} placeholder="e.g. Knee rehabilitation" required />
          </label>
          <label className="field">
            <span className="field__label">Start Date</span>
            <input className="field__control" type="date" name="startDate"
              value={form.startDate} onChange={change} required />
          </label>
        </fieldset>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="button-row">
          <button disabled={busy} className="btn btn--primary" type="submit">
            {initial ? 'Save Changes' : 'Add Treatment'}
          </button>
          <button disabled={busy} className="btn btn--secondary" type="button" onClick={clear}>
            {initial ? 'Cancel' : 'Clear'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default TreatmentForm;
