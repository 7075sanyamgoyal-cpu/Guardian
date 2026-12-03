import test from 'node:test';
import assert from 'node:assert/strict';
import { ADMIN_NAV_ITEMS as items } from '../src/utils/constants.js';

const visible = role => items.filter(i => i.roles?.includes(role)).map(i => i.id);
test('sidebar omits Receptionist while it has no mounted route', () => {
  assert.equal(items.some(i => i.path === '/dashboard/receptionist'), false);
});
test('caretaker retains working links and sees no destination denied by the current router', () => {
  assert.deepEqual(visible('caretaker').sort(), ['dashboard','emotion-recognition','settings']);
});
for (const role of ['admin','doctor','nurse']) {
  test(role + ' retains the five clinical and support links', () => {
    for (const id of ['patients','patient-overview','task-management','nurse-roster','support-ticket'])
      assert.ok(visible(role).includes(id), id);
  });
}
