const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const app = require('../app');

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

const runCheck = (options) => {
  let outcome;

  app(options, (err, result) => {
    outcome = { err, result };
  });

  return outcome;
};

describe('SpamCheck: ', () => {
  it('general test - return true', () => {
    const { err, result } = runCheck(options1);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('good var - used string 1 - no type - return true', () => {
    const { err, result } = runCheck(options2);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('good var - used string 1 - type set to full - return true', () => {
    const { err, result } = runCheck(options3);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('good var - used string 1 - type set to part - return true', () => {
    const { err, result } = runCheck(options4);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('good var - used string 1 - type set to test - return true', () => {
    const { err, result } = runCheck(options5);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('bad var - no input - return false', () => {
    const { err, result } = runCheck(options6);
    assert.equal(err, true);
    assert.equal(result.error, 'No String Input');
  });

  it('bad var - used string 2 - no type - return false', () => {
    const { err, result } = runCheck(options7);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('bad var - used string 2 - type full - return false', () => {
    const { err, result } = runCheck(options8);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('bad var - used string 2 - type part - return false', () => {
    const { err, result } = runCheck(options9);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('bad var - used string 3 - no type  - return false', () => {
    const { err, result } = runCheck(options10);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('good var - used string 3 - type full - return true', () => {
    const { err, result } = runCheck(options11);
    assert.equal(err, false);
    assert.equal(result.spam, false);
  });

  it('bad var - used string 3 - type part - return false', () => {
    const { err, result } = runCheck(options12);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('bad var - used string 4 - return false', () => {
    const { err, result } = runCheck(options13);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });

  it('bad var - used string 5 - return false', () => {
    const { err, result } = runCheck(options14);
    assert.equal(err, false);
    assert.equal(result.spam, true);
  });
});
