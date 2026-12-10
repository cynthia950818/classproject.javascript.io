// 初始化 6 張卡片的數據
const cardsData = [[], [], [], [], [], []];

// 根據二進位邏輯將 1-63 分配到卡片中 [cite: 18, 29]
for (let i = 1; i <= 63; i++) {
    for (let bit = 0; bit < 6; bit++) {
        // 檢查數字 i 的第 bit 位元是否為 1 [cite: 44]
        if ((i >> bit) & 1) {
            cardsData[bit].push(i);
        }
    }
}

const container = document.getElementById('cards-container');

// 動態渲染卡片到 HTML
cardsData.forEach((numbers, index) => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.id = `card-${index}`;
    cardDiv.onclick = () => cardDiv.classList.toggle('selected');

    // 權值就是卡片的第一個數字 (1, 2, 4, 8, 16, 32)
    const weight = Math.pow(2, index); 
    
    cardDiv.innerHTML = `
        <h3>Card ${index + 1} </h3>
        <div class="numbers">
            ${numbers.map(n => `<span>${n}</span>`).join('')}
        </div>
    `;
    container.appendChild(cardDiv);
});

// 計算答案邏輯 [cite: 7, 29]
function calculateAnswer() {
    let total = 0;
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        if (card.classList.contains('selected')) {
            // 如果卡片被選中，加上該位元的權值 [cite: 29]
            total += Math.pow(2, index);
        }
    });

    const resultDiv = document.getElementById('result');
    if (total === 0) {
        resultDiv.innerText = "請至少選擇一張卡片！";
    } else {
        resultDiv.innerText = `你想的數字是：${total}！`;
    }
}

// 重置遊戲
function resetGame() {
    document.querySelectorAll('.card').forEach(card => card.classList.remove('selected'));
    document.getElementById('result').innerText = "";
}