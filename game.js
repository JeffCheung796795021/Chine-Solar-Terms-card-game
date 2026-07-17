// ========== 2026年24节气数据 ==========
const SOLAR_TERMS_2026 = [
    { name: "小寒", month: 1, day: 5 },
    { name: "大寒", month: 1, day: 20 },
    { name: "立春", month: 2, day: 4 },
    { name: "雨水", month: 2, day: 19 },
    { name: "惊蛰", month: 3, day: 6 },
    { name: "春分", month: 3, day: 21 },
    { name: "清明", month: 4, day: 5 },
    { name: "谷雨", month: 4, day: 20 },
    { name: "立夏", month: 5, day: 6 },
    { name: "小满", month: 5, day: 21 },
    { name: "芒种", month: 6, day: 6 },
    { name: "夏至", month: 6, day: 21 },
    { name: "小暑", month: 7, day: 8 },
    { name: "大暑", month: 7, day: 23 },
    { name: "立秋", month: 8, day: 8 },
    { name: "处暑", month: 8, day: 23 },
    { name: "白露", month: 9, day: 8 },
    { name: "秋分", month: 9, day: 23 },
    { name: "寒露", month: 10, day: 8 },
    { name: "霜降", month: 10, day: 23 },
    { name: "立冬", month: 11, day: 8 },
    { name: "小雪", month: 11, day: 22 },
    { name: "大雪", month: 12, day: 7 },
    { name: "冬至", month: 12, day: 22 }
];

// ========== 游戏状态 ==========
let gameState = {
    round: 0,           // 当前轮次 (0-7)
    totalScore: 0,      // 总分
    randomDate: null,   // 电脑随机日期 {month, day}
    hand: [],           // 玩家手牌
    selectedCard: null, // 选中的卡片索引
    gameStarted: false  // 游戏是否开始
};

// ========== 工具函数 ==========

/** 将节气转换为2026年的天数（从1月1日开始） */
function solarTermToDay(term) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let day = term.day;
    for (let i = 0; i < term.month - 1; i++) {
        day += daysInMonth[i];
    }
    return day;
}

/** 将随机日期转换为天数 */
function dateToDay(month, day) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let d = day;
    for (let i = 0; i < month - 1; i++) {
        d += daysInMonth[i];
    }
    return d;
}

/** 生成2026年内的随机日期 */
function generateRandomDate() {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const totalDays = 365; // 2026不是闰年
    const randomDay = Math.floor(Math.random() * totalDays) + 1;
    
    let month = 1;
    let remaining = randomDay;
    for (let i = 0; i < 12; i++) {
        if (remaining <= daysInMonth[i]) {
            month = i + 1;
            break;
        }
        remaining -= daysInMonth[i];
    }
    
    return { month: month, day: remaining };
}

/** 打乱数组（Fisher-Yates洗牌算法） */
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/** 格式化日期显示 */
function formatDate(month, day) {
    return `${month}月${day}日`;
}

// ========== 游戏初始化 ==========

/** 开始新游戏（第一轮） */
function startNewGame() {
    gameState = {
        round: 0,
        totalScore: 0,
        randomDate: null,
        hand: [],
        selectedCard: null,
        gameStarted: true
    };
    
    document.getElementById('modal-overlay').style.display = 'none';
    startNewRound();
}

/** 开始新轮次 */
function startNewRound() {
    // 生成随机日期
    gameState.randomDate = generateRandomDate();
    
    // 从24节气中随机选取8张牌作为手牌
    const shuffledTerms = shuffleArray(SOLAR_TERMS_2026);
    gameState.hand = shuffledTerms.slice(0, 8).map((term, index) => ({
        ...term,
        id: index,
        dayNum: solarTermToDay(term)
    }));
    
    // 重置选择状态
    gameState.selectedCard = null;
    
    // 更新UI
    updateUI();
    renderHand();
    
    // 隐藏结果区域
    document.getElementById('result-area').style.display = 'none';
    
    // 显示/隐藏按钮
    document.getElementById('confirm-btn').style.display = 'inline-block';
    document.getElementById('confirm-btn').disabled = true;
    document.getElementById('new-round-btn').style.display = 'none';
}

// ========== UI更新 ==========

/** 更新游戏信息面板 */
function updateUI() {
    document.getElementById('round-display').textContent = gameState.round + 1;
    document.getElementById('score-display').textContent = gameState.totalScore;
    
    if (gameState.randomDate) {
        document.getElementById('random-date-display').textContent = 
            `${gameState.randomDate.month}月${gameState.randomDate.day}日`;
        document.getElementById('comp-month').textContent = `${gameState.randomDate.month}月`;
        document.getElementById('comp-day').textContent = gameState.randomDate.day;
    }
}

/** 渲染手牌 */
function renderHand() {
    const container = document.getElementById('hand-container');
    container.innerHTML = '';
    
    gameState.hand.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.dataset.index = index;
        
        // 添加延迟动画效果
        cardEl.style.animationDelay = `${index * 0.1}s`;
        
        if (gameState.selectedCard === index) {
            cardEl.classList.add('selected');
        }
        
        cardEl.innerHTML = `
            <div class="card-name">${card.name}</div>
        `;
        
        cardEl.onclick = () => selectCard(index);
        container.appendChild(cardEl);
    });
}

// ========== 游戏交互 ==========

/** 选择卡片 */
function selectCard(index) {
    if (gameState.round >= 8) return;
    
    gameState.selectedCard = index;
    renderHand();
    
    // 启用确定按钮
    document.getElementById('confirm-btn').disabled = false;
}

/** 打出选中的卡片 */
function playCard() {
    if (gameState.selectedCard === null || !gameState.randomDate) return;
    
    const selectedCard = gameState.hand[gameState.selectedCard];
    const randomDayNum = dateToDay(gameState.randomDate.month, gameState.randomDate.day);
    const cardDayNum = selectedCard.dayNum;
    
    // 计算分数：相差天数
    const diff = Math.abs(cardDayNum - randomDayNum);
    const roundScore = diff;
    
    // 更新总分
    gameState.totalScore += roundScore;
    
    // 显示结果
    showResult(selectedCard, roundScore, diff);
    
    // 移除打出的卡片
    gameState.hand.splice(gameState.selectedCard, 1);
    gameState.selectedCard = null;
    gameState.round++;
    
    // 更新UI
    updateUI();
    
    // 检查是否游戏结束
    if (gameState.round >= 8) {
        setTimeout(() => endGame(), 1500);
    } else {
        // 显示下一轮按钮
        document.getElementById('confirm-btn').style.display = 'none';
        document.getElementById('new-round-btn').style.display = 'inline-block';
    }
}

/** 显示本轮结果 */
function showResult(card, score, diff) {
    const resultArea = document.getElementById('result-area');
    const resultTitle = document.getElementById('result-title');
    const resultDetails = document.getElementById('result-details');
    
    let emoji, title;
    if (diff === 0) {
        emoji = '🎯';
        title = '完美匹配！';
    } else if (diff <= 3) {
        emoji = '✨';
        title = '非常接近！';
    } else if (diff <= 7) {
        emoji = '👍';
        title = '还不错！';
    } else if (diff <= 15) {
        emoji = '😐';
        title = '一般般';
    } else {
        emoji = '😅';
        title = '差得有点远';
    }
    
    resultTitle.textContent = `${emoji} ${title}`;
    resultDetails.innerHTML = `
        你打出：<strong>${card.name}</strong>（${card.month}月${card.day}日）<br>
        电脑日期：${gameState.randomDate.month}月${gameState.randomDate.day}日<br>
        相差 <strong style="color:#e74c3c;">${diff}</strong> 天，本轮得分 <strong style="color:#27ae60;">${score}</strong> 分<br>
        当前总分：<strong>${gameState.totalScore}</strong> / 360
    `;
    
    resultArea.style.display = 'block';
}

/** 结束游戏 */
function endGame() {
    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    const won = gameState.totalScore < 360;
    
    if (won) {
        modalTitle.textContent = '🎉 恭喜获胜！';
        modalBody.innerHTML = `
            <p>你成功控制了分数！</p>
            <p>8轮总分：<strong style="color:#27ae60;font-size:1.5em;">${gameState.totalScore}</strong> 分</p>
            <p>距离失败线（360分）还有 <strong>${360 - gameState.totalScore}</strong> 分的空间</p>
        `;
    } else {
        modalTitle.textContent = '😢 游戏结束';
        modalBody.innerHTML = `
            <p>你的分数达到或超过360分，输掉了这局游戏！</p>
            <p>8轮总分：<strong style="color:#e74c3c;font-size:1.5em;">${gameState.totalScore}</strong> 分</p>
            <p>超出失败线 <strong>${gameState.totalScore - 359}</strong> 分</p>
        `;
    }
    
    modal.style.display = 'flex';
}

// ========== 规则面板切换 ==========

function toggleRules() {
    const panel = document.getElementById('rules-panel');
    const text = document.getElementById('rules-text');
    
    if (panel.style.display === 'none') {
        panel.style.display = 'block';
        text.textContent = '📖 隐藏规则';
    } else {
        panel.style.display = 'none';
        text.textContent = '📖 查看规则';
    }
}

// ========== 页面加载时初始化 ==========
window.onload = function() {
    startNewGame();
};
