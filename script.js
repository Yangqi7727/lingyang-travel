// 移动端菜单交互
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // 切换汉堡菜单图标为叉号
    const spans = menuToggle.querySelectorAll('span');
    spans[0].classList.toggle('rotate1');
    spans[1].classList.toggle('hide');
    spans[2].classList.toggle('rotate2');
});

// 添加菜单展开时的样式
const style = document.createElement('style');
style.textContent = `
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background-color: #2c5f2d;
        padding: 1rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .menu-toggle span.rotate1 {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .menu-toggle span.hide {
        opacity: 0;
    }
    
    .menu-toggle span.rotate2 {
        transform: rotate(-45deg) translate(5px, -5px);
    }
`;
document.head.appendChild(style);

// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
            // 如果是移动端，点击后关闭菜单
            if (window.innerWidth < 768) {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].classList.remove('rotate1');
                spans[1].classList.remove('hide');
                spans[2].classList.remove('rotate2');
            }
        }
    });
});

// 滚动时导航栏样式变化
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});