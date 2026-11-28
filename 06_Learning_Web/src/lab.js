(function labModule() {
  "use strict";
  const questions = {
    "m00-records": {
      lab: 0, label: "Phân biệt tệp, bản ghi và mẫu sinh học", prompt: "practice.fasta chứa bao nhiêu bản ghi trình tự?",
      expected: 4, reason: "Có thể suy ra điều gì từ con số đó?",
      options: ["Mỗi bản ghi chắc chắn tương ứng với một cây độc lập.", "Muốn biết số cây cần bảng nối ID bản ghi với ID mẫu.", "Mỗi dòng base tương ứng với một cây."],
      correct: 1, hint: "Đếm dòng tiêu đề bắt đầu bằng >. BR01 chiếm hai dòng base nhưng chỉ có một ID.",
      explanation: "Có 4 tiêu đề. Một cây có thể cho nhiều đoạn trình tự. Muốn đếm cây phải có metadata ở cấp mẫu."
    },
    "m00-transfer": {
      lab: 0, label: "Kiểm tra nguồn trên một tệp mới", prompt: "Đổi sang transfer.fasta. Tệp này có bao nhiêu bản ghi?",
      expected: 5, reason: "Cách nào kiểm tra hai bản sao có nội dung byte giống nhau?",
      options: ["So tên hai tệp.", "So số dòng rồi kết luận.", "Tính SHA-256 trên từng tệp và đối chiếu với manifest."],
      correct: 2, hint: "Đối chiếu từng tiêu đề T với cột records trong manifest. Tên và số dòng vẫn có thể giống dù một base đã đổi.",
      explanation: "Có 5 ID từ T01 đến T05. Dấu vân tay đối chiếu nội dung byte; manifest cung cấp giá trị tham chiếu."
    },
    "m01-gc": {
      lab: 1, label: "Chọn mẫu số của GC%", prompt: "BR01 = ACGTNGC. GC% trên các base xác định bằng bao nhiêu? Làm tròn hai chữ số.",
      expected: 66.67, reason: "Phân số nào mô tả quy ước này?",
      options: ["4/7, mọi ký tự đều vào mẫu số.", "4/6, chỉ A/C/G/T vào mẫu số.", "3/6, mỗi loại base chỉ được đếm một lần."],
      correct: 1, hint: "Đếm số lần G và C xuất hiện. Tách số ký tự N khỏi mẫu số, giữ N khi tính chiều dài.",
      explanation: "G và C mỗi loại xuất hiện 2 lần. Có 6 base xác định, nên GC% là 100 × 4 / 6 = 66,67%."
    },
    "m01-transfer": {
      lab: 1, label: "Phân biệt 0% và thiếu dữ liệu", prompt: "Mẫu mới T01 = TTNCCGT. GC% trên các base xác định là bao nhiêu?",
      expected: 50, reason: "Nếu gặp T04 = NNN thì báo GC% thế nào?",
      options: ["0%, vì G và C đều có số đếm bằng 0.", "100%, vì không thấy A hoặc T.", "NA, vì không có base xác định làm mẫu số."],
      correct: 2, hint: "Trong T01 có ba ký tự G/C. Với T04, hãy viết cả tử lẫn mẫu của phân số.",
      explanation: "T01 có 3/6 base là G hoặc C, được 50%. T04 có mẫu số 0 nên giá trị chưa xác định."
    },
    "m01-real": {
      lab: 1, label: "Kiểm chứng số liệu lục lạp", prompt: "Ở NC_000932.1 có 56.066 base G/C trong 154.478 base xác định. Tính GC%, làm tròn hai chữ số.",
      expected: 36.29, reason: "Kết luận nào dùng đúng bằng chứng?",
      options: ["Phần trăm này tóm tắt thành phần base của bản ghi lục lạp đó.", "Mọi cây Arabidopsis đều có thành phần hệ gen nhân đúng bằng giá trị này.", "Hai trình tự có cùng tỷ lệ này phải có cùng thứ tự base."],
      correct: 0, hint: "Nhân 100 sau khi chia 56.066 cho 154.478. Phạm vi kết luận gắn với accession và phân tử được đo.",
      explanation: "56.066 / 154.478 × 100 = 36,293841…%. Thành phần base không tiết lộ thứ tự các base."
    },
    "m02-overlap": {
      lab: 2, label: "Đếm các k-mer chồng lấp", prompt: "Trong BR02 = AAAAA, với k = 3, từ AAA xuất hiện bao nhiêu lần?",
      expected: 3, reason: "Những vị trí bắt đầu nào được dùng (đếm từ 1)?",
      options: ["Chỉ vị trí 1 vì các đoạn trùng chữ.", "Các vị trí 1, 2 và 3 vì cửa sổ dịch một base.", "Các vị trí 1 và 4 vì cửa sổ dịch ba base."],
      correct: 1, hint: "Viết một dòng AAAAA. Gạch chân 3 ký tự đầu, dịch vùng gạch sang phải một ký tự rồi thử lần nữa.",
      explanation: "Có 5 − 3 + 1 = 3 cửa sổ chồng lấp trong cùng bản ghi."
    },
    "m02-transfer": {
      lab: 2, label: "Xử lý N và ranh giới cửa sổ", prompt: "T05 = CATNCAT. Với k = 3, có bao nhiêu cửa sổ hợp lệ?",
      expected: 2, reason: "Làm sao xử lý phần giữa chuỗi?",
      options: ["Xóa N rồi trượt trên CATCAT.", "Nối với bản ghi kế tiếp để bù cửa sổ ngắn.", "Giữ N tại vị trí cũ và loại từng cửa sổ chứa N."],
      correct: 2, hint: "Liệt kê 5 vị trí đầu. Cửa sổ bắt đầu ở vị trí 2, 3, 4 đều chạm N.",
      explanation: "CAT xuất hiện ở hai đầu. Xóa N trước sẽ tạo ra các cặp base kề nhau giả."
    },
    "m02-hamming": {
      lab: 2, label: "Từ k-mer sang khoảng cách Hamming", prompt: "Hai chuỗi AACGTA và AATGTT có khoảng cách Hamming bằng bao nhiêu?",
      expected: 2, reason: "Điều kiện nào cần có để diễn giải phép đếm?",
      options: ["Hai chuỗi cùng độ dài, so các ký tự tương ứng theo vị trí.", "Chỉ cần hai chuỗi cùng GC%.", "Cắt bỏ đuôi chuỗi dài hơn rồi báo khoảng cách của cặp ban đầu."],
      correct: 0, hint: "Viết hai chuỗi thành hai dòng. Khoanh từng cột khác nhau. Nếu chiều dài khác nhau, cần một cách so sánh khác.",
      explanation: "Hai cột khác nhau là 3 và 6. Qua bài alignment, ta sẽ xét cả thay đổi vị trí do chèn hoặc mất base."
    }
  };
  const labTitles = ["Phiếu nguồn và bản ghi", "Đo thành phần GC", "Cửa sổ k-mer và Hamming"];
  const subtitles = [
    "Nhận một tệp FASTA, kiểm tra danh tính và ghi bằng chứng để người khác tìm đúng dữ liệu.",
    "Từ một chuỗi có base chưa biết, chọn mẫu số, tính bằng tay rồi đối chiếu bằng bảng QC.",
    "Trượt từng cửa sổ trên một bản ghi, kiểm tra các từ lặp rồi so hai chuỗi theo vị trí."
  ];
  const readings = [
    "Hendrix, Applied Bioinformatics of Nucleic Acid Sequences, chương 1, §1.3–1.5 (định dạng, FASTA và cơ sở dữ liệu).",
    "Hendrix, Applied Bioinformatics of Nucleic Acid Sequences, chương 1, §1.2–1.4 (chuỗi và định dạng FASTA).",
    "Compeau & Pevzner, Bioinformatics Algorithms, tập I, chương 1 (k-mer và Hamming distance)."
  ];
  const E = value => window.HubUI.esc(String(value));
  const file = path => window.Data.labFiles[path] || "";
  const datasetNames = {practice: "Luyện tập · BR", transfer: "Bộ mới · T", real: "Lục lạp Arabidopsis"};
  const memory = [0, 1, 2].map(() => ({source: "practice", texts: {}, selected: 0, k: 3, h1: "GATC", h2: "GCTC", scores: {}}));
  const lookup = id => document.getElementById("hl-" + id);
  const btn = (id, label) => `<button class="secondary" type="button" id="hl-${id}">${label}</button>`;
  const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  function table(headers, rows) {
    const th = headers.map(item => `<th scope="col">${E(item)}</th>`).join("");
    const tr = rows.map(row => `<tr>${row.map(item => `<td>${E(item)}</td>`).join("")}</tr>`).join("");
    return `<div class="scroll"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
  }
  function tabular(path) {
    return file(path).trim().replace(/\r/g, "").split("\n").map(line => line.split("\t"));
  }
  function parseFasta(input) {
    if (!input.trim()) throw Error("Nhập ít nhất một bản ghi có tiêu đề bắt đầu bằng >.");
    if (input.length > 10000) throw Error("Bàn thực hành nhận tối đa 10.000 ký tự. Hãy dùng Python trong gói học liệu cho tệp lớn.");
    const seen = new Set(), result = [];
    const lines = input.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith(">")) {
        const id = line.slice(1).trim().split(/\s+/)[0];
        if (!id) throw Error(`Dòng ${i + 1} thiếu ID sau dấu >.`);
        if (seen.has(id)) throw Error(`Dòng ${i + 1} trùng ID ${id}. Hãy kiểm tra nguồn của từng bản ghi.`);
        if (seen.size >= 30) throw Error("Bàn thực hành nhận tối đa 30 bản ghi trong một lượt.");
        seen.add(id); result.push({id, seq: ""});
      } else {
        const current = result[result.length - 1];
        if (!current) throw Error(`Dòng ${i + 1} cần có tiêu đề >ID ở phía trước.`);
        if (/[^ACGTN]/i.test(line)) throw Error(`Dòng ${i + 1} chứa ký tự ngoài A, C, G, T, N trong quy ước của bài.`);
        current.seq += line.toUpperCase();
        if (current.seq.length > 2000) throw Error(`Bản ghi ${current.id} vượt giới hạn 2.000 base của bàn thực hành.`);
      }
    }
    const empty = result.find(record => !record.seq.length);
    if (empty) throw Error(`Bản ghi ${empty.id} thiếu trình tự.`);
    return result;
  }
  function qc(record) {
    const n = [...record.seq].filter(x => x === "N").length;
    const canonical = record.seq.length - n;
    const gc = (record.seq.match(/[GC]/g) || []).length;
    return [record.id, record.seq.length, canonical, n, canonical ? (100 * gc / canonical).toFixed(2) : "NA"];
  }
  function windows(record, k) {
    const words = [], counts = new Map();
    for (let i = 0; i + k <= record.seq.length; i++) {
      const word = record.seq.slice(i, i + k), valid = !word.includes("N");
      words.push({word, valid});
      if (valid) counts.set(word, (counts.get(word) || 0) + 1);
    }
    return {words, counts};
  }
  function question(id) {
    const q = questions[id];
    return `<form data-question="${id}" class="question" novalidate>
      <label for="hl-n-${id}">${E(q.prompt)}</label>
      <input type="text" inputmode="decimal" id="hl-n-${id}" aria-label="Đáp số" maxlength="20" placeholder="Nhập đáp số" autocomplete="off">
      <label for="hl-r-${id}" style="margin-top:10px">${E(q.reason)}</label>
      <div class="row"><select id="hl-r-${id}"><option value="">Chọn lập luận</option>${q.options.map((o, i) => `<option value="${i}">${E(o)}</option>`).join("")}</select>
      <button class="btn" type="submit">Kiểm tra</button></div>
      <output class="feedback" id="hl-f-${id}" aria-live="polite"></output>
    </form>`;
  }
  function intro(index) {
    const texts = [
      `<p>FASTA lưu các bản ghi. Mỗi tiêu đề bắt đầu bằng <code>&gt;</code>, sau đó là ID và phần mô tả tùy chọn. Các dòng base tiếp theo thuộc cùng bản ghi cho đến tiêu đề kế. <b>Mẫu sinh học</b> là đối tượng đã lấy mẫu, chẳng hạn một cây. Một mẫu có thể sinh nhiều bản ghi.</p>
       <p>So hai tệp BR và T. Hãy ghi dự đoán số bản ghi trước khi xem kết quả. Với dữ liệu công khai, giữ cả phần phiên bản của accession, ví dụ <code>NC_000932.1</code>.</p>`,
      `<p>Với chuỗi <code>GANT</code>, chiều dài là 4, có 3 base xác định và 1 G. Theo quy ước của bài, GC% = 100 × (G + C) / (A + C + G + T), tức 33,33%. Với một bản ghi toàn N, ghi <code>NA</code> vì mẫu số bằng 0.</p>
       <p>Hãy dự đoán kết quả cho BR01, sau đó dùng bảng QC để đối chiếu mẫu số. Chuyển sang bộ T để thử lại với dữ liệu mới.</p>`,
      `<p>Một k-mer là đoạn gồm k ký tự liên tiếp. Di chuyển một base sau mỗi lượt. Với bản ghi dài L, có <code>max(0, L − k + 1)</code> vị trí bắt đầu. Đếm từng bản ghi riêng và loại từng cửa sổ chứa N.</p>
       <p>Hai chuỗi cùng độ dài có thể so theo từng cột. Ví dụ <code>ACG</code> và <code>ATG</code> khác ở cột 2, nên khoảng cách Hamming bằng 1.</p>`
    ];
    return `<section class="panel"><h2>${["Tệp, bản ghi hay mẫu?", "Mẫu số thay đổi điều gì?", "Đếm một từ xuất hiện nhiều lần"][index]}</h2>${texts[index]}</section>`;
  }
  function realPanel(index) {
    const rows = tabular("data/arabidopsis_summary.tsv");
    const record = rows[1];
    if (!record) return `<p class="feedback bad">Thiếu bảng số liệu Arabidopsis trong gói học liệu.</p>`;
    return `<h3>Bản ghi công khai · ${E(record[0])}</h3>
      <p><i>${E(record[1])}</i>, lục lạp. Bảng ngoại tuyến chứa số tổng hợp cho toàn bộ bản ghi. Trình tự gốc có trên NCBI.</p>
      ${table(["Mã có phiên bản", "Chiều dài (bp)", "Base G hoặc C", "Base chưa biết"], [[record[0], record[3], record[4], "0"]])}
      <p>${index === 2 ? "Bảng thành phần không chứa thứ tự base, nên không xác định được các k-mer hay Hamming. Chọn bộ BR hoặc T để trượt trên dữ liệu có trình tự." : "Tự tính tỷ lệ từ hai số trên rồi đối chiếu ở bài M01. Khi đọc, hãy phân biệt dữ liệu của lục lạp với hệ gen trong nhân."}</p>
      <div class="row">${btn("real-tsv", "Tải bảng nguồn TSV")}${link("https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1", "Hồ sơ NCBI ↗")}${link("https://tacclab.org/gbrap/gbrap_table.php?category=PLANT&organism=Arabidopsis_thaliana", "Số đếm GBRAP ↗")}</div>`;
  }
  function render(index) {
    index = Number(index); if (![0, 1, 2].includes(index)) index = 0;
    return `<div id="hl-root">
      <div class="pagehead"><p class="eyebrow">Phòng thực hành · M0${index}</p><h1>${labTitles[index]}</h1>
      <p>${subtitles[index]}</p></div><div class="tabs" aria-label="Chọn buổi">${labTitles.map((title, i) => `<a class="pill${index === i ? " active" : ""}" ${i === index ? 'aria-current="page"' : ""} href="#lab/${i}">0${i + 1} · ${title}</a>`).join("")}</div>
      ${intro(index)}<section class="panel"><div class="leadrow"><h2>Bàn dữ liệu</h2>
      <label>Bộ dữ liệu <select id="hl-source">${Object.entries(datasetNames).map(([k, title]) => `<option value="${k}" ${memory[index].source === k ? "selected" : ""}>${title}</option>`).join("")}</select></label></div>
      <div id="hl-work"></div></section>
      ${index === 2 ? `<section class="panel"><h2>So khớp theo vị trí</h2><p>Nhập hai chuỗi A/C/G/T cùng độ dài, tối đa 50 base, theo cùng chiều. Vị trí đếm từ 1.</p>
      <div class="grid2"><label>Chuỗi thứ nhất <input id="hl-h1" class="code" maxlength="50" value="${E(memory[2].h1)}"></label><label>Chuỗi thứ hai <input id="hl-h2" class="code" maxlength="50" value="${E(memory[2].h2)}"></label></div><output class="feedback" id="hl-hout" aria-live="polite"></output></section>` : ""}
      <section class="panel"><h2>Kiểm tra và chuyển sang dữ liệu mới</h2><p>Mỗi lần chấm cần cả đáp số và lập luận. Có thể dùng dấu phẩy hoặc dấu chấm cho phần thập phân.</p>
      ${Object.keys(questions).filter(id => questions[id].lab === index).map(question).join("")}</section>
      <section class="panel"><h2>Phiếu thực hành</h2><label for="hl-note">Ghi một dự đoán đã sửa và bước kiểm tra giúp phát hiện lỗi.</label>
      <textarea id="hl-note" rows="2" maxlength="2000" placeholder="Ban đầu mình dự đoán… Sau khi kiểm tra…">${E(memory[index].note || "")}</textarea>
      <div class="row">${btn("export", "Tải phiếu Markdown")}${btn("instructions", "Tải hướng dẫn Python")}</div>
      <p class="muted">Phiếu xuất kèm đầu vào hiện tại, các câu đã trả lời trong phiên và ghi chú của bạn.</p></section>
      <p class="muted">${E(readings[index])} <a href="#books">Mở mục lục nguồn</a>. Ví dụ và tiêu chí chấm do Hub biên soạn.</p>
      ${index < 2 ? `<a class="btn" href="#lab/${index + 1}">Buổi tiếp theo · ${labTitles[index + 1]} →</a>` : `<a class="btn" href="#map">Quay lại lộ trình →</a>`}
    </div>`;
  }
  function getText(state) {
    return state.texts[state.source] ?? file("data/" + state.source + ".fasta");
  }
  function listener(id, event, callback) { const el = lookup(id); if (el) el.addEventListener(event, callback); }
  function drawWorkbench(index) {
    const state = memory[index], work = lookup("work");
    if (!work) return;
    if (state.source === "real") {
      work.innerHTML = realPanel(index);
      listener("real-tsv", "click", () => window.HubUI.download("arabidopsis_summary.tsv", file("data/arabidopsis_summary.tsv"), "text/tab-separated-values"));
      return;
    }
    const manifest = tabular("data/manifest.tsv");
    const row = manifest.find(r => r[0] === state.source + ".fasta");
    work.innerHTML = `<div class="grid2"><div><label for="hl-fasta"><b>FASTA có thể chỉnh sửa</b></label>
      <textarea id="hl-fasta" class="code" rows="8" maxlength="10000" spellcheck="false">${E(getText(state))}</textarea>
      <div class="row">${btn("restore", "Khôi phục dữ liệu mẫu")}${btn("save-fasta", "Tải FASTA hiện tại")}</div></div>
      <div><h3>Phiếu của tệp gốc</h3><p><b>${E(state.source)}.fasta</b> · mô phỏng phục vụ học tập · v1</p>
      <p>Những chuỗi này được viết cho bài học. Các tiêu đề chỉ mô tả đoạn DNA giả lập.</p>
      ${row ? `<details><summary>Manifest và dấu vân tay</summary><p>${E(row[4])} bản ghi · SHA-256</p><p class="code">${E(row[6])}</p><p class="muted">Giá trị tham chiếu cho tệp ban đầu. Lệnh <code>python verify.py --manifest-only</code> kiểm tra chính các byte của tệp ngoại tuyến.</p></details>` : ""}</div></div>
      ${index === 2 ? `<div class="row" style="margin-top:16px"><label for="hl-k">Độ dài cửa sổ <b>k = <output id="hl-kval">${state.k}</output></b></label><input id="hl-k" type="range" min="1" max="8" step="1" value="${state.k}"></div>` : ""}
      <div id="hl-results" aria-live="polite"></div>`;
    listener("fasta", "input", () => { state.texts[state.source] = lookup("fasta").value; drawResults(index); });
    listener("restore", "click", () => { delete state.texts[state.source]; state.selected = 0; drawWorkbench(index); });
    listener("save-fasta", "click", () => window.HubUI.download(state.source + "-hien-tai.fasta", getText(state), "text/plain"));
    listener("k", "input", () => { state.k = Number(lookup("k").value); lookup("kval").textContent = state.k; drawResults(index); });
    drawResults(index);
  }
  function drawResults(index) {
    const state = memory[index], box = lookup("results");
    try {
      const records = parseFasta(getText(state));
      if (index === 0) {
        box.innerHTML = `<h3>Sổ bản ghi</h3>${table(["ID", "Chiều dài sau khi ghép dòng (bp)"], records.map(r => [r.id, r.seq.length]))}<p class="note">${records.length} bản ghi · Số mẫu sinh học cần bảng metadata riêng.</p>`;
        return;
      }
      if (index === 1) {
        const headers = ["id", "length", "canonical", "n_count", "gc_pct"], rows = records.map(qc);
        box.innerHTML = `<h3>Bảng kiểm tra chất lượng</h3>${table(headers, rows)}<p class="muted">length gồm N. canonical chỉ đếm A/C/G/T. gc_pct có mẫu số bằng canonical.</p>${btn("save-qc", "Tải bảng QC (TSV)")}`;
        listener("save-qc", "click", () => window.HubUI.download("qc.tsv", [headers, ...rows].map(row => row.join("\t")).join("\n") + "\n", "text/tab-separated-values"));
        return;
      }
      state.selected = Math.min(state.selected, records.length - 1);
      const chosen = records[state.selected];
      const {words, counts} = windows(chosen, state.k);
      const kept = [...counts.values()].reduce((s, n) => s + n, 0);
      const options = records.map((r, i) => `<option value="${i}" ${i === state.selected ? "selected" : ""}>${E(r.id)}</option>`).join("");
      box.innerHTML = `<h3>Nhìn từng cửa sổ</h3><label>Bản ghi <select id="hl-selected">${options}</select></label>
        <div class="seq-letters" aria-label="Trình tự">${[...chosen.seq.slice(0, 50)].map(x => `<span class="base b${x}">${x}</span>`).join("")}${chosen.seq.length > 50 ? "…" : ""}</div>
        <p><b>${words.length}</b> vị trí bắt đầu · <b>${kept}</b> cửa sổ hợp lệ · <b>${words.length - kept}</b> cửa sổ chạm N.</p>
        ${words.length ? table(["Vị trí đầu", "k-mer", "Xử lý"], words.slice(0, 20).map((w, i) => [i + 1, w.word, w.valid ? "Đếm" : "Bỏ do N"])) : `<p class="note">Bản ghi ngắn hơn k. Không có cửa sổ đủ chiều dài.</p>`}
        ${words.length > 20 ? `<p class="muted">Hiển thị 20 cửa sổ đầu. Tổng số và bảng xuất tính trên toàn bộ chuỗi.</p>` : ""}
        <p><b>Tần số</b> · ${[...counts.entries()].sort().slice(0, 20).map(([word, count]) => `${word} × ${count}`).join(" · ") || "Không có k-mer hợp lệ"}${counts.size > 20 ? " …" : ""}</p>
        ${btn("save-k", "Tải số đếm mọi bản ghi (TSV)")}`;
      listener("selected", "change", () => { state.selected = Number(lookup("selected").value); drawResults(index); });
      listener("save-k", "click", () => {
        const rows = ["id\tkmer\tcount"];
        for (const r of records) for (const [word, count] of [...windows(r, state.k).counts].sort()) rows.push([r.id, word, count].join("\t"));
        window.HubUI.download(`k${state.k}.tsv`, rows.join("\n") + "\n", "text/tab-separated-values");
      });
    } catch (err) {
      box.innerHTML = `<p class="feedback bad">${E(err.message)}</p>`;
    }
  }
  function drawHamming() {
    const state = memory[2], a = lookup("h1").value.trim().toUpperCase(), b = lookup("h2").value.trim().toUpperCase(), out = lookup("hout");
    state.h1 = a; state.h2 = b;
    const invalid = !a || !b || a.length !== b.length || /[^ACGT]/.test(a + b);
    out.className = "feedback" + (invalid ? " bad" : "");
    if (invalid) { out.textContent = "Hãy nhập hai chuỗi A/C/G/T có cùng độ dài. N chưa xác định nên không được dùng ở phép so sánh này."; return; }
    const positions = [...a].map((x, i) => x !== b[i] ? i + 1 : null).filter(Boolean);
    out.textContent = `Hamming = ${positions.length} trên ${a.length} vị trí. ${positions.length ? "Cột khác nhau: " + positions.join(", ") + "." : "Các cột đều khớp."}`;
  }
  function grade(form, index, event) {
    event.preventDefault();
    const id = form.dataset.question, q = questions[id];
    const number = lookup("n-" + id).value.trim().replace(",", "."), reason = lookup("r-" + id).value;
    const out = lookup("f-" + id);
    if (!/^\d+(?:\.\d+)?$/.test(number) || reason === "") {
      out.className = "feedback bad"; out.textContent = "Hãy nhập một đáp số và chọn lập luận trước khi chấm."; return;
    }
    const numericCorrect = Math.abs(Number(number) - q.expected) < 0.00001, right = numericCorrect && Number(reason) === q.correct;
    memory[index].scores[id] = {number, reason, right};
    out.className = "feedback" + (right ? "" : " bad");
    out.textContent = right ? "Đúng. " + q.explanation : (numericCorrect ? "Đáp số đúng. Hãy xem lại lập luận. " : "Thử tính lại. ") + q.hint;
    window.HubUI.answer(id, right);
  }
  function evidence(index) {
    const state = memory[index], lines = [`# M0${index} · ${labTitles[index]}`, "", `Ngày xuất: ${new Date().toLocaleDateString("vi-VN")}`, `Bộ dữ liệu: ${datasetNames[state.source]}`, ""];
    if (state.source === "real") lines.push(file("data/arabidopsis_summary.tsv").trim(), "");
    else {
      const raw = getText(state);
      lines.push("## FASTA đang dùng", "", ...raw.split(/\r?\n/).map(line => "    " + line), "");
      try {
        const records = parseFasta(raw);
        if (index === 2) {
          lines.push(`k = ${state.k}`, "", "    id\tkmer\tcount");
          for (const r of records) for (const [word, count] of [...windows(r, state.k).counts].sort()) lines.push("    " + [r.id, word, count].join("\t"));
        } else lines.push("    id\tlength\tcanonical\tn_count\tgc_pct", ...records.map(r => "    " + qc(r).join("\t")));
      } catch (err) { lines.push("Lỗi đầu vào: " + err.message); }
    }
    if (index === 2) lines.push("", "## Hamming", "", `    ${state.h1}`, `    ${state.h2}`, lookup("hout").textContent);
    lines.push("", "## Tự kiểm tra", "");
    for (const [id, q] of Object.entries(questions).filter(([, q]) => q.lab === index)) {
      const row = state.scores[id]; lines.push(`- ${q.label}: ${row ? `${row.right ? "Đúng" : "Cần ôn"} · ${row.number} · ${q.options[Number(row.reason)]}` : "Chưa trả lời trong phiên"}`);
    }
    lines.push("", "## Ghi chú của tôi", "", state.note || "(Chưa ghi)", "");
    window.HubUI.download(`M0${index}-phieu-thuc-hanh.md`, lines.join("\n"), "text/markdown");
  }
  function attach(index) {
    index = Number(index); if (![0, 1, 2].includes(index)) index = 0;
    const state = memory[index]; drawWorkbench(index);
    listener("source", "change", () => { state.source = lookup("source").value; state.selected = 0; drawWorkbench(index); });
    lookup("root").querySelectorAll("form[data-question]").forEach(form => {
      form.addEventListener("submit", e => grade(form, index, e));
      const id = form.dataset.question, row = state.scores[id];
      if (row) {
        lookup("n-" + id).value = row.number;
        lookup("r-" + id).value = row.reason;
        const out = lookup("f-" + id);
        out.className = "feedback" + (row.right ? "" : " bad");
        out.textContent = row.right ? "Đúng. " + questions[id].explanation : "Cần ôn. " + questions[id].hint;
      }
    });
    if (index === 2) { listener("h1", "input", drawHamming); listener("h2", "input", drawHamming); drawHamming(); }
    listener("note", "input", () => { state.note = lookup("note").value; });
    listener("export", "click", () => evidence(index));
    listener("instructions", "click", () => window.HubUI.download("Huong-dan-thuc-hanh.md", file("README.md"), "text/markdown"));
  }
  window.HubLab = {render, attach, questions};
})();
