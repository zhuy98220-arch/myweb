// 游戏数据 - 李煜的10首诗词
const gameData = [
    {
        id: 1,
        title: "虞美人・春花秋月何时了",
        content: "春花秋月何时了，往事知多少。小楼昨夜又东风，故国不堪回首月明中。雕栏玉砌应犹在，只是朱颜改。问君能有几多愁，恰似一江春水向东流。",
        blanks: [3, 11, 15, 23, 27, 31, 35, 39]
    },
    {
        id: 2,
        title: "浪淘沙令・帘外雨潺潺",
        content: "帘外雨潺潺，春意阑珊。罗衾不耐五更寒。梦里不知身是客，一晌贪欢。独自莫凭栏，无限江山，别时容易见时难。流水落花春去也，天上人间。",
        blanks: [3, 7, 15, 19, 23, 27, 31, 39]
    },
    {
        id: 3,
        title: "相见欢・无言独上西楼",
        content: "无言独上西楼，月如钩。寂寞梧桐深院锁清秋。剪不断，理还乱，是离愁。别是一般滋味在心头。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 4,
        title: "相见欢・林花谢了春红",
        content: "林花谢了春红，太匆匆。无奈朝来寒雨晚来风。胭脂泪，相留醉，几时重。自是人生长恨水长东。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 5,
        title: "破阵子・四十年来家国",
        content: "四十年来家国，三千里地山河。凤阁龙楼连霄汉，玉树琼枝作烟萝，几曾识干戈？一旦归为臣虏，沈腰潘鬓消磨。最是仓皇辞庙日，教坊犹奏别离歌，垂泪对宫娥。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 35]
    },
    {
        id: 6,
        title: "清平乐・别来春半",
        content: "别来春半，触目柔肠断。砌下落梅如雪乱，拂了一身还满。雁来音信无凭，路遥归梦难成。离恨恰如春草，更行更远还生。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 7,
        title: "望江南・多少恨",
        content: "多少恨，昨夜梦魂中。还似旧时游上苑，车如流水马如龙。花月正春风。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 8,
        title: "菩萨蛮・花明月暗笼轻雾",
        content: "花明月暗笼轻雾，今宵好向郎边去。刬袜步香阶，手提金缕鞋。画堂南畔见，一向偎人颤。奴为出来难，教君恣意怜。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 9,
        title: "渔父・浪花有意千里雪",
        content: "浪花有意千里雪，桃花无言一队春。一壶酒，一竿身，快活如侬有几人。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 10,
        title: "长相思・一重山",
        content: "一重山，两重山。山远天高烟水寒，相思枫叶丹。菊花开，菊花残。塞雁高飞人未还，一帘风月闲。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    }
];

// 获取指定关卡的数据
function getLevelData(level) {
    return gameData[level - 1] || null;
}

// 获取所有关卡的数据
function getAllLevelData() {
    return gameData;
}

// 检查关卡是否解锁
function isLevelUnlocked(level) {
    if (level === 1) return true;
    const stars = localStorage.getItem(`level_${level - 1}_stars`) || 0;
    return parseInt(stars) === 3;
}

// 保存关卡评分
function saveLevelScore(level, stars) {
    localStorage.setItem(`level_${level}_stars`, stars);
}

// 获取关卡评分
function getLevelScore(level) {
    return parseInt(localStorage.getItem(`level_${level}_stars`) || 0);
}

// 游戏状态变量
let currentLevel = 1;
let currentPoem = null;
let draggedWord = null;
let filledSlots = new Map();
let wordBankWords = [];

// DOM元素
const elements = {
    currentLevel: document.getElementById('current-level'),
    poemTitle: document.getElementById('poem-title'),
    poemContent: document.getElementById('poem-content'),
    wordBank: document.querySelector('.word-bank'),
    submitBtn: document.getElementById('submit-btn'),
    resetBtn: document.getElementById('reset-btn'),
    successModal: document.getElementById('success-modal'),
    failModal: document.getElementById('fail-modal'),
    exitBtn: document.getElementById('exit-btn'),
    nextLevelBtn: document.getElementById('next-level-btn'),
    retryBtn: document.getElementById('retry-btn')
};

// 初始化游戏
function initGame() {
    // 加载当前关卡数据
    loadLevel(currentLevel);
    
    // 添加事件监听器
    elements.submitBtn.addEventListener('click', checkAnswer);
    elements.resetBtn.addEventListener('click', resetGame);
    elements.exitBtn.addEventListener('click', exitGame);
    elements.nextLevelBtn.addEventListener('click', goToNextLevel);
    elements.retryBtn.addEventListener('click', retryLevel);
}

// 加载指定关卡
function loadLevel(level) {
    // 检查关卡是否解锁
    if (!isLevelUnlocked(level)) {
        alert('该关卡尚未解锁，请先完成前一关并获得3颗星！');
        return;
    }
    
    currentLevel = level;
    currentPoem = getLevelData(level);
    
    if (!currentPoem) {
        console.error('未找到关卡数据');
        return;
    }
    
    // 更新UI
    elements.currentLevel.textContent = level;
    elements.poemTitle.textContent = currentPoem.title;
    
    // 生成诗词内容和填空
    generatePoemContent();
    
    // 生成打乱的字库
    generateWordBank();
    
    // 重置状态
    filledSlots.clear();
    
    // 更新星星显示
    updateStarsDisplay();
}

// 生成诗词内容和填空
function generatePoemContent() {
    elements.poemContent.innerHTML = '';
    
    // 将诗词内容分割成行（按逗号、句号、问号等标点符号）
    const lineBreaks = /[，。？！；]/g;
    const parts = currentPoem.content.split(lineBreaks);
    const punctuation = currentPoem.content.match(lineBreaks) || [];
    
    // 确保parts和punctuation长度一致
    if (parts.length > punctuation.length) {
        punctuation.push('');
    }
    
    parts.forEach((line, lineIndex) => {
        if (!line.trim()) return;
        
        const lineDiv = document.createElement('div');
        lineDiv.className = 'poem-line';
        
        // 将行分割成字符
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const globalIndex = parts.slice(0, lineIndex).reduce((sum, l) => sum + l.length, 0) + 
                              punctuation.slice(0, lineIndex).reduce((sum, p) => sum + p.length, 0) + i;
            
            if (currentPoem.blanks.includes(globalIndex)) {
                // 创建填空槽
                const slot = document.createElement('span');
                slot.className = 'word-slot';
                slot.dataset.index = globalIndex;
                
                // 添加拖放事件
                slot.addEventListener('dragover', handleDragOver);
                slot.addEventListener('drop', handleDrop);
                slot.addEventListener('click', handleSlotClick);
                // 添加从填空槽拖回字库的功能
                slot.addEventListener('dragstart', handleSlotDragStart);
                
                lineDiv.appendChild(slot);
            } else {
                // 创建普通字符
                const charSpan = document.createElement('span');
                charSpan.textContent = char;
                lineDiv.appendChild(charSpan);
            }
        }
        
        elements.poemContent.appendChild(lineDiv);
        
        // 添加分隔符
        if (lineIndex < punctuation.length) {
            const punctuationSpan = document.createElement('span');
            punctuationSpan.textContent = punctuation[lineIndex];
            punctuationSpan.className = 'poem-line';
            elements.poemContent.appendChild(punctuationSpan);
        }
    });
}

// 生成打乱的字库
function generateWordBank() {
    elements.wordBank.innerHTML = '';
    wordBankWords = [];
    
    // 获取所有需要填空的字
    const missingWords = [];
    for (let i = 0; i < currentPoem.content.length; i++) {
        if (currentPoem.blanks.includes(i)) {
            missingWords.push(currentPoem.content[i]);
        }
    }
    
    // 打乱字的顺序
    const shuffledWords = [...missingWords].sort(() => Math.random() - 0.5);
    
    // 创建字块
    shuffledWords.forEach((word, index) => {
        const wordElement = document.createElement('div');
        wordElement.className = 'word-piece';
        wordElement.textContent = word;
        wordElement.draggable = true;
        wordElement.dataset.word = word;
        
        // 添加拖放事件
        wordElement.addEventListener('dragstart', handleDragStart);
        wordElement.addEventListener('click', handleWordClick);
        
        elements.wordBank.appendChild(wordElement);
        wordBankWords.push(wordElement);
    });
}

// 拖放事件处理
function handleDragStart(e) {
    draggedWord = e.target;
    e.dataTransfer.setData('text/plain', draggedWord.dataset.word);
    draggedWord.style.opacity = '0.5';
    // 设置拖动效果
    e.dataTransfer.effectAllowed = 'move';
}

function handleSlotDragStart(e) {
    if (!e.target.textContent) return;
    
    draggedWord = e.target;
    const word = e.target.textContent;
    e.dataTransfer.setData('text/plain', word);
    e.target.style.opacity = '0.5';
    e.dataTransfer.effectAllowed = 'move';
    
    // 创建拖动图像
    const dragImage = document.createElement('div');
    dragImage.textContent = word;
    dragImage.className = 'word-piece';
    dragImage.style.position = 'absolute';
    dragImage.style.left = '-1000px';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 25, 25);
    
    // 设置超时移除拖动图像
    setTimeout(() => document.body.removeChild(dragImage), 0);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    const word = e.dataTransfer.getData('text/plain');
    const dropTarget = e.target;
    
    // 如果拖放到字库
    if (dropTarget.classList.contains('word-bank')) {
        // 如果是从填空槽拖过来的
        if (draggedWord && draggedWord.classList.contains('word-slot')) {
            const slot = draggedWord;
            slot.textContent = '';
            slot.classList.remove('filled', 'correct', 'incorrect');
            filledSlots.delete(slot.dataset.index);
            
            // 创建新的字块
            const wordElement = document.createElement('div');
            wordElement.className = 'word-piece';
            wordElement.textContent = word;
            wordElement.draggable = true;
            wordElement.dataset.word = word;
            wordElement.addEventListener('dragstart', handleDragStart);
            wordElement.addEventListener('click', handleWordClick);
            elements.wordBank.appendChild(wordElement);
            wordBankWords.push(wordElement);
        }
    } 
    // 如果拖放到填空槽
    else if (dropTarget.classList.contains('word-slot')) {
        const slot = dropTarget;
        
        // 移除已有内容
        if (slot.textContent) {
            const removedWord = slot.textContent;
            const wordElement = document.createElement('div');
            wordElement.className = 'word-piece';
            wordElement.textContent = removedWord;
            wordElement.draggable = true;
            wordElement.dataset.word = removedWord;
            wordElement.addEventListener('dragstart', handleDragStart);
            wordElement.addEventListener('click', handleWordClick);
            elements.wordBank.appendChild(wordElement);
            wordBankWords.push(wordElement);
        }
        
        // 设置新内容
        slot.textContent = word;
        slot.classList.add('filled');
        slot.classList.remove('correct', 'incorrect');
        filledSlots.set(slot.dataset.index, word);
        
        // 如果是从字库拖过来的，移除原字块
        if (draggedWord && draggedWord.classList.contains('word-piece')) {
            draggedWord.remove();
            wordBankWords = wordBankWords.filter(w => w !== draggedWord);
        }
    }
    
    // 重置拖动状态
    if (draggedWord) {
        draggedWord.style.opacity = '';
    }
    draggedWord = null;
}

// 点击事件处理（用于没有拖放功能的设备）
function handleWordClick(e) {
    const clickedWord = e.target;
    
    // 如果已经选中了一个字块，尝试将其放到当前点击的位置
    if (draggedWord && draggedWord !== clickedWord) {
        // 如果点击的是另一个字块，交换它们
        const tempText = draggedWord.textContent;
        const tempData = draggedWord.dataset.word;
        
        draggedWord.textContent = clickedWord.textContent;
        draggedWord.dataset.word = clickedWord.dataset.word;
        
        clickedWord.textContent = tempText;
        clickedWord.dataset.word = tempData;
        
        draggedWord.classList.remove('selected');
        draggedWord = null;
    } else {
        // 高亮选中的字块
        wordBankWords.forEach(word => word.classList.remove('selected'));
        clickedWord.classList.add('selected');
        draggedWord = clickedWord;
    }
}

function handleSlotClick(e) {
    const slot = e.target;
    
    if (draggedWord && draggedWord.classList.contains('word-piece')) {
        // 从字库将字块放入填空槽
        const word = draggedWord.dataset.word;
        
        // 移除已有内容
        if (slot.textContent) {
            const removedWord = slot.textContent;
            const wordElement = document.createElement('div');
            wordElement.className = 'word-piece';
            wordElement.textContent = removedWord;
            wordElement.draggable = true;
            wordElement.dataset.word = removedWord;
            wordElement.addEventListener('dragstart', handleDragStart);
            wordElement.addEventListener('click', handleWordClick);
            elements.wordBank.appendChild(wordElement);
            wordBankWords.push(wordElement);
        }
        
        // 设置新内容
        slot.textContent = word;
        slot.classList.add('filled');
        slot.classList.remove('correct', 'incorrect');
        filledSlots.set(slot.dataset.index, word);
        
        // 移除字块
        draggedWord.remove();
        wordBankWords = wordBankWords.filter(w => w !== draggedWord);
        draggedWord = null;
    } else if (slot.textContent) {
        // 如果点击的是已填充的填空槽，将字块放回字库
        const word = slot.textContent;
        
        // 创建新的字块
        const wordElement = document.createElement('div');
        wordElement.className = 'word-piece';
        wordElement.textContent = word;
        wordElement.draggable = true;
        wordElement.dataset.word = word;
        wordElement.addEventListener('dragstart', handleDragStart);
        wordElement.addEventListener('click', handleWordClick);
        elements.wordBank.appendChild(wordElement);
        wordBankWords.push(wordElement);
        
        // 清空填空槽
        slot.textContent = '';
        slot.classList.remove('filled', 'correct', 'incorrect');
        filledSlots.delete(slot.dataset.index);
    }
}

// 检查答案
function checkAnswer() {
    // 检查是否所有填空都已完成
    const allFilled = document.querySelectorAll('.word-slot').length === filledSlots.size;
    if (!allFilled) {
        alert('请填满所有空格！');
        return;
    }
    
    // 检查答案是否正确
    let correctCount = 0;
    const totalBlanks = currentPoem.blanks.length;
    
    // 获取所有填空槽
    const slots = document.querySelectorAll('.word-slot');
    
    slots.forEach(slot => {
        const index = parseInt(slot.dataset.index);
        const userAnswer = slot.textContent;
        const correctAnswer = currentPoem.content[index];
        
        // 清除之前的样式
        slot.classList.remove('correct', 'incorrect');
        
        if (userAnswer === correctAnswer) {
            slot.classList.add('correct');
            correctCount++;
        } else {
            slot.classList.add('incorrect');
        }
    });
    
    // 计算得分
    const accuracy = correctCount / totalBlanks;
    let stars = 0;
    
    if (accuracy === 1) {
        stars = 3;
    } else if (accuracy >= 0.8) {
        stars = 2;
    } else if (accuracy >= 0.5) {
        stars = 1;
    }
    
    // 保存得分
    saveLevelScore(currentLevel, stars);
    
    // 显示结果
    if (stars === 3) {
        showSuccessModal(stars);
    } else {
        showFailModal();
    }
}

// 显示成功弹窗
function showSuccessModal(stars) {
    // 更新星星显示
    const modalStars = elements.successModal.querySelectorAll('.star');
    modalStars.forEach((star, index) => {
        star.classList.toggle('filled', index < stars);
    });
    
    // 显示弹窗
    elements.successModal.style.display = 'block';
    
    // 禁用背景滚动
    document.body.style.overflow = 'hidden';
}

// 显示失败弹窗
function showFailModal() {
    elements.failModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// 关闭弹窗
function closeModal() {
    elements.successModal.style.display = 'none';
    elements.failModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 重置游戏
function resetGame() {
    loadLevel(currentLevel);
}

// 退出游戏
function exitGame() {
    closeModal();
    // 返回首页
    window.location.href = '../../index.html';
}

// 进入下一关
function goToNextLevel() {
    closeModal();
    
    if (currentLevel < 10) {
        const nextLevel = currentLevel + 1;
        if (isLevelUnlocked(nextLevel)) {
            loadLevel(nextLevel);
        } else {
            alert('请在当前关卡获得3颗星才能解锁下一关！');
            loadLevel(currentLevel);
        }
    } else {
        alert('恭喜完成所有关卡！');
        exitGame();
    }
}

// 重新挑战当前关卡
function retryLevel() {
    closeModal();
    loadLevel(currentLevel);
}

// 更新星星显示
function updateStarsDisplay() {
    const stars = document.querySelectorAll('.game-header .star');
    const savedStars = getLevelScore(currentLevel);
    
    stars.forEach((star, index) => {
        star.classList.toggle('filled', index < savedStars);
    });
}

// 点击模态框外部关闭弹窗
window.addEventListener('click', (e) => {
    if (e.target === elements.successModal || e.target === elements.failModal) {
        closeModal();
    }
});

// 游戏悬浮组件相关DOM元素
const gameElements = {
    overlay: document.getElementById('game-overlay'),
    widget: document.getElementById('game-widget'),
    closeBtn: document.getElementById('close-game-btn'),
    startBtn: document.getElementById('start-lyric-game-btn')
};

// 显示游戏组件
function showGameWidget() {
    gameElements.overlay.style.display = 'block';
    gameElements.widget.style.display = 'block';
    document.body.style.overflow = 'hidden'; // 禁止背景滚动
    initGame(); // 初始化游戏
}

// 隐藏游戏组件
function hideGameWidget() {
    gameElements.overlay.style.display = 'none';
    gameElements.widget.style.display = 'none';
    document.body.style.overflow = 'auto'; // 恢复背景滚动
    resetGameState(); // 重置游戏状态
}

// 重置游戏状态
function resetGameState() {
    currentLevel = 1;
    currentPoem = null;
    draggedWord = null;
    filledSlots.clear();
    wordBankWords = [];
    closeModal(); // 确保弹窗已关闭
}

// 修改退出游戏函数，改为隐藏组件
function exitGame() {
    closeModal();
    hideGameWidget();
}

// 初始化游戏组件
function initGameWidget() {
    // 添加事件监听器
    if (gameElements.startBtn) {
        gameElements.startBtn.addEventListener('click', showGameWidget);
    }
    if (gameElements.closeBtn) {
        gameElements.closeBtn.addEventListener('click', hideGameWidget);
    }
    // 点击遮罩层关闭游戏
    if (gameElements.overlay) {
        gameElements.overlay.addEventListener('click', (e) => {
            if (e.target === gameElements.overlay) {
                hideGameWidget();
            }
        });
    }
}

// 页面加载完成后初始化游戏组件
window.addEventListener('DOMContentLoaded', initGameWidget);