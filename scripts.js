document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPages = document.querySelectorAll('.tab-page');

    // 检查当前URL的哈希值，用于记住上次浏览的Tab
    const hash = window.location.hash.substring(1);
    let activeTabId = hash || 'red-wine'; // 默认红酒

    // 激活指定的Tab
    const activateTab = (tabId) => {
        tabButtons.forEach(btn => {
            const isActive = btn.getAttribute('data-tab') === tabId;
            btn.classList.toggle('active', isActive);
        });
        tabPages.forEach(page => {
            const isActive = page.id === tabId;
            // 使用 display 切换，并添加 active class 触发 CSS 动画
            page.classList.toggle('active', isActive);
            page.style.display = isActive ? 'block' : 'none';
        });
        // 更新URL哈希，以便刷新后能保留当前状态
        history.replaceState(null, null, '#' + tabId);
    };

    // 初始化时激活Tab
    activateTab(activeTabId);

    // 绑定按钮点击事件
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-tab');
            activateTab(targetId);
        });
    });
    
});