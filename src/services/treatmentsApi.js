const url = '/api/treatments';

async function request(path, options) {
  let response;
  try {
    response = await fetch(url + path, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Cannot reach the server. Check the connection and retry.');
  }
  if (response.status === 204) return;
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Treatment service unavailable. Check that the server is running.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

export function loadTreatments(type, signal) {
  const query = type ? '?' + new URLSearchParams({ type }) : '';
  return request(query, { signal });
}

export function saveTreatment(record, editing) {
  return request(editing ? '/' + encodeURIComponent(record.id) : '', {
    method: editing ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  });
}

export function deleteTreatment(id) {
  return request('/' + encodeURIComponent(id), { method: 'DELETE' });
}
