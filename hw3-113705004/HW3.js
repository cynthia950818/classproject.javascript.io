document.getElementById('start-btn').addEventListener('click', startLotto);

function startLotto() {
    const balls = document.querySelectorAll('.ball');
    let finalNumbers = [];
    
    // 1. 產生 6 個不重複的亂數 [cite: 2, 4, 13]
    while (finalNumbers.length < 6) {
        let num = Math.floor(Math.random() * 49) + 1; // [cite: 15, 17]
        if (!finalNumbers.includes(num)) {
            finalNumbers.push(num);
        }
    }

    // 2. 逐一設定開獎動畫 
    balls.forEach((ball, index) => {
        ball.classList.remove('active');
        ball.textContent = '?';
        
        // 模擬號碼跳動的視覺效果
        let rolling = setInterval(() => {
            ball.textContent = Math.floor(Math.random() * 49) + 1;
        }, 100);

        // 依序漸次停止跳動並顯示正確號碼 (每顆間隔 800ms)
        setTimeout(() => {
            clearInterval(rolling);
            ball.textContent = finalNumbers[index];
            ball.classList.add('active');
        }, (index + 1) * 800);
    });
}