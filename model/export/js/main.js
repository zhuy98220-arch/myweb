// 主页面初始化
window.addEventListener('DOMContentLoaded', function() {
    // 初始化导航栏
    initNavigation();
    
    // 初始化图片画廊
    initImageGallery();
    
    // 初始化互动游戏
    initGame();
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

// 互动游戏初始化
function initGame() {
    const gameSection = document.getElementById('game');
    if (gameSection) {
        const gameBtn = gameSection.querySelector('.btn');
        if (gameBtn) {
            gameBtn.addEventListener('click', function() {
                startDressingGame();
            });
        }
    }
}

// 开始服饰搭配游戏
function startDressingGame() {
    alert('服饰搭配挑战游戏即将开始！');
    // 这里将在后续实现游戏逻辑
}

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