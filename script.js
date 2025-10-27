// 创建动态背景粒子
function createParticles() {
    const background = document.getElementById('background');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 随机大小
        const size = Math.random() * 20 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // 随机位置
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // 随机颜色
        const colors = [
            'rgba(52, 152, 219, 0.5)',
            'rgba(46, 204, 113, 0.5)',
            'rgba(155, 89, 182, 0.5)',
            'rgba(241, 196, 15, 0.5)'
        ];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机动画延迟和持续时间
        const delay = Math.random() * 15;
        const duration = 15 + Math.random() * 10;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        background.appendChild(particle);
    }
}

// 平滑滚动功能
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 图片点击放大功能
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', function() {
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            cursor: pointer;
        `;
        
        // 创建大图
        const bigImg = document.createElement('img');
        bigImg.src = this.src;
        bigImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 8px;
        `;
        
        // 添加到模态框
        modal.appendChild(bigImg);
        document.body.appendChild(modal);
        
        // 点击模态框关闭
        modal.addEventListener('click', function() {
            document.body.removeChild(modal);
        });
        
        // 按ESC键关闭
        document.addEventListener('keydown', function closeOnEscape(e) {
            if (e.key === 'Escape' && document.body.contains(modal)) {
                document.body.removeChild(modal);
                document.removeEventListener('keydown', closeOnEscape);
            }
        });
    });
});

// 处理留言表单提交
function handleSubmit(event) {
    event.preventDefault();
    
    // 获取表单数据
    const form = document.getElementById('messageForm');
    const statusDiv = document.getElementById('messageStatus');
    const formData = new FormData(form);
    
    // 显示提交状态
    statusDiv.textContent = '正在发送留言...';
    statusDiv.className = 'message-status';
    statusDiv.style.display = 'block';
    
    // 这里是连接到MCP服务器的代码
    // 您需要将 'YOUR_MCP_SERVER_ENDPOINT' 替换为实际的MCP服务器地址
    const mcpServerEndpoint = 'YOUR_MCP_SERVER_ENDPOINT';
    
    // 发送数据到MCP服务器
    fetch(mcpServerEndpoint, {
        method: 'POST',
        body: JSON.stringify({
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // 成功提交
            statusDiv.textContent = '留言发送成功！感谢您的留言。';
            statusDiv.className = 'message-status success';
            form.reset();
        } else {
            // 提交失败
            statusDiv.textContent = '发送失败，请稍后再试。';
            statusDiv.className = 'message-status error';
        }
    })
    .catch(error => {
        // 网络错误
        console.error('Error:', error);
        statusDiv.textContent = '网络错误，请检查连接后重试。';
        statusDiv.className = 'message-status error';
    });
}

// 添加滚动动画
const sections = document.querySelectorAll('.section');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为每个section添加初始样式和观察
sections.forEach(section => {
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    observer.observe(section);
});

// 表单提交处理（如果需要的话）
document.addEventListener('DOMContentLoaded', function() {
    // 创建动态背景粒子
    createParticles();
    
    // 添加留言表单提交事件监听器
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', handleSubmit);
    }
    
    // 这里可以添加表单处理逻辑
    console.log('个人主页已加载');
});