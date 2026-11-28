(() => {
  "use strict";

  // Adapted from Ngkh0i/on-thi-qtsh, index.html, recordReview():
  // https://github.com/Ngkh0i/on-thi-qtsh/blob/main/index.html#L776-L786
  // A mistake reopens a question. Clearing it requires correct recall on two local dates.
  const prefix = "bioinformatics-hub:review:v1:";
  const memory = new Map();
  const unsaved = new Set();

  function localDay(now) {
    const pad = number => String(number).padStart(2, "0");
    return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  }

  function validDay(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + "T12:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function read(key) {
    if (!unsaved.has(key)) {
      try {
        const raw = window.localStorage.getItem(prefix + key);
        const row = raw && JSON.parse(raw);
        if (row && validDay(row.mistakeDay) && (row.correctDay === null || validDay(row.correctDay))) {
          memory.set(key, row);
        } else {
          memory.delete(key);
        }
      } catch { /* Keep the last readable local state. */ }
    }
    return memory.get(key);
  }

  function write(key, row) {
    if (row) memory.set(key, row);
    else memory.delete(key);
    unsaved.add(key);
    try {
      if (row) window.localStorage.setItem(prefix + key, JSON.stringify(row));
      else window.localStorage.removeItem(prefix + key);
      unsaved.delete(key);
    } catch { /* A private or full browser still supports review during this session. */ }
  }

  function record(key, outcome, day = localDay(new Date())) {
    if (typeof key !== "string" || !key.trim()) throw new TypeError("Thiếu mã câu hỏi.");
    if (outcome !== "wrong" && outcome !== "right") throw new TypeError("Kết quả câu hỏi không hợp lệ.");
    if (!validDay(day)) throw new TypeError("Ngày làm bài cần có dạng YYYY-MM-DD.");
    const previous = read(key);
    if (outcome === "wrong") {
      write(key, {mistakeDay: day, correctDay: null});
    } else if (previous && previous.correctDay !== day) {
      write(key, previous.correctDay ? null : {...previous, correctDay: day});
    }
  }

  function rows() {
    const keys = new Set(memory.keys());
    try {
      const storage = window.localStorage;
      for (let index = 0; index < storage.length; index++) {
        const key = storage.key(index);
        if (key && key.startsWith(prefix)) keys.add(key.slice(prefix.length));
      }
    } catch { /* Use the in-memory queue. */ }

    const pending = [];
    for (const key of keys) {
      const row = read(key);
      if (!row) continue;
      pending.push({
        key,
        reason: row.correctDay
          ? "Đã đúng một ngày. Hãy làm lại vào một ngày khác."
          : "Đã trả lời sai. Hãy xem lại và tự giải lần nữa.",
        mistakeDay: row.mistakeDay,
        correctDay: row.correctDay,
        correctDays: row.correctDay ? 1 : 0
      });
    }
    return pending.sort((a, b) =>
      a.correctDays - b.correctDays || a.mistakeDay.localeCompare(b.mistakeDay) || a.key.localeCompare(b.key));
  }

  window.HubReview = Object.freeze({record, rows});
})();
