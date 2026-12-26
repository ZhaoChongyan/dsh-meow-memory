/**
 * 最小版淡忘（fade）测试：候选筛选 / dream 淡忘轮 / memory_fade 工具 / 原文冷表 /
 * 检索与关键词注入的不确定标记。无 LLM。
 */
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  MemoryDb,
  memoryDbPath,
  closeAllDbs,
  registerMemoryTools,
  collectDreamRounds,
  collectFadeCandidates,
  buildHitInjection,
  buildDreamMessage,
  setPromptLang,
} from '../lib/index.js'

setPromptLang('zh')
const ws = mkdtempSync(join(tmpdir(), 'mm-fade-'))
const db = new MemoryDb(memoryDbPath(ws))
try {
  const old = Date.now() - 30 * 86_400_000
  const fadedTarget = db.insert({
    level: 'fact', content: '用户可能在闲聊里提过一次爱喝乌龙茶不加糖。', project: '全局',
    importance: 1, keywords: ['乌龙茶', '喜好', '喝茶'], created_at: old, updated_at: old, source_session: 'old-sess',
  })
  db.insert({ level: 'fact', content: '今天刚说的临时信息。', project: '全局', importance: 1, keywords: ['临时'], source_session: 's-recent' })
  db.insert({ level: 'fact', content: '重要旧信息不该当淡忘候选。', project: '全局', importance: 3, created_at: old, updated_at: old, source_session: 's-imp' })
  db.insert({ level: 'lesson', content: '教训不该当淡忘候选。', project: '全局', importance: 1, created_at: old, updated_at: old, source_session: 's-les' })

  const candidates = collectFadeCandidates(db)
  assert.deepEqual(candidates.map((r) => r.id), [fadedTarget.id], '只筛 low importance 的旧 fact/topic')

  const rounds = collectDreamRounds(db, 'win-fade', ws, '.dsh-meow')
  const fadeIdx = rounds.findIndex((r) => r.kind === 'fade')
  assert.ok(fadeIdx >= 0, 'dream rounds 含淡忘轮')
  assert.ok(rounds[fadeIdx].groups.some((g) => g.rows.some((r) => r.id === fadedTarget.id)))
  const msg = buildDreamMessage(db, 'win-fade', Date.now(), rounds, fadeIdx)
  const msgText = msg.content.map((c) => c.text ?? '').join('')
  assert.ok(msgText.includes('memory_fade') && msgText.includes(fadedTarget.id), '淡忘轮提示词含工具与候选 id')

  const tools = []
  registerMemoryTools((t) => tools.push(t), '.dsh-meow')
  const fade = tools.find((t) => t.name === 'memory_fade')
  const search = tools.find((t) => t.name === 'memory_search')
  assert.ok(fade && search, '注册了 memory_fade 与 memory_search')
  const exec = (sid) => ({ agent: { session: { header: { id: sid, cwd: ws } } } })

  const failed = await fade.execute(
    { id: fadedTarget.id, impression: '好像提过爱喝乌龙茶，细节不确定', keywords: '乌龙茶,喝茶,喜好' },
    exec('s-fade'),
  )
  assert.equal(failed.ok, true)
  const after = db.findById(fadedTarget.id).row
  assert.equal(after.status, 'faded')
  assert.equal(after.content, '好像提过爱喝乌龙茶，细节不确定')
  assert.deepEqual(after.keywords, ['乌龙茶', '喝茶', '喜好'])
  const original = db.getFadedOriginal(fadedTarget.id)
  assert.ok(original && original.content.includes('乌龙茶'), '原文进了冷表')
  assert.ok(after.keywords.length > 0, '关键词自动补齐')

  const again = await fade.execute({ id: fadedTarget.id, impression: 'y' }, exec('s-fade'))
  assert.equal(again.ok, false, '非 active 条目不能再次淡忘')

  const res = await search.execute({ query: '乌龙茶' }, exec('s-search'))
  assert.ok(res.hits.some((h) => h.id === fadedTarget.id && h.status === 'faded'), '淡忘条目仍可检索且带 status')
  const rendered = search.output.render({}, res).map((x) => x.text).join('\n')
  assert.ok(rendered.includes('已淡忘'), '检索渲染带不确定标记')

  const hit = buildHitInjection(db, ws, 's-other', '乌龙茶', {}, '.dsh-meow')
  assert.ok(hit && hit.text.includes('已淡忘'), '关键词注入带不确定标记')

  const readTool = tools.find((t) => t.name === 'memory_read')
  const readRes = await readTool.execute({ id: fadedTarget.id }, exec('s-fade'))
  assert.equal(readRes.status, 'faded')
  assert.ok(readRes.faded_original && readRes.faded_original.includes('乌龙茶'), 'memory_read 给淡忘前原文')

  console.log('PASS: fade minimal version (candidates / dream round / memory_fade / archive / uncertain marks)')
} finally {
  db.close()
  closeAllDbs()
  rmSync(ws, { recursive: true, force: true })
}
