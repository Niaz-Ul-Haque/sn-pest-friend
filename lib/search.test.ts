import assert from 'node:assert/strict';
import { test } from 'node:test';
import { searchTest } from './search.ts';

const finds = (query: string, text: string) => searchTest(query)!(text);

test('finds singular, plural and other names of a pest', () => {
  assert.ok(finds('mouse', 'Mice'));
  assert.ok(finds('mice', 'Mouse traps'));
  assert.ok(finds('Fruit fly', 'Fruit flies'));
  assert.ok(finds('rats', 'A rat in the toilet'));
  assert.ok(finds('cafards', 'Coquerelles'));
  assert.ok(finds('bedbugs', 'Bed bugs'));
  assert.ok(finds('no-see-ums', 'Biting midges'));
  assert.ok(finds('lépisme', "Poissons d'argent"));
});

test('ignores accents, ligatures and capitals', () => {
  assert.ok(finds('GUEPE', 'Guêpes'));
  assert.ok(finds('oeufs', 'Œufs de puces'));
  assert.ok(finds('œufs', 'Oeufs de puces'));
});

test('needs every word, from the start of a word', () => {
  assert.ok(!finds('rat wings', 'Rats'));
  assert.ok(!finds('rat', 'Preparation'));
  assert.ok(!finds('ant', 'Plants'));
});

test('has no test for an empty search', () => assert.equal(searchTest('  '), undefined));
