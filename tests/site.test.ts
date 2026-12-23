import test from 'node:test';
import assert from 'node:assert/strict';

test('with no server setting, as in the browser, links still carry the real address', async () => {
  delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const { absoluteUrl } = await import('../lib/site');
  assert.equal(absoluteUrl('/recipes/shakshuka'), 'https://nieveskitchen.com/recipes/shakshuka');
});
