let direction = 'BUY';

function setDirection(dir) {
    direction = dir;
    const buyBtn = document.getElementById('buyBtn');
    const sellBtn = document.getElementById('sellBtn');

    if (dir === 'BUY') {
        buyBtn.classList.add('active');
        sellBtn.classList.remove('active');
    } else {
        sellBtn.classList.add('active');
        buyBtn.classList.remove('active');
    }
}

function calculate() {
    const p1 = parseFloat(document.getElementById('p1').value);
    const p2 = parseFloat(document.getElementById('p2').value);
    const alertPanel = document.getElementById('alertPanel');

    function showAlert(message) {
        alertPanel.textContent = message;
        alertPanel.classList.add('visible');
    }

    alertPanel.classList.remove('visible');

    if (isNaN(p1) || isNaN(p2)) {
        showAlert('P1 va P2 narxlarni kiriting!');
        return;
    }

    if (p1 <= p2) {
        showAlert('P1 (HIGH) P2 (LOW) dan katta bo\'lishi kerak!');
        return;
    }

    // 1-qadam: Masofa hisoblash (pointlarda)
    const pointSize = 0.001;
    const masofa = Math.round((p1 - p2) / pointSize);

    // 2-qadam: Offset (20%)
    const offset = masofa * 0.20;

    // 3-qadam: Risk
    const risk = offset * 2;

    let entry, stopLoss, tp1, tp2, tp3;

    if (direction === 'BUY') {
        // BUY: P1 (yuqori narx) asosida
        entry = p1 + offset * pointSize;
        stopLoss = p1 - offset * pointSize;
        tp1 = entry + (risk * 3) * pointSize;
        tp2 = entry + (risk * 5) * pointSize;
        tp3 = entry + (risk * 10) * pointSize;
    } else {
        // SELL: P2 (pastki narx) asosida
        entry = p2 - offset * pointSize;
        stopLoss = p2 + offset * pointSize;
        tp1 = entry - (risk * 3) * pointSize;
        tp2 = entry - (risk * 5) * pointSize;
        tp3 = entry - (risk * 10) * pointSize;
    }

    // Formatlash
    const emoji = direction === 'BUY' ? '🟢' : '🔴';
    const dirText = direction === 'BUY' ? 'BUY' : 'SELL';

    const signalText = `${emoji} ${dirText} XAGUSD

📍 Entry: ${entry.toFixed(4)}
🛑 Stop Loss: ${stopLoss.toFixed(4)}
TP1 (1:3): ${tp1.toFixed(4)}
TP2 (1:5): ${tp2.toFixed(4)}
TP3 (1:10): ${tp3.toFixed(4)}`;

    document.getElementById('signalText').textContent = signalText;
    document.getElementById('resultSection').style.display = 'block';
}

function copySignal() {
    const signalText = document.getElementById('signalText').textContent;

    navigator.clipboard.writeText(signalText).then(() => {
        const copyBtn = document.querySelector('.copy-btn');
        const copyText = document.getElementById('copyText');

        copyBtn.classList.add('copied');
        copyText.textContent = 'Nusxalandi ✓';

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyText.textContent = 'Copy';
        }, 2000);
    }).catch(() => {
        // Fallback uchun
        const textarea = document.createElement('textarea');
        textarea.value = signalText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        const copyBtn = document.querySelector('.copy-btn');
        const copyText = document.getElementById('copyText');
        copyBtn.classList.add('copied');
        copyText.textContent = 'Nusxalandi ✓';

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyText.textContent = 'Copy';
        }, 2000);
    });
}
