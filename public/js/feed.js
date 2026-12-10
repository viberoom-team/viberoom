const postForm = document.getElementById('post-form');
const feedContainer = document.getElementById('feed-container');

async function loadPosts() {
  const res = await fetch('/api/posts');
  const posts = await res.json();

  feedContainer.innerHTML = posts.map(post => `
    <article class="post-card">
      <h3>${post.author}</h3>
      ${post.imageUrl ? `<img src="${post.imageUrl}" alt="Post image" style="max-width: 100%;">` : ''}
      <p>${post.caption}</p>
      <small>${new Date(post.createdAt).toLocaleString()}</small>
    </article>
  `).join('');
}

postForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const author = document.getElementById('author-input').value.trim();
  const caption = document.getElementById('caption-input').value.trim();
  const imageUrl = document.getElementById('image-input').value.trim();

  await fetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author, caption, imageUrl })
  });

  postForm.reset();
  loadPosts();
});

loadPosts();