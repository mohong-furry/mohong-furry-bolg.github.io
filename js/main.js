// 示例文章数据
const posts = [
    {
        title: "欢迎来到我的兽窝！",
        content: "这是我的第一篇博客文章，很高兴在这里与你相遇。",
        date: "2025-01-05",
        tags: ["欢迎", "介绍"]
    },
    {
        title: "Furry文化初探",
        content: "分享我对Furry文化的理解和热爱。",
        date: "2025-01-04",
        tags: ["Furry", "文化"]
    }
];

// 动态加载文章
function loadPosts() {
    const container = document.getElementById('posts-container');
    
    posts.forEach(post => {
        const postElement = document.createElement('article');
        postElement.className = 'post-card';
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <div class="post-meta">
                <span class="post-date">${post.date}</span>
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        container.appendChild(postElement);
    });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});