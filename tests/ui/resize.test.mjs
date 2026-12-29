import { test } from 'node:test'
import assert from 'node:assert/strict'
import { h } from './support.mjs'
import {
  PANEL_MIN_WIDTH, BOARD_MIN_WIDTH, PANEL_WIDTH_STORAGE_KEY,
  clampPanelWidth, loadPanelWidth, savePanelWidth, renderShell,
} from '../../ui/index.mjs'

function memoryStorage(initial = {}) {
  const data = { ...initial }
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v) },
    removeItem: (k) => { delete data[k] },
    data,
  }
}

test('clampPanelWidth keeps the chat at least its minimum and leaves the board its minimum', () => {
  assert.equal(clampPanelWidth(200, 1400), PANEL_MIN_WIDTH)
  assert.equal(clampPanelWidth(600.4, 1400), 600)
  assert.equal(clampPanelWidth(5000, 1400), 1400 - BOARD_MIN_WIDTH)
  assert.equal(clampPanelWidth(500, 600), PANEL_MIN_WIDTH, 'a shell too narrow for both still gives the chat its minimum')
})

test('the chosen width is remembered, and a bad or missing value means the default', () => {
  const storage = memoryStorage()
  assert.equal(loadPanelWidth(storage), null)
  assert.equal(savePanelWidth(storage, 720), true)
  assert.equal(storage.data[PANEL_WIDTH_STORAGE_KEY], '720')
  assert.equal(loadPanelWidth(storage), 720)
  savePanelWidth(storage, null)
  assert.equal(loadPanelWidth(storage), null)
  for (const bad of ['abc', '-5', '10', '99999', '']) assert.equal(loadPanelWidth(memoryStorage({ [PANEL_WIDTH_STORAGE_KEY]: bad })), null, bad)
  assert.equal(loadPanelWidth(null), null)
  assert.equal(savePanelWidth({ setItem() { throw new Error('blocked') } }, 500), false)
})

test('with a chat open, the shell has a keyboard-reachable separator, and the width when one is chosen', () => {
  const calls = []
  const resize = { width: 720, onPointerDown: () => calls.push('down'), onKeyDown: () => calls.push('key'), onReset: () => calls.push('reset') }
  const tree = renderShell(h, h('div', { className: 'eb-root' }), h('aside', { className: 'eb-panel' }), resize)
  assert.equal(tree.props.style['--eb-panel-width'], '720px')
  const split = tree.children[0]
  const [, handle] = split.children
  assert.equal(handle.props.role, 'separator')
  assert.equal(handle.props['aria-orientation'], 'vertical')
  assert.equal(handle.props['aria-label'], 'Resize the chat')
  assert.equal(handle.props.tabIndex, 0)
  assert.equal(handle.props['aria-valuenow'], 720)
  handle.props.onPointerDown({}); handle.props.onKeyDown({}); handle.props.onDoubleClick({})
  assert.deepEqual(calls, ['down', 'key', 'reset'])
})

test('without a chosen width the shell uses the default, and with no chat there is no separator', () => {
  const resize = { width: null, onPointerDown() {}, onKeyDown() {}, onReset() {} }
  const open = renderShell(h, h('div', null), h('aside', null), resize)
  assert.equal(open.props.style, undefined)
  const closed = renderShell(h, h('div', null), null, resize)
  assert.equal(closed.children[0].children.filter(Boolean).length, 1)
})
