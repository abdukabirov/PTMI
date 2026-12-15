import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createApp } from './app.js';
import { openDatabase } from './database.js';

const treatment = {
  id: 'TR-007',
  type: 'Dental',
  name: 'Dental check-up',
  startDate: '2026-12-15',
};

// Use a real HTTP listener on a free port and a separate database for each test.
async function withApi(run, filename = ':memory:') {
  const db = openDatabase(filename);
  const server = createApp(db).listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const url = `http://127.0.0.1:${server.address().port}/api/treatments`;

    async function request(method, path = '', status = 200, body) {
      const response = await fetch(url + path, {
        method,
        headers: body && { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      assert.equal(response.status, status, `${method} /api/treatments${path}`);
      if (status === 204) return;
      const data = await response.json();
      if (status >= 400) assert.match(data.error, /\S/);
      return data;
    }

    await run(request);
  } finally {
    await new Promise(resolve => server.close(resolve));
    db.close();
  }
}

test('filters the six records while keeping all four filter choices', async () => {
  await withApi(async request => {
    const all = await request('GET');
    assert.equal(all.records.length, 6);
    assert.equal(all.types.length, 4);
    const result = await request('GET', '?type=Medication');
    assert.equal(result.total, 6);
    assert.deepEqual(result.types, all.types);
    assert.deepEqual(result.records.map(record => record.id).sort(), ['TR-001', 'TR-004']);
    assert.deepEqual((await request('GET', '?type=Dental')).records, []);
  });
});

test('creates, updates and deletes a record and reports missing IDs', async () => {
  await withApi(async request => {
    const path = '/' + treatment.id;
    assert.deepEqual(await request('POST', '', 201, treatment), treatment);
    assert.deepEqual((await request('GET', '?type=Dental')).records, [treatment]);
    const edited = { ...treatment, name: "Patient's review", type: 'Surgery' };
    assert.deepEqual(await request('PUT', path, 200, edited), edited);
    const result = await request('GET', '?type=Surgery');
    assert.deepEqual(result.records.find(record => record.id === treatment.id), edited);
    await request('DELETE', path, 204);
    assert.equal((await request('GET')).total, 6);
    await request('PUT', path, 404, edited);
    await request('DELETE', path, 404);
  });
});

test('rejects invalid fields and duplicate IDs without changing the saved entry', async () => {
  await withApi(async request => {
    await request('POST', '', 400, { ...treatment, name: '   ' });
    await request('POST', '', 400, { ...treatment, type: undefined });
    await request('POST', '', 400, { ...treatment, startDate: '2026-02-29' });
    await request('POST', '', 201, treatment);
    await request('POST', '', 409, { ...treatment, name: 'Duplicate' });
    await request('PUT', '/' + treatment.id, 400, { ...treatment, name: '' });
    assert.deepEqual((await request('GET', '?type=Dental')).records, [treatment]);
  });
});

test('persists an addition and an intentionally empty database across restarts', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'ptmi-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const filename = join(directory, 'test.sqlite');
  await withApi(async request => {
    await request('POST', '', 201, treatment);
  }, filename);
  await withApi(async request => {
    const { records } = await request('GET');
    assert.equal(records.length, 7);
    assert.deepEqual(records.find(record => record.id === treatment.id), treatment);
    for (const record of records) {
      await request('DELETE', '/' + record.id, 204);
    }
  }, filename);
  await withApi(async request => {
    assert.deepEqual((await request('GET')).records, []);
  }, filename);
});
