/* progress.js — 全站共享：连续练习天数 + 掌握度（沉浸动力，跨页）*/
(function (global) {
  'use strict';
  const DAYS_KEY = 'sg-days-v1';     // 练习过的日期集合
  const PROG_KEY = 'sg-progress-v1'; // 完成的章节 id（与 learn.js 同）

  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function getDays() { try { return JSON.parse(localStorage.getItem(DAYS_KEY) || '[]'); } catch (e) { return []; } }
  function markToday() {
    const d = getDays(), t = today();
    if (!d.includes(t)) { d.push(t); localStorage.setItem(DAYS_KEY, JSON.stringify(d)); }
    return streak();
  }
  function streak() {
    const set = new Set(getDays());
    if (!set.size) return 0;
    let n = 0; const d = new Date();
    // 从今天往回数；若今天还没练，从昨天起算也算"未中断"
    const todayStr = today();
    if (!set.has(todayStr)) d.setDate(d.getDate() - 1);
    for (; ;) {
      const s = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (set.has(s)) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }
  function doneChapters() { try { return new Set(JSON.parse(localStorage.getItem(PROG_KEY) || '[]')); } catch (e) { return new Set(); } }
  function totalPracticeDays() { return getDays().length; }
  function thisWeekDays() {
    const set = new Set(getDays()); let n = 0; const d = new Date();
    for (let i = 0; i < 7; i++) { const s = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (set.has(s)) n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  global.Progress = { markToday, streak, doneChapters, totalPracticeDays, thisWeekDays, today };
})(window);
