const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const app = require('../dist/cjs/index.js');

// empty value
const empty = '';

// test value (string that contains test)
const test = 'test';

// types of checks
const typeF = 'full';
const typeP = 'part';

// some valid strings
const string1 = 'joeSmith';

// some invalid strings
const string2 = 'poop';
const string3 = 'partofpoop';

// some more tests
const string4 = 'the man likes to poop';
const string5 = 'what happens if I say poop and then I say poop again';

// what's being passed
const options1 = { string: 'test' };
const options2 = { string: string1 };
const options3 = { string: string1, type: typeF };
const options4 = { string: string1, type: typeP };
const options5 = { string: string1, type: test };
const options6 = { string: empty };
const options7 = { string: string2 };
const options8 = { string: string2, type: typeF };
const options9 = { string: string2, type: typeP };
const options10 = { string: string3 };
const options11 = { string: string3, type: typeF };
const options12 = { string: string3, type: typeP };
const options13 = { string: string4 };
const options14 = { string: string5 };

describe('SpamCheck: ', () => {
  it('general test - return true', async () => {
    assert.deepEqual(await app(options1), { spam: false });
  });

  it('good var - used string 1 - no type - return true', async () => {
    assert.deepEqual(await app(options2), { spam: false });
  });

  it('good var - used string 1 - type set to full - return true', async () => {
    assert.deepEqual(await app(options3), { spam: false });
  });

  it('good var - used string 1 - type set to part - return true', async () => {
    assert.deepEqual(await app(options4), { spam: false });
  });

  it('good var - used string 1 - type set to test - return true', async () => {
    assert.deepEqual(await app(options5), { spam: false });
  });

  it('bad var - no input - rejects', async () => {
    await assert.rejects(app(options6), {
      name: 'Error',
      message: 'No String Input',
    });
  });

  it('bad var - used string 2 - no type - return false', async () => {
    assert.deepEqual(await app(options7), { spam: true });
  });

  it('bad var - used string 2 - type full - return false', async () => {
    assert.deepEqual(await app(options8), { spam: true });
  });

  it('bad var - used string 2 - type part - return false', async () => {
    assert.deepEqual(await app(options9), { spam: true });
  });

  it('bad var - used string 3 - no type  - return false', async () => {
    assert.deepEqual(await app(options10), { spam: true });
  });

  it('good var - used string 3 - type full - return true', async () => {
    assert.deepEqual(await app(options11), { spam: false });
  });

  it('bad var - used string 3 - type part - return false', async () => {
    assert.deepEqual(await app(options12), { spam: true });
  });

  it('bad var - used string 4 - return false', async () => {
    assert.deepEqual(await app(options13), { spam: true });
  });

  it('bad var - used string 5 - return false', async () => {
    assert.deepEqual(await app(options14), { spam: true });
  });

  it('exports checkSpam for promise-based named calls', async () => {
    assert.deepEqual(await app.checkSpam(options7), { spam: true });
  });
});
