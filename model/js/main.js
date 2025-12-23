// 主页面初始化
window.addEventListener('DOMContentLoaded', function() {
    // 初始化导航栏
    initNavigation();
    
    // 初始化图片画廊
    initImageGallery();
    
    // 初始化互动游戏
    initGame();
    
    // 初始化滚动图片控制
    initScrollControl();
});

// 导航栏初始化
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 平滑滚动到目标位置
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
                
                // 更新活跃链接状态
                updateActiveLink(targetId);
            }
        });
    });
    
    // 监听滚动事件，更新活跃链接
    window.addEventListener('scroll', function() {
        updateActiveLinkOnScroll();
    });
}

// 更新活跃链接状态
function updateActiveLink(targetId) {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// 滚动时更新活跃链接
function updateActiveLinkOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            currentSection = '#' + section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
            link.classList.add('active');
        }
    });
}



// 图片画廊初始化
function initImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // 添加点击查看大图功能
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                // 这里将在后续实现大图查看功能
                alert('图片查看功能即将实现！');
            }
        });
    });
}

// 诗词填空游戏数据
const gameData = [
    { id: 1, title: "虞美人・春花秋月何时了", content: "春花秋月何时了，往事知多少。小楼昨夜又东风，故国不堪回首月明中。雕栏玉砌应犹在，只是朱颜改。问君能有几多愁，恰似一江春水向东流。", blanks: [3, 11, 15, 23, 27, 31, 35, 39] },
    { id: 2, title: "浪淘沙令・帘外雨潺潺", content: "帘外雨潺潺，春意阑珊。罗衾不耐五更寒。梦里不知身是客，一晌贪欢。独自莫凭栏，无限江山，别时容易见时难。流水落花春去也，天上人间。", blanks: [3, 7, 15, 19, 23, 27, 31, 39] },
    { id: 3, title: "相见欢・无言独上西楼", content: "无言独上西楼，月如钩。寂寞梧桐深院锁清秋。剪不断，理还乱，是离愁。别是一般滋味在心头。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 4, title: "相见欢・林花谢了春红", content: "林花谢了春红，太匆匆。无奈朝来寒雨晚来风。胭脂泪，相留醉，几时重。自是人生长恨水长东。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 5, title: "破阵子・四十年来家国", content: "四十年来家国，三千里地山河。凤阁龙楼连霄汉，玉树琼枝作烟萝，几曾识干戈？一旦归为臣虏，沈腰潘鬓消磨。最是仓皇辞庙日，教坊犹奏别离歌，垂泪对宫娥。", blanks: [3, 7, 11, 15, 19, 23, 27, 35] },
    { id: 6, title: "清平乐・别来春半", content: "别来春半，触目柔肠断。砌下落梅如雪乱，拂了一身还满。雁来音信无凭，路遥归梦难成。离恨恰如春草，更行更远还生。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 7, title: "望江南・多少恨", content: "多少恨，昨夜梦魂中。还似旧时游上苑，车如流水马如龙。花月正春风。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 8, title: "菩萨蛮・花明月暗笼轻雾", content: "花明月暗笼轻雾，今宵好向郎边去。刬袜步香阶，手提金缕鞋。画堂南畔见，一向偎人颤。奴为出来难，教君恣意怜。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 9, title: "渔父・浪花有意千里雪", content: "浪花有意千里雪，桃花无言一队春。一壶酒，一竿身，快活如侬有几人。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] },
    { id: 10, title: "长相思・一重山", content: "一重山，两重山。山远天高烟水寒，相思枫叶丹。菊花开，菊花残。塞雁高飞人未还，一帘风月闲。", blanks: [3, 7, 11, 15, 19, 23, 27, 31] }
];

// 诗词填空游戏状态变量
let currentLevel = 1;
let currentPoem = null;
let draggedWord = null;
let filledSlots = new Map();
let wordBankWords = [];

// 游戏相关DOM元素
const gameElements = {
    overlay: document.getElementById('game-overlay'),
    widget: document.getElementById('game-widget'),
    closeBtn: document.getElementById('close-game-btn'),
    startBtn: document.getElementById('start-lyric-game-btn')
};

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

// 获取指定关卡的数据
function getLevelData(level) {
    return gameData[level - 1] || null;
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

// 互动游戏初始化
function initGame() {
    // 初始化游戏组件
    initGameWidget();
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
        gameElements.overlay.addEventListener('click', function(e) {
            if (e.target === gameElements.overlay) {
                hideGameWidget();
            }
        });
    }
}

// 显示游戏组件
function showGameWidget() {
    gameElements.overlay.style.display = 'block';
    gameElements.widget.style.display = 'block';
    document.body.style.overflow = 'hidden'; // 禁止背景滚动
    initGameContent(); // 初始化游戏内容
}

// 隐藏游戏组件
function hideGameWidget() {
    gameElements.overlay.style.display = 'none';
    gameElements.widget.style.display = 'none';
    document.body.style.overflow = 'auto'; // 恢复背景滚动
    resetGameState(); // 重置游戏状态
}

// 初始化游戏内容
function initGameContent() {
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
    
    // 获取诗词内容和标点符号
    const content = currentPoem.content;
    
    // 将诗词分成上阙和下阙（假设上阙是前两句，下阙是后两句，适用于李煜的词）
    // 找到第二个句号的位置来分割上阙和下阙
    let secondPeriodIndex = -1;
    let periodCount = 0;
    
    for (let i = 0; i < content.length; i++) {
        if (content[i] === '。') {
            periodCount++;
            if (periodCount === 2) {
                secondPeriodIndex = i;
                break;
            }
        }
    }
    
    // 如果找不到第二个句号，使用默认分割点（取内容长度的一半）
    if (secondPeriodIndex === -1) {
        secondPeriodIndex = Math.floor(content.length / 2);
        // 确保分割点不是在标点符号上
        while (secondPeriodIndex < content.length && /[，。？！；]/.test(content[secondPeriodIndex])) {
            secondPeriodIndex++;
        }
    }
    
    // 创建上阙行
    const upperStanzaDiv = document.createElement('div');
    upperStanzaDiv.className = 'poem-line';
    
    // 创建下阙行
    const lowerStanzaDiv = document.createElement('div');
    lowerStanzaDiv.className = 'poem-line';
    
    // 填充上阙内容
    for (let i = 0; i <= secondPeriodIndex; i++) {
        const char = content[i];
        if (currentPoem.blanks.includes(i)) {
            // 创建填空槽
            const slot = document.createElement('span');
            slot.className = 'word-slot';
            slot.dataset.index = i;
            
            // 添加拖放事件
            slot.addEventListener('dragover', handleDragOver);
            slot.addEventListener('drop', handleDrop);
            slot.addEventListener('click', handleSlotClick);
            slot.addEventListener('dragstart', handleSlotDragStart);
            
            upperStanzaDiv.appendChild(slot);
        } else {
            // 创建普通字符
            const charSpan = document.createElement('span');
            charSpan.textContent = char;
            upperStanzaDiv.appendChild(charSpan);
        }
    }
    
    // 填充下阙内容
    for (let i = secondPeriodIndex + 1; i < content.length; i++) {
        const char = content[i];
        if (currentPoem.blanks.includes(i)) {
            // 创建填空槽
            const slot = document.createElement('span');
            slot.className = 'word-slot';
            slot.dataset.index = i;
            
            // 添加拖放事件
            slot.addEventListener('dragover', handleDragOver);
            slot.addEventListener('drop', handleDrop);
            slot.addEventListener('click', handleSlotClick);
            slot.addEventListener('dragstart', handleSlotDragStart);
            
            lowerStanzaDiv.appendChild(slot);
        } else {
            // 创建普通字符
            const charSpan = document.createElement('span');
            charSpan.textContent = char;
            lowerStanzaDiv.appendChild(charSpan);
        }
    }
    
    // 添加到诗词容器
    elements.poemContent.appendChild(upperStanzaDiv);
    elements.poemContent.appendChild(lowerStanzaDiv);
}

// 生成打乱的字库
function generateWordBank() {
    elements.wordBank.innerHTML = '';
    wordBankWords = [];
    
    // 获取所有需要填空的字（只包含汉字，不包含标点符号）
    const missingWords = [];
    for (let i = 0; i < currentPoem.content.length; i++) {
        if (currentPoem.blanks.includes(i)) {
            const char = currentPoem.content[i];
            // 只添加汉字到字库中，排除标点符号
            if (/[\u4e00-\u9fa5]/.test(char)) {
                missingWords.push(char);
            }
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
    const slots = document.querySelectorAll('.word-slot');
    const allFilled = slots.length === filledSlots.size;
    if (!allFilled) {
        alert('请填满所有空格！');
        return;
    }
    
    // 检查答案是否正确
    let correctCount = 0;
    const totalBlanks = slots.length;
    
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
}

// 显示失败弹窗
function showFailModal() {
    elements.failModal.style.display = 'block';
}

// 关闭弹窗
function closeModal() {
    elements.successModal.style.display = 'none';
    elements.failModal.style.display = 'none';
}

// 重置游戏
function resetGame() {
    loadLevel(currentLevel);
}

// 退出游戏
function exitGame() {
    closeModal();
    hideGameWidget();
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

// 重置游戏状态
function resetGameState() {
    currentLevel = 1;
    currentPoem = null;
    draggedWord = null;
    filledSlots.clear();
    wordBankWords = [];
    closeModal(); // 确保弹窗已关闭
}

// 点击模态框外部关闭弹窗
window.addEventListener('click', (e) => {
    if (e.target === elements.successModal || e.target === elements.failModal) {
        closeModal();
    }
});

// 页面切换动画
function animatePageTransition(fromSection, toSection) {
    fromSection.style.opacity = '0';
    fromSection.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        fromSection.style.display = 'none';
        toSection.style.display = 'block';
        toSection.style.opacity = '0';
        toSection.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            toSection.style.opacity = '1';
            toSection.style.transform = 'translateY(0)';
        }, 10);
    }, 300);
}



// 社交媒体分享功能
function shareToSocialMedia(platform, url, title) {
    let shareUrl = '';
    
    switch (platform) {
        case 'weibo':
            shareUrl = `http://service.weibo.com/share/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
            break;
        case 'wechat':
            shareUrl = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=APPID&redirect_uri=${encodeURIComponent(url)}&response_type=code&scope=snsapi_base&state=STATE#wechat_redirect`;
            break;
        case 'qq':
            shareUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
            break;
        default:
            console.error('不支持的社交媒体平台:', platform);
            return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// 响应式菜单切换
function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('mobile-menu');
}

// 添加键盘快捷键支持
document.addEventListener('keydown', function(e) {
    // 按ESC键关闭菜单
    if (e.key === 'Escape') {
        const nav = document.querySelector('nav');
        if (nav.classList.contains('mobile-menu')) {
            nav.classList.remove('mobile-menu');
        }
    }
});

// 页面加载完成后的额外初始化
window.addEventListener('load', function() {
    // 添加页面加载完成的提示
    console.log('页面加载完成，所有资源已准备就绪！');
    
    // 显示欢迎信息
    showWelcomeMessage();
});

// 显示欢迎信息
function showWelcomeMessage() {
    // 这里可以实现更复杂的欢迎动画或提示
    console.log('欢迎来到《夜宴》主题网站！');
}

// 初始化音乐控制功能
function initMusicControl() {
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    if (!musicToggle || !backgroundMusic) return;
    
    // 初始化音乐状态
    let isMuted = false;
    
    // 音乐开关按钮点击事件
    musicToggle.addEventListener('click', function() {
        isMuted = !isMuted;
        backgroundMusic.muted = isMuted;
        
        // 更新按钮样式
        if (isMuted) {
            musicToggle.classList.add('muted');
            musicToggle.querySelector('.music-icon').textContent = '🔇';
        } else {
            musicToggle.classList.remove('muted');
            musicToggle.querySelector('.music-icon').textContent = '🎵';
        }
    });
}

// 在DOM加载完成后初始化音乐控制
window.addEventListener('DOMContentLoaded', initMusicControl);

// 添加用户交互事件来播放音乐（解决浏览器自动播放限制）
document.addEventListener('click', function enableMusic() {
    const backgroundMusic = document.getElementById('background-music');
    if (backgroundMusic && backgroundMusic.paused) {
        backgroundMusic.play().catch(error => {
            console.log('音乐播放需要用户交互:', error);
        });
    }
    // 只需要触发一次
    document.removeEventListener('click', enableMusic);
});

// 添加键盘事件来播放音乐
document.addEventListener('keydown', function enableMusicKey(e) {
    const backgroundMusic = document.getElementById('background-music');
    if (backgroundMusic && backgroundMusic.paused) {
        backgroundMusic.play().catch(error => {
            console.log('音乐播放需要用户交互:', error);
        });
    }
    // 只需要触发一次
    document.removeEventListener('keydown', enableMusicKey);
});

// 初始化滚动图片控制
function initScrollControl() {
    const scrollContainer = document.querySelector('.scroll-container');
    if (!scrollContainer) return;
    
    let isDragging = false;
    let startX;
    let currentTranslate = 0;
    let isAutoScrolling = true;
    let animationId;
    
    // 自动滚动速度 (像素/毫秒) - 增加两倍（从0.2改为0.4）
    const scrollSpeed = 0.4;
    
    // 获取当前的transform值
    function getCurrentTranslate() {
        const computedStyle = window.getComputedStyle(scrollContainer);
        const matrix = new DOMMatrix(computedStyle.transform);
        return matrix.m41;
    }
    
    // 设置transform值
    function setTranslate(x) {
        scrollContainer.style.transform = `translateX(${x}px)`;
    }
    
    // 获取图片宽度用于计算循环点
    const firstImage = scrollContainer.querySelector('.night-banquet-image');
    let imageWidth = firstImage ? firstImage.offsetWidth : 0;
    // 总共有两张图片，所以总长度是图片宽度的2倍
    let totalScrollWidth = imageWidth * 2;
    
    // 更新图片宽度和总滚动宽度的函数
    function updateScrollDimensions() {
        if (firstImage) {
            imageWidth = firstImage.offsetWidth;
            totalScrollWidth = imageWidth * 2;
        }
    }
    
    // 在图片加载完成后更新尺寸
    if (firstImage) {
        if (firstImage.complete) {
            updateScrollDimensions();
        } else {
            firstImage.addEventListener('load', updateScrollDimensions);
        }
    }
    
    // 窗口大小改变时也更新尺寸
    window.addEventListener('resize', updateScrollDimensions);
    
    // 自动滚动函数
    function autoScroll() {
        if (!isAutoScrolling || isDragging) {
            animationId = requestAnimationFrame(autoScroll);
            return;
        }
        
        // 获取当前位置
        const currentX = getCurrentTranslate();
        
        // 计算新位置 (向右滚动)
        let newX = currentX + scrollSpeed;
        
        // 检查是否到达终点，实现无缝循环滚动
        // 当第二张图片完全进入视口时，重置到初始位置
        // 这样可以实现平滑的无缝循环
        if (newX >= 0 && totalScrollWidth > 0) {
            // 计算滚动偏移量（当前位置到完全显示的距离）
            const offset = newX;
            // 重置位置并保持相同的滚动速度
            newX = -totalScrollWidth + offset;
        }
        
        // 更新位置
        setTranslate(newX);
        
        // 继续动画
        animationId = requestAnimationFrame(autoScroll);
    }
    
    // 触摸开始事件
    scrollContainer.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrag(e.touches[0].clientX);
    });
    
    // 鼠标按下事件
    scrollContainer.addEventListener('mousedown', (e) => {
        if (e.button === 0) { // 只处理左键
            e.preventDefault();
            startDrag(e.clientX);
        }
    });
    
    // 开始拖拽
    function startDrag(clientX) {
        isDragging = true;
        scrollContainer.style.cursor = 'grabbing';
        startX = clientX;
        currentTranslate = getCurrentTranslate();
    }
    
    // 触摸移动事件
    scrollContainer.addEventListener('touchmove', (e) => {
        if (isDragging) {
            e.preventDefault();
            drag(e.touches[0].clientX);
        }
    });
    
    // 鼠标移动事件
    window.addEventListener('mousemove', (e) => {
        if (isDragging) {
            e.preventDefault();
            drag(e.clientX);
        }
    });
    
    // 拖拽中
    function drag(clientX) {
        if (!isDragging) return;
        
        const x = clientX;
        const walk = (x - startX); // 拖拽距离
        
        // 更新位置
        setTranslate(currentTranslate + walk);
    }
    
    // 触摸结束事件
    window.addEventListener('touchend', () => {
        endDrag();
    });
    
    // 鼠标释放事件
    window.addEventListener('mouseup', () => {
        endDrag();
    });
    
    // 结束拖拽
    function endDrag() {
        isDragging = false;
        scrollContainer.style.cursor = 'grab';
        // 拖拽结束后继续自动滚动
        currentTranslate = getCurrentTranslate();
    }
    
    // 键盘控制
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            
            // 获取当前位置
            const currentX = getCurrentTranslate();
            
            // 计算移动距离
            const moveDistance = e.key === 'ArrowLeft' ? -50 : 50;
            
            // 更新位置
            setTranslate(currentX + moveDistance);
            
            // 更新当前位置
            currentTranslate = getCurrentTranslate();
        }
    });
    
    // 当所有图片加载完成后重新计算滚动宽度
    window.addEventListener('load', function() {
        // 重新获取图片宽度
        imageWidth = firstImage ? firstImage.offsetWidth : 0;
        totalScrollWidth = imageWidth * 2;
        
        if (totalScrollWidth > 0) {
            // 设置初始位置从最右端开始（显示第二张图片）
            setTranslate(-totalScrollWidth);
        }
    });
    
    // 初始设置（如果图片已经加载完成）
    if (firstImage && firstImage.complete && totalScrollWidth > 0) {
        setTranslate(-totalScrollWidth);
    } else {
        // 默认位置
        setTranslate(0);
    }
    
    // 启动自动滚动
    animationId = requestAnimationFrame(autoScroll);
}
