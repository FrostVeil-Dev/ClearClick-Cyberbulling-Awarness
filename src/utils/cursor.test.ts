import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyCursorMode } from './cursor';

test('classifyCursorMode returns text for text inputs and textareas', () => {
  assert.equal(classifyCursorMode({ tagName: 'textarea' }), 'text');
  assert.equal(classifyCursorMode({ tagName: 'input', inputType: 'text' }), 'text');
  assert.equal(classifyCursorMode({ insideTextInput: true }), 'text');
});

test('classifyCursorMode returns interactive for buttons, links, and range sliders', () => {
  assert.equal(classifyCursorMode({ tagName: 'button' }), 'interactive');
  assert.equal(classifyCursorMode({ tagName: 'a' }), 'interactive');
  assert.equal(classifyCursorMode({ tagName: 'input', inputType: 'range' }), 'interactive');
  assert.equal(classifyCursorMode({ role: 'button' }), 'interactive');
  assert.equal(classifyCursorMode({ hasPointerClass: true }), 'interactive');
});

test('classifyCursorMode returns orbit inside 3D viewport and default otherwise', () => {
  assert.equal(classifyCursorMode({ insideOrbitCanvas: true }), 'orbit');
  assert.equal(classifyCursorMode({ tagName: 'div' }), 'default');
  assert.equal(classifyCursorMode(null), 'default');
});
