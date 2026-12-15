import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TreatmentFilter from './components/TreatmentFilter.jsx';
import TreatmentList from './components/TreatmentList.jsx';
import TreatmentForm from './components/TreatmentForm.jsx';
import { loadTreatments, saveTreatment, deleteTreatment } from './services/treatmentsApi.js';

function App() {
  const [data, setData] = useState({ records: [], types: [], total: 0 });
  const [type, setType] = useState('');
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setLoading(true);
    setLoadError('');
    loadTreatments(type, signal)
      .then(result => {
        if (signal.aborted) return;
        setData(result);
        if (type && !result.types.includes(type)) setType('');
      })
      .catch(error => {
        if (!signal.aborted) setLoadError(error.message);
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [type, revision]);

  function refresh() {
    setRevision(value => value + 1);
  }

  function beginEdit(record) {
    setMessage('');
    setDeleteError('');
    setEditing(record);
  }

  async function save(record) {
    setBusy(true);
    setMessage('');
    setDeleteError('');
    try {
      const saved = await saveTreatment(record, Boolean(editing));
      setEditing(null);
      setMessage(saved.id + (editing ? ' updated.' : ' added.'));
      if (type && type !== saved.type) setType('');
      refresh();
    } finally {
      setBusy(false);
    }
  }

  async function remove(record) {
    if (!window.confirm('Delete ' + record.id + ' (' + record.name + ')?')) return;
    setBusy(true);
    setDeleteError('');
    setMessage('');
    try {
      await deleteTreatment(record.id);
      setMessage(record.id + ' deleted.');
      refresh();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Header />
      <main className="layout">
        <div className="layout__records">
          <TreatmentFilter
            treatmentTypes={data.types}
            selectedType={type}
            onTypeChange={value => { setType(value); setMessage(''); setDeleteError(''); }}
            resultCount={data.records.length}
            total={data.total}
            disabled={busy}
            loading={loading}
            error={loadError}
          />
          {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
          {loadError ? (
            <div className="panel">
              <p role="alert">{loadError}</p>
              <button className="btn btn--secondary" onClick={refresh}>Retry</button>
            </div>
          ) : !loading && (
            <TreatmentList treatments={data.records} onEdit={beginEdit}
              onDelete={remove} disabled={busy || Boolean(editing)} />
          )}
        </div>
        <div className="layout__form">
          <TreatmentForm key={editing?.id ?? ''} initial={editing}
            onSave={save} onCancel={() => setEditing(null)} busy={busy} />
          <p className="notice" role="status">{message}</p>
        </div>
      </main>
    </>
  );
}

export default App;
