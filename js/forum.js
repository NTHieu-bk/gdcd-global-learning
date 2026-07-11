// ===================================================
//  forum.js — Forum / Discussion System (localStorage)
// ===================================================

const Forum = (() => {
  const STORAGE_KEY = 'gdcdForum';

  const defaultPosts = [
    {
      id: 1,
      author: 'Thầy Minh (GV)',
      role: 'teacher',
      category: 'announce',
      title: 'Chào mừng đến với không gian thảo luận!',
      content: 'Đây là nơi các em có thể đặt câu hỏi, chia sẻ suy nghĩ và trao đổi với thầy cô về chủ đề "Tôn trọng sự đa dạng dân tộc". Hãy chia sẻ thật thành thật và tôn trọng ý kiến của nhau nhé! 🌏',
      time: '2 giờ trước',
      likes: 12,
      replies: [],
      likedBy: [],
      pinned: true
    },
    {
      id: 2,
      author: 'Nguyễn Lan Anh',
      role: 'student',
      category: 'question',
      title: 'Câu hỏi về văn hóa Nhật Bản',
      content: 'Thầy ơi, em đọc được rằng người Nhật có phong tục không nhận quà bằng một tay. Điều này có liên quan gì đến sự tôn trọng không ạ? Và ở Việt Nam mình cũng có phong tục tương tự không thầy?',
      time: '1 giờ trước',
      likes: 5,
      replies: [
        { author: 'Thầy Minh (GV)', role: 'teacher', content: 'Câu hỏi rất hay Lan Anh! Đúng vậy, người Nhật nhận quà bằng hai tay thể hiện sự kính trọng. Ở Việt Nam cũng vậy – khi nhận hoặc đưa vật gì cho người lớn, dùng hai tay là lịch sự. Đây là ví dụ đẹp về sự tương đồng văn hóa giữa các nước châu Á!', time: '45 phút trước' }
      ],
      likedBy: []
    },
    {
      id: 3,
      author: 'Trần Đức Huy',
      role: 'student',
      category: 'share',
      title: 'Chia sẻ sau khi dùng AI Roleplay',
      content: 'Em vừa chat với "Kipchoge" người Maasai và ngạc nhiên lắm! Em không biết rằng họ uống sữa bò pha máu bò như một loại thức uống đặc biệt. Lúc đầu em thấy lạ nhưng sau đó em hiểu đó là văn hóa của họ và không nên phán xét. Cảm ơn hoạt động này ạ!',
      time: '30 phút trước',
      likes: 8,
      replies: [],
      likedBy: []
    }
  ];

  function getPosts() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
      return defaultPosts;
    }
    return JSON.parse(stored);
  }

  function savePosts(posts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }

  function addPost(title, content, category) {
    const user = JSON.parse(localStorage.getItem('gdcdUser') || '{}');
    const posts = getPosts();
    const newPost = {
      id: Date.now(),
      author: user.name || 'Học sinh ẩn danh',
      role: user.role || 'student',
      category,
      title,
      content,
      time: 'Vừa xong',
      likes: 0,
      replies: [],
      likedBy: [],
      pinned: false
    };
    posts.unshift(newPost);
    savePosts(posts);
    return newPost;
  }

  function addReply(postId, content) {
    const user = JSON.parse(localStorage.getItem('gdcdUser') || '{}');
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    post.replies.push({
      author: user.name || 'Học sinh ẩn danh',
      role: user.role || 'student',
      content,
      time: 'Vừa xong'
    });
    savePosts(posts);
  }

  function toggleLike(postId) {
    const user = JSON.parse(localStorage.getItem('gdcdUser') || '{}');
    const userId = user.name || 'anonymous';
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return false;
    const idx = post.likedBy.indexOf(userId);
    if (idx > -1) { post.likedBy.splice(idx, 1); post.likes--; }
    else { post.likedBy.push(userId); post.likes++; }
    savePosts(posts);
    return idx === -1; // true = liked
  }

  function getCategoryLabel(cat) {
    const map = { question: '❓ Hỏi GV', share: '💬 Chia sẻ', discuss: '🔥 Thảo luận', announce: '📢 Thông báo' };
    return map[cat] || cat;
  }

  function getCategoryColor(cat) {
    const map = { question: 'var(--blue)', share: 'var(--teal)', discuss: 'var(--rose)', announce: 'var(--gold)' };
    return map[cat] || 'var(--text-muted)';
  }

  function renderPosts(containerId, filter = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;
    let posts = getPosts();
    if (filter !== 'all') posts = posts.filter(p => p.category === filter);
    // Pinned first
    posts.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const user = JSON.parse(localStorage.getItem('gdcdUser') || '{}');
    const userId = user.name || 'anonymous';

    if (posts.length === 0) {
      container.innerHTML = '<div class="text-center text-muted" style="padding:3rem;">Chưa có bài nào. Hãy là người đầu tiên chia sẻ! ✨</div>';
      return;
    }

    container.innerHTML = posts.map(post => `
      <div class="forum-post ${post.pinned ? 'pinned' : ''}" id="post-${post.id}" style="${post.pinned ? 'border-color:rgba(251,191,36,0.4);' : ''}">
        ${post.pinned ? '<div style="font-size:0.72rem;color:var(--gold);font-weight:700;margin-bottom:0.5rem;">📌 GHIM</div>' : ''}
        <div class="forum-post-header">
          <div class="forum-avatar ${post.role}">${post.author.charAt(0).toUpperCase()}</div>
          <div class="forum-post-meta">
            <div class="name" style="display:flex;align-items:center;gap:6px;">
              ${post.author}
              <span class="role-badge ${post.role === 'teacher' ? 'gv' : 'hs'}">${post.role === 'teacher' ? 'GV' : 'HS'}</span>
            </div>
            <div class="time">${post.time}</div>
          </div>
          <span style="font-size:0.72rem;font-weight:700;color:${getCategoryColor(post.category)};padding:0.2rem 0.6rem;border-radius:var(--radius-full);background:rgba(255,255,255,0.05);">${getCategoryLabel(post.category)}</span>
        </div>
        <h4 style="font-size:0.95rem;margin-bottom:0.5rem;">${post.title}</h4>
        <div class="forum-post-content">${post.content}</div>
        
        ${post.replies.length > 0 ? `
          <div style="background:rgba(0,0,0,0.2);border-radius:var(--radius-md);padding:1rem;margin-bottom:0.75rem;">
            ${post.replies.map(r => `
              <div style="display:flex;gap:8px;margin-bottom:0.75rem;align-items:flex-start;">
                <div class="forum-avatar ${r.role}" style="width:28px;height:28px;font-size:0.75rem;flex-shrink:0;">${r.author.charAt(0)}</div>
                <div>
                  <span style="font-size:0.8rem;font-weight:700;">${r.author}</span>
                  <span class="role-badge ${r.role === 'teacher' ? 'gv' : 'hs'}" style="margin-left:4px;">${r.role === 'teacher' ? 'GV' : 'HS'}</span>
                  <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:0.25rem;">${r.content}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        
        <div class="forum-post-actions">
          <button class="action-btn ${post.likedBy.includes(userId) ? 'liked' : ''}" onclick="Forum._like(${post.id}, this)">
            ❤️ ${post.likes}
          </button>
          <button class="action-btn" onclick="Forum._toggleReply(${post.id})">
            💬 Trả lời (${post.replies.length})
          </button>
        </div>
        
        <div id="reply-box-${post.id}" style="display:none;margin-top:0.75rem;">
          <textarea class="form-textarea" style="min-height:80px;margin-bottom:0.5rem;" 
            id="reply-input-${post.id}" 
            placeholder="Nhập câu trả lời của bạn..."></textarea>
          <button class="btn btn-primary btn-sm" onclick="Forum._submitReply(${post.id}, '${containerId}')">
            Gửi trả lời
          </button>
        </div>
      </div>
    `).join('');
  }

  function _like(postId, btn) {
    const liked = toggleLike(postId);
    const post = getPosts().find(p => p.id === postId);
    if (!post) return;
    btn.textContent = `❤️ ${post.likes}`;
    btn.classList.toggle('liked', liked);
  }

  function _toggleReply(postId) {
    const box = document.getElementById(`reply-box-${postId}`);
    if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }

  function _submitReply(postId, containerId) {
    const input = document.getElementById(`reply-input-${postId}`);
    if (!input || !input.value.trim()) { showToast('Hãy nhập nội dung trả lời!', 'error'); return; }
    addReply(postId, input.value.trim());
    showToast('Đã gửi trả lời! ✅', 'success');
    renderPosts(containerId);
  }

  return { getPosts, addPost, addReply, toggleLike, renderPosts, _like, _toggleReply, _submitReply };
})();
