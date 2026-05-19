/**
 * 520表白爱心界面 - JavaScript交互逻辑
 * 包含：背景音乐控制、花瓣飘落动画、爱心点击交互、响应式适配
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化花瓣飘落效果
    initPetals();
    
    // 初始化浮动爱心
    initFloatingHearts();
    
    // 初始化爱心点击交互
    initHeartInteraction();
    
    // 初始化音乐控制
    initMusicPlayer();
    
    // 添加页面加载完成后的入场动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

/**
 * 初始化花瓣飘落动画
 */
function initPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = 20;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 8 + Math.random() * 10;
        const size = 12 + Math.random() * 15;
        const rotation = Math.random() * 360;
        
        petal.style.left = `${left}%`;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.transform = `rotate(${rotation}deg)`;
        
        container.appendChild(petal);
    }
}

/**
 * 初始化浮动爱心装饰
 */
function initFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    const heartCount = 8;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '♥';
        
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const size = 10 + Math.random() * 20;
        const delay = Math.random() * 10;
        const duration = 6 + Math.random() * 8;
        const opacity = 0.15 + Math.random() * 0.2;
        
        heart.style.top = `${top}%`;
        heart.style.left = `${left}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDelay = `${delay}s`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.opacity = opacity;
        heart.style.color = Math.random() > 0.5 ? '#FF6B8A' : '#FF1493';
        
        container.appendChild(heart);
    }
}

/**
 * 初始化爱心点击交互
 */
function initHeartInteraction() {
    const heartContainer = document.getElementById('heart-container');
    const hiddenMessage = document.getElementById('hidden-message');
    const clickHint = heartContainer.querySelector('.click-hint');
    
    heartContainer.addEventListener('click', function() {
        heartContainer.classList.add('clicked');
        
        setTimeout(() => {
            heartContainer.classList.remove('clicked');
        }, 500);
        
        hiddenMessage.classList.add('show');
        clickHint.style.display = 'none';
        
        showQuestion('question-1');
        createHeartParticles();
    });
    
    hiddenMessage.addEventListener('click', function(e) {
        if (e.target === hiddenMessage) {
            hiddenMessage.classList.remove('show');
            clickHint.style.display = 'block';
            hideAllQuestions();
        }
    });
    
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const nextCardId = this.dataset.next;
            const currentCard = this.closest('.message-card');
            
            currentCard.classList.remove('show');
            
            if (nextCardId === 'letter-card') {
                document.getElementById('letter-card').classList.add('show');
                createHeartParticles();
                setTimeout(() => createHeartParticles(), 500);
                
                setTimeout(() => {
                    document.getElementById('reveal-stickers-btn').addEventListener('click', function() {
                        const letterCard = document.getElementById('letter-card');
                        const hiddenMessage = document.getElementById('hidden-message');
                        
                        letterCard.classList.add('exit');
                        
                        setTimeout(() => {
                            letterCard.classList.remove('show', 'exit');
                            hiddenMessage.classList.remove('show');
                            
                            setTimeout(() => {
                                showLoveStickers();
                            }, 300);
                        }, 600);
                        
                        this.style.display = 'none';
                    });
                }, 500);
            } else {
                showQuestion(nextCardId);
                createHeartParticles();
            }
        });
    });
}

function hideAllQuestions() {
    document.querySelectorAll('.question-card').forEach(card => {
        card.classList.remove('show');
    });
    document.getElementById('letter-card').classList.remove('show');
}

function showQuestion(questionId) {
    hideAllQuestions();
    const card = document.getElementById(questionId);
    if (card) {
        card.classList.add('show');
    }
}

function showLoveStickers() {
    const container = document.getElementById('love-stickers-container');
    if (!container) return;

    const loveQuotes = [
        '喜欢你的笑容', '爱你每一天', '想你到失眠', '你是我的唯一', '永远在一起',
        '心跳只为你', '余生请指教', '爱你一万年', '想牵着你的手', '你最珍贵',
        '心心念念都是你', '余生有你足矣', '我的世界只有你', '爱你永不变', '每天都爱你',
        '你是我的阳光', '幸福就是和你在一起', '爱你到永远', '想你了宝贝', '你最可爱',
        '愿与你共度余生', '爱你在心口难开', '你是我的一切', '命中注定遇见你', '爱无止境',
        '爱你三生三世', '只对你有感觉', '爱不需要理由', '你是我最美的风景', '遇见你的那天起',
        '心中只有你', '爱要大声说', '你偷走我的心', '爱在心中', '甜蜜的回忆',
        '爱的告白', '心有灵犀', '一见钟情', '爱在蔓延', '爱的承诺',
        '执子之手', '与子偕老', '相濡以沫', '心心相印', '共度时光',
        '浪漫满屋', '甜蜜如糖', '柔情似水', '温馨甜蜜', '爱意满满',
        '爱你没道理', '你是我的缘', '命中注定爱你', '爱火在燃烧', '思念如潮水',
        '天天想着你', '梦中遇见你', '爱你在心间', '你是我的梦', '甜蜜的吻',
        '爱的火花', '幸福瞬间', '爱的港湾', '浪漫时光', '爱的记忆',
        '心为你动', '情为你牵', '爱到深处', '真心相爱', '永远爱你',
        '甜蜜爱恋', '温馨浪漫', '爱你永恒', '心心相系', '爱意绵绵',
        '爱的旋律', '幸福围绕', '爱的奇迹', '浪漫邂逅', '爱你如初',
        '爱你每一天每夜', '只想和你在一起', '你是我眼中最美的风景', '爱不需要言语', '心有灵犀一点通',
        '遇见你是最美的意外', '爱你胜过爱自己', '我的世界不能没有你', '爱你是我最大的幸福', '你让我的世界更美好',
        '一生一世一双人', '爱你在每一天', '想你在每一刻', '念你在每一秒', '爱你到地老天荒',
        '今生今世只爱你', '爱你是我的使命', '守护你是我的责任', '陪伴你是我的幸福', '想你想到睡不着',
        '爱你爱到骨子里', '你的笑容是我的阳光', '你的声音是我的旋律', '你的温柔是我的港湾', '你的一切我都喜欢',
        '爱你没有理由', '喜欢你的一切', '想和你一起变老', '愿与你共度余生', '爱你直到永远',
        '心里满满都是你', '梦中全是你的身影', '想你想到心都痛', '爱你爱到无法自拔', '你是我生命的意义',
        '爱你是我做过最对的事', '遇见你是我最大的幸运', '爱上你是我最美的缘分', '有你真好', '我只在乎你',
        '爱你在心口难开', '默默守护你', '永远支持你', '无条件爱你', '你是我的唯一',
        '爱情的力量', '甜蜜的爱情', '浪漫的时光', '幸福的瞬间', '美好的回忆',
        '爱的誓言', '爱的承诺', '爱的约定', '爱的守护', '爱的永恒',
        '心与心的距离', '爱与爱的默契', '情与情的交融', '魂与魂的共鸣', '心有灵犀',
        '一见钟情的心动', '日久生情的温暖', '相濡以沫的陪伴', '心心相印的默契', '白首偕老的约定',
        '执子之手与子偕老', '山盟海誓永不分离', '海枯石烂永不变心', '天荒地老爱你如初', '生生世世在一起',
        '爱是永恒的承诺', '爱是不变的信仰', '爱是心中的灯塔', '爱是生命的意义', '爱是最美的语言',
        '遇见你是命中注定', '爱上你是情不自禁', '守护你是心甘情愿', '陪伴你是三生有幸', '爱你是一生无悔',
        '愿得一人心白首不分离', '在天愿作比翼鸟在地愿为连理枝', '衣带渐宽终不悔为伊消得人憔悴', '问世间情为何物直教生死相许', '两情若是久长时又岂在朝朝暮暮',
        '春蚕到死丝方尽蜡炬成灰泪始干', '身无彩凤双飞翼心有灵犀一点通', '曾经沧海难为水除却巫山不是云', '落红不是无情物化作春泥更护花', '天涯地角有穷时只有相思无尽处',
        '相思相见知何日此时此夜难为情', '玲珑骰子安红豆入骨相思知不知', '入我相思门知我相思苦', '长相思兮长相忆短相思兮无穷极', '愿我如星君如月夜夜流光相皎洁',
        '有美人兮见之不忘一日不见兮思之如狂', '衣带渐宽终不悔为伊消得人憔悴', '死生契阔与子成说执子之手与子偕老', '结发为夫妻恩爱两不疑', '在天愿作比翼鸟在地愿为连理枝',
        '问世间情为何物直教生死相许', '落红不是无情物化作春泥更护花', '春蚕到死丝方尽蜡炬成灰泪始干', '身无彩凤双飞翼心有灵犀一点通', '曾经沧海难为水除却巫山不是云',
        '天涯地角有穷时只有相思无尽处', '相思相见知何日此时此夜难为情', '玲珑骰子安红豆入骨相思知不知', '入我相思门知我相思苦', '长相思兮长相忆短相思兮无穷极'
    ];

    const styles = ['sticker-style-1', 'sticker-style-2', 'sticker-style-3', 'sticker-style-4', 'sticker-style-5', 'sticker-style-6'];
    
    container.innerHTML = '';
    container.classList.add('show');

    const rows = 14;
    const cols = 14;
    const spacingX = window.innerWidth / cols;
    const spacingY = window.innerHeight / rows;

    let stickerIndex = 0;
    const totalStickers = loveQuotes.length;
    const placedStickers = [];

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (stickerIndex >= totalStickers) break;

            let x, y;
            let attempts = 0;
            const maxAttempts = 20;
            
            do {
                x = col * spacingX + (Math.random() - 0.5) * spacingX * 0.9;
                y = row * spacingY + (Math.random() - 0.5) * spacingY * 0.9;
                attempts++;
            } while (attempts < maxAttempts && isOverlapping(x, y, placedStickers));

            placedStickers.push({ x, y });

            const sticker = document.createElement('div');
            sticker.className = `love-sticker ${styles[stickerIndex % styles.length]}`;
            sticker.textContent = loveQuotes[stickerIndex];

            const rotation = (Math.random() - 0.5) * 35;
            const scale = 0.55 + Math.random() * 0.45;
            const fontSize = 9 + Math.random() * 9;

            sticker.style.left = `${Math.max(8, Math.min(window.innerWidth - 90, x))}px`;
            sticker.style.top = `${Math.max(8, Math.min(window.innerHeight - 55, y))}px`;
            sticker.style.setProperty('--rotation', `${rotation}deg`);
            sticker.style.transform = `rotate(${rotation}deg) scale(${scale})`;
            sticker.style.fontSize = `${fontSize}px`;
            sticker.style.animationDelay = `${stickerIndex * 0.015}s`;

            container.appendChild(sticker);
            stickerIndex++;
        }
        if (stickerIndex >= totalStickers) break;
    }
}

function isOverlapping(x, y, placedStickers) {
    const minDistance = 60;
    for (const sticker of placedStickers) {
        const distance = Math.sqrt(Math.pow(x - sticker.x, 2) + Math.pow(y - sticker.y, 2));
        if (distance < minDistance) {
            return true;
        }
    }
    return false;
}

/**
 * 创建爱心散开粒子效果
 */
function createHeartParticles() {
    const heartContainer = document.getElementById('heart-container');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('span');
        particle.innerHTML = '♥';
        particle.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            font-size: ${10 + Math.random() * 15}px;
            color: ${Math.random() > 0.5 ? '#FF1493' : '#FF6B8A'};
            opacity: 0;
            pointer-events: none;
            z-index: 200;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (360 / particleCount) * i + Math.random() * 30;
        const distance = 80 + Math.random() * 150;
        const x = Math.cos((angle * Math.PI) / 180) * distance;
        const y = Math.sin((angle * Math.PI) / 180) * distance;
        const rotation = Math.random() * 720;
        
        setTimeout(() => {
            particle.style.transition = 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
            particle.style.opacity = '1';
            particle.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(1)`;
        }, 50);
        
        setTimeout(() => {
            particle.style.opacity = '0';
            particle.style.transform = `translate(${x * 1.2}px, ${y * 1.2}px) rotate(${rotation + 180}deg) scale(0.5)`;
            setTimeout(() => {
                particle.remove();
            }, 600);
        }, 1200);
    }
}

/**
 * 初始化音乐播放器
 */
function initMusicPlayer() {
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const musicIcon = musicBtn.querySelector('.music-icon');
    const pauseIcon = musicBtn.querySelector('.pause-icon');
    
    audio.volume = volumeSlider.value / 100;
    
    musicBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play().then(() => {
                musicIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            }).catch(err => {
                console.log('音乐播放失败，请检查网络连接或点击页面任意位置后重试');
                showMusicError();
            });
        } else {
            audio.pause();
            musicIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    });
    
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value / 100;
    });
    
    document.body.addEventListener('click', function playMusicOnInteraction() {
        if (audio.paused) {
            audio.play().then(() => {
                musicIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            }).catch(err => {
                console.log('自动播放被阻止');
            });
        }
        document.body.removeEventListener('click', playMusicOnInteraction);
    });
    
    audio.addEventListener('error', function(e) {
        console.log('音频加载失败:', e);
        showMusicError();
    });
    
    audio.addEventListener('loadeddata', function() {
        console.log('音乐加载完成');
    });
}

/**
 * 显示音乐错误提示
 */
function showMusicError() {
    const notification = document.createElement('div');
    notification.className = 'music-error';
    notification.innerHTML = `
        <div class="error-content">
            <span class="error-icon">🎵</span>
            <span class="error-text">背景音乐加载失败</span>
            <span class="error-hint">请检查网络连接</span>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

/**
 * 响应式调整函数
 */
function handleResponsive() {
    const mainHeart = document.querySelector('.main-heart');
    const windowWidth = window.innerWidth;
    
    if (windowWidth < 480) {
        mainHeart.style.width = '140px';
        mainHeart.style.height = '140px';
    } else if (windowWidth < 768) {
        mainHeart.style.width = '180px';
        mainHeart.style.height = '180px';
    } else {
        mainHeart.style.width = '220px';
        mainHeart.style.height = '220px';
    }
}

window.addEventListener('resize', handleResponsive);

document.addEventListener('visibilitychange', function() {
    const audio = document.getElementById('bg-music');
    if (document.hidden) {
        audio.pause();
    }
});