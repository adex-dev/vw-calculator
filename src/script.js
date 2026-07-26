      // DOM Elements
      const width1Input = document.getElementById("width1");
      const padding1Input = document.getElementById("padding1");
      const width2Input = document.getElementById("width2");
      const padding2Input = document.getElementById("padding2");
      const unitSelect = document.getElementById("unitSelect");
      const unitLabel1 = document.getElementById("unitLabel1");
      const unitLabel2 = document.getElementById("unitLabel2");

      const minDisplay = document.getElementById("minDisplay");
      const maxDisplay = document.getElementById("maxDisplay");
      const interceptDisplay = document.getElementById("interceptDisplay");
      const vwDisplay = document.getElementById("vwDisplay");
      const minValue = document.getElementById("minValue");
      const maxValue = document.getElementById("maxValue");
      const vwValue = document.getElementById("vwValue");
      const previewList = document.getElementById("previewList");

      // Helper: round ke 3 desimal
      function round3(num) {
        return Math.round(num * 1000) / 1000;
      }

      // Helper: konversi nilai ke px
      function toPx(value, unit) {
        if (unit === "px") return value;
        return value * 16; // rem atau em ke px
      }

      function calculate() {
        const unit = unitSelect.value;
        const w1 = parseFloat(width1Input.value) || 401;
        const p1Input = parseFloat(padding1Input.value) || 2.25;
        const w2 = parseFloat(width2Input.value) || 480;
        const p2Input = parseFloat(padding2Input.value) || 3.5;

        // Konversi input ke px
        const p1 = toPx(p1Input, unit);
        const p2 = toPx(p2Input, unit);

        // Update label satuan
        unitLabel1.textContent = unit;
        unitLabel2.textContent = unit;

        // Hitung
        const m = (p2 - p1) / (w2 - w1);
        const b = p1 - m * w1;

        const vw = m * 100;
        const interceptRem = b / 16;
        const minRem = p1 / 16;
        const maxRem = p2 / 16;

        // Round ke 3 desimal
        const minRounded = round3(minRem);
        const maxRounded = round3(maxRem);
        const vwRounded = round3(vw);
        const interceptRounded = round3(interceptRem);

        // Update display (tetap dalam rem)
        minDisplay.textContent = minRounded;
        maxDisplay.textContent = maxRounded;
        vwDisplay.textContent = vwRounded;
        interceptDisplay.textContent = interceptRounded;

        minValue.textContent = minRounded + " rem";
        maxValue.textContent = maxRounded + " rem";
        vwValue.textContent = vwRounded + " vw";

        generatePreview(w1, p1, w2, p2, m, b);
      }

      function generatePreview(w1, p1, w2, p2, m, b) {
        const screens = [
          320, 375, 401, 414, 430, 450, 480, 600, 768, 1024, 1280, 1440,2560
        ];

        let html = "";
        screens.forEach((width) => {
          const value = m * width + b;
          const clamped = Math.min(Math.max(value, p1), p2);
          const percent = ((clamped - p1) / (p2 - p1)) * 100;

          let status = "";
          let statusClass = "";
          if (clamped === p1) {
            status = "MIN";
            statusClass = "min";
          } else if (clamped === p2) {
            status = "MAX";
            statusClass = "max";
          } else if (width === w1 || width === w2) {
            status = "IDEAL";
            statusClass = "ideal";
          } else {
            status = "~";
            statusClass = "transition";
          }

          html += `
                <div class="preview-item">
                    <span class="screen">${width}px</span>
                    <div class="bar-container">
                        <div class="bar" style="width: ${percent}%;"></div>
                    </div>
                    <span class="value">${clamped.toFixed(1)}px (${(clamped / 16).toFixed(2)}rem)</span>
                    <span class="status ${statusClass}">${status}</span>
                </div>
            `;
        });

        previewList.innerHTML = html;
      }

      function copyResult() {
        const unit = unitSelect.value;
        const w1 = parseFloat(width1Input.value) || 401;
        const p1Input = parseFloat(padding1Input.value) || 2.25;
        const w2 = parseFloat(width2Input.value) || 480;
        const p2Input = parseFloat(padding2Input.value) || 3.5;

        const p1 = toPx(p1Input, unit);
        const p2 = toPx(p2Input, unit);

        const m = (p2 - p1) / (w2 - w1);
        const b = p1 - m * w1;
        const vw = m * 100;
        const interceptRem = b / 16;
        const minRem = p1 / 16;
        const maxRem = p2 / 16;

        const minRounded = round3(minRem);
        const maxRounded = round3(maxRem);
        const vwRounded = round3(vw);
        const interceptRounded = round3(interceptRem);

        const clamp = `clamp(${minRounded}rem,calc(${interceptRounded}rem+${vwRounded}vw),${maxRounded}rem)`;

        navigator.clipboard
          .writeText(clamp)
          .then(() => {
            const btn = document.querySelector("button");
            const original = btn.textContent;
            btn.textContent = "✅ Copied!";
            btn.style.background = "#059669";
            setTimeout(() => {
              btn.textContent = original;
              btn.style.background = "#4a6cf7";
            }, 2000);
          })
          .catch(() => {
            alert("❌ Gagal copy!");
          });
      }

      // Event listeners
      [
        width1Input,
        padding1Input,
        width2Input,
        padding2Input,
        unitSelect,
      ].forEach((input) => {
        input.addEventListener("input", calculate);
      });
      unitSelect.addEventListener("change", calculate);

      // Initial calculation
      calculate();