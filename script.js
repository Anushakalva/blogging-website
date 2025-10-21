// DOM elements
const addPostBtn = document.getElementById("add-post");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const postsContainer = document.getElementById("posts-container");

// Load posts from localStorage
document.addEventListener("DOMContentLoaded", showPosts);

addPostBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (title === "" || content === "") {
    alert("Please enter both title and content!");
    return;
  }

  const newPost = {
    id: Date.now(),
    title,
    content,
    date: new Date().toLocaleString(),
  };

  // Get existing posts
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.unshift(newPost); // add new post on top
  localStorage.setItem("posts", JSON.stringify(posts));

  // Clear inputs and refresh display
  titleInput.value = "";
  contentInput.value = "";
  showPosts();
});

function showPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = "<p>No posts yet. Create one above!</p>";
    return;
  }

  posts.forEach((post) => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");
    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <small>${post.date}</small>
      <p>${post.content}</p>
      <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
    `;
    postsContainer.appendChild(postDiv);
  });
}

function deletePost(id) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts = posts.filter((p) => p.id !== id);
  localStorage.setItem("posts", JSON.stringify(posts));
  showPosts();
}
