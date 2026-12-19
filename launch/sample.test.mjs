import test from 'node:test'
import assert from 'node:assert/strict'
const sample = {module:'l10n_id', country:'ID', version:'19.0', edition:'Community', result:'unknown'}
test('fixture records the intended localization',()=>assert.equal(sample.module.split('_')[1].toUpperCase(),sample.country))
test('example makes no verification claim',()=>assert.equal(sample.result,'unknown'))
