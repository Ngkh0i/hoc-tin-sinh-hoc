function mountQuantModel(container, id) {
  'use strict';
  if (id !== 'replicate' && id !== 'phred') return;

  const model = document.createElement('section');
  model.className = 'nqm';
  container.replaceChildren(model);
  if (id === 'replicate') mountBatches();
  else mountQuality();

  function mountBatches() {
    model.innerHTML = `
      <h3>Chênh lệch do nhóm hay do lô đo?</h3>
      <p>Mười hai cây độc lập thuộc hai nhóm A và B. Mỗi cây được đo một lần.
        Số dưới mã cây là tín hiệu giả lập, tính bằng đơn vị quy ước.</p>
      <div class="nqm-actions">
        <button type="button" data-layout="split">Tách theo nhóm</button>
        <button type="button" data-layout="balanced">Chia đều hai nhóm</button>
      </div>
      <p class="nqm-tip" role="status">Chọn một cây ở mỗi lô để đổi chỗ hoặc kéo cây này lên cây kia.</p>
      <div class="nqm-batches"></div>
      <div class="nqm-report" aria-live="polite" aria-atomic="true">
        <div class="nqm-metrics">
          <div>Trung bình B − A <b data-diff></b></div>
          <div>B − A trong từng lô <b data-within></b></div>
        </div>
        <p data-explain></p>
      </div>
      <details>
        <summary>Xem cách tính tín hiệu giả lập</summary>
        <p>Mỗi cây bắt đầu ở 20 đơn vị. Cây thuộc nhóm B được cộng 4. Mọi cây đo ở lô 2
          được cộng 12. Mô hình cộng đơn giản này bỏ qua dao động ngẫu nhiên và tương tác
          giữa nhóm với lô. Đổi chỗ là giả lập lại việc đo ở lô khác.</p>
        <p>Khi toàn bộ A ở lô 1 và B ở lô 2, ta chỉ thấy 36 − 20 = 16.
          Cả hai cách tách 4 + 12 và 10 + 6 đều cho 16. Muốn phân biệt chúng,
          hãy đặt cả A và B trong cùng một lô.</p>
      </details>
      <p class="nqm-reference">Ý tưởng bố trí mẫu từ
        <a href="https://link.springer.com/article/10.1186/s13059-023-03047-z#Fig1" target="_blank" rel="noopener noreferrer">Yu và cộng sự (2023), hình 1a</a>.
        BioAtlas tự đặt số liệu minh họa.</p>`;

    const batches = model.querySelector('.nqm-batches');
    const tip = model.querySelector('.nqm-tip');
    const defaultTip = tip.textContent;
    const chips = [];
    const counts = [];
    const initial = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6'];
    let samples = initial.slice();
    let selected = null;
    let dragged = null;

    for (let batch = 0; batch < 2; batch++) {
      const lot = document.createElement('div');
      lot.className = 'nqm-lot';
      lot.innerHTML = `<div class="nqm-lot-head"><strong>Lô ${batch + 1}</strong><span></span></div>
        <div class="nqm-slots"></div>`;
      batches.append(lot);
      counts.push(lot.querySelector('span'));
      for (let slot = 0; slot < 6; slot++) {
        const index = chips.length;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.draggable = true;
        chip.innerHTML = '<strong></strong><span></span>';
        chip.addEventListener('click', () => {
          if (selected === index) select(null);
          else if (selected === null || sameBatch(selected, index)) select(index);
          else swap(selected, index);
        });
        chip.addEventListener('dragstart', event => {
          dragged = index;
          event.dataTransfer.setData('text/plain', samples[index]);
          event.dataTransfer.effectAllowed = 'move';
          select(index);
        });
        chip.addEventListener('dragover', event => {
          if (dragged !== null && !sameBatch(dragged, index)) {
            event.preventDefault();
            chip.classList.add('nqm-target');
          }
        });
        chip.addEventListener('dragleave', () => chip.classList.remove('nqm-target'));
        chip.addEventListener('drop', event => {
          if (dragged === null || sameBatch(dragged, index)) return;
          event.preventDefault();
          swap(dragged, index);
        });
        chip.addEventListener('dragend', () => {
          dragged = null;
          select(null);
        });
        lot.querySelector('.nqm-slots').append(chip);
        chips.push(chip);
      }
    }

    function sameBatch(first, second) {
      return (first < 6) === (second < 6);
    }

    function select(index) {
      selected = index;
      tip.textContent = selected === null ? defaultTip
        : `Đã chọn ${samples[selected]}. Chọn một cây ở lô ${selected < 6 ? 2 : 1} để đổi chỗ hoặc chọn lại để hủy.`;
      chips.forEach((chip, i) => {
        chip.setAttribute('aria-pressed', String(i === selected));
        chip.classList.remove('nqm-target');
      });
    }

    function swap(first, second) {
      [samples[first], samples[second]] = [samples[second], samples[first]];
      update();
    }

    function update() {
      select(null);
      const groupTotals = { A: 0, B: 0 };
      const bCounts = [0, 0];
      samples.forEach((sample, index) => {
        const group = sample[0];
        const batch = index < 6 ? 0 : 1;
        const signal = 20 + (group === 'B' ? 4 : 0) + batch * 12;
        if (group === 'B') bCounts[batch]++;
        groupTotals[group] += signal;
        const chip = chips[index];
        chip.dataset.group = group;
        chip.firstElementChild.textContent = sample;
        chip.lastElementChild.textContent = signal;
        chip.setAttribute('aria-label', `Cây ${sample}, lô ${batch + 1}, tín hiệu ${signal}`);
      });
      counts.forEach((count, i) => {
        count.textContent = `${6 - bCounts[i]} A · ${bCounts[i]} B`;
      });
      const difference = (groupTotals.B - groupTotals.A) / 6;
      const confounded = bCounts.includes(0);
      const balanced = bCounts[0] === 3;
      model.querySelector('[data-diff]').textContent = difference > 0 ? '+' + difference : String(difference);
      model.querySelector('[data-within]').textContent = confounded ? 'Thiếu nhóm đối chiếu' : '+4';
      let message = 'Hai lô đều có A và B. Có thể so sánh trong từng lô, nhưng trung bình gộp vẫn chịu ảnh hưởng của cách phân bổ mẫu. Hãy thử xếp 3 A và 3 B ở mỗi lô.';
      if (confounded) {
        message = 'Mỗi nhóm chỉ xuất hiện trong một lô riêng. Khi đổi nhóm, ta cũng đổi lô. Hai ảnh hưởng này trùng khít nên chưa thể tách chúng từ các số đo trên.';
      } else if (balanced) {
        message = 'Mỗi nhóm có số cây như nhau ở mỗi lô. Trong mô hình này, phần chênh lệch do lô triệt tiêu khi so hai trung bình. Kết quả gộp trùng với kết quả trong từng lô.';
      }
      model.querySelector('[data-explain]').textContent = message;
    }

    model.querySelector('[data-layout="split"]').addEventListener('click', () => {
      samples = initial.slice();
      update();
    });
    model.querySelector('[data-layout="balanced"]').addEventListener('click', () => {
      samples = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'A4', 'A5', 'A6', 'B4', 'B5', 'B6'];
      update();
    });
    update();
  }

  function mountQuality() {
    model.innerHTML = `
      <h3>Tăng 10 điểm Q thì số lỗi thay đổi thế nào?</h3>
      <p>Giả sử có 10.000 lần gọi base cùng điểm chất lượng. Kéo thanh trượt
        để xem số lần gọi sai kỳ vọng khi điểm Q được hiệu chuẩn tốt.</p>
      <label class="nqm-slider">
        <span>Điểm Phred <b></b></span>
        <input type="range" min="10" max="40" value="30" step="1" aria-label="Điểm Phred">
      </label>
      <div class="nqm-actions nqm-ticks">
        <button type="button" data-q="10">Q10</button>
        <button type="button" data-q="20">Q20</button>
        <button type="button" data-q="30">Q30</button>
        <button type="button" data-q="40">Q40</button>
      </div>
      <div class="nqm-report">
        <div class="nqm-metrics" aria-live="polite" aria-atomic="true">
          <div>Xác suất sai tại một vị trí <b data-probability></b></div>
          <div>Lỗi kỳ vọng trên 10.000 lần <b data-errors></b></div>
        </div>
        <canvas width="600" height="240" aria-hidden="true"></canvas>
        <p class="nqm-key">Mỗi chấm đậm tương ứng một lỗi kỳ vọng, làm tròn đến số nguyên.
          Khung hiển thị tối đa 1.000 lỗi.</p>
      </div>
      <p class="nqm-equation"><span>p = 10<sup>−Q/10</sup></span>
        <span>10.000 × 10<sup data-exponent></sup> ≈ <span data-result></span> lỗi</span>
      </p>
      <p>Tăng Q thêm 10 làm xác suất sai giảm 10 lần. Số lỗi thực tế có thể dao động quanh mức kỳ vọng.</p>
      <p class="nqm-reference">Công thức từ
        <a href="https://knowledge.illumina.com/instrumentation/general/instrumentation-general-reference_material-list/000006557" target="_blank" rel="noopener noreferrer">Illumina · Quality Scores for Next Generation Sequencing</a>.</p>`;

    const slider = model.querySelector('input');
    const context = model.querySelector('canvas').getContext('2d');
    const number = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });
    const percent = new Intl.NumberFormat('vi-VN', { style: 'percent', maximumFractionDigits: 4 });

    function drawDots(errors) {
      if (!context) return;
      context.clearRect(0, 0, 600, 240);
      for (let index = 0; index < 1000; index++) {
        const x = index % 50;
        const y = Math.floor(index / 50);
        const filled = index < Math.round(errors);
        context.fillStyle = filled ? '#73576D' : '#DCD6CA';
        context.beginPath();
        context.arc(x * 12 + 6, y * 12 + 6, filled ? 5 : 3, 0, Math.PI * 2);
        context.fill();
      }
    }

    function update() {
      const q = Number(slider.value);
      const probability = 10 ** (-q / 10);
      const errors = 10000 * probability;
      model.querySelector('.nqm-slider b').textContent = 'Q' + q;
      model.querySelector('[data-probability]').textContent = percent.format(probability);
      model.querySelector('[data-errors]').textContent = number.format(errors);
      model.querySelector('[data-exponent]').textContent = '−' + number.format(q / 10);
      model.querySelector('[data-result]').textContent = number.format(errors);
      drawDots(errors);
    }

    slider.addEventListener('input', update);
    model.querySelectorAll('[data-q]').forEach(button => {
      button.addEventListener('click', () => {
        slider.value = button.dataset.q;
        update();
      });
    });
    update();
  }
}
