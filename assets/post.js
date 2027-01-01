const params = new URLSearchParams(window.location.search);
const postId = params.get("id");
//console.log(postId);
let likes = 0;
let isLiked = false;

async function getPost() {
try {
const response = await fetch("https://dummyjson.com/posts/" + encodeURIComponent(postId));
if (!response.ok) {
throw new Error('Post request failed with status ${response.status}');
}

const post = await response.json();

document.getElementById("title").textContent = post.title ?? "";
document.getElementById("body").textContent = post.body ?? "";
document.getElementById("tags").textContent = Array.isArray(post.tags)
  ? post.tags.join(", ")
  : "";

likes = post.reactions?.likes ?? 0;
document.getElementById("likes").textContent = likes;

const usersResponse = await fetch("https://dummyjson.com/users?limit=208");
if (usersResponse.ok) {
  const data = await usersResponse.json();
  const author = data.users?.find((user) => user.id === post.userId);
  document.getElementById("author").textContent = author
    ? `${author.firstName} ${author.lastName}`
    : "Unknown";
}
} catch (error) {
console.error("Failed to load post:", error);
const bodyEl = document.getElementById("body");
if (bodyEl) bodyEl.textContent = "تعذر تحميل المنشور.";
}
}

async function getComments() {
try {
const response = await fetch(`https://dummyjson.com/posts/${postId}/comments`);
if (!response.ok) {
const response = await fetch("https://dummyjson.com/posts/" + encodeURIComponent(postId) + "/comments");
}

const data = await response.json();
(data.comments ?? []).forEach((comment) => {
  displayComment(comment.user?.fullName ?? "Unknown", comment.body ?? "");
});
} catch (error) {
console.error("Failed to load comments:", error);
}
}

function displayComment(username, text) {
const commentsContainer = document.getElementById("comments");
if (!commentsContainer) return;

const commentDiv = document.createElement("div");
commentDiv.classList.add("comment");

const name = document.createElement("strong");
name.textContent = username;

const body = document.createElement("p");
body.textContent = text;

commentDiv.appendChild(name);
commentDiv.appendChild(body);
commentsContainer.appendChild(commentDiv);
}

document.addEventListener("DOMContentLoaded", () => {
const likeBtn = document.getElementById("likeBtn");
likeBtn?.addEventListener("click", () => {
if (!isLiked) {
likes++;
isLiked = true;
likeBtn.classList.add("liked");
} else {
likes--;
isLiked = false;
likeBtn.classList.remove("liked");
}
document.getElementById("likes").textContent = likes;
});

const addCommentBtn = document.getElementById("addCommentBtn");
addCommentBtn?.addEventListener("click", () => {
const input = document.getElementById("commentInput");
const text = input?.value.trim() ?? "";
if (!text) return;

displayComment("You", text);
input.value = "";
});

document.getElementById("editBtn")?.addEventListener("click", () => {
window.location.href = 'edit-post.html?id='+postId;
});

const modal = document.getElementById("modal");

document.getElementById("deleteBtn")?.addEventListener("click", () => {
if (modal) modal.style.display = "flex";
});

document.getElementById("cancelDelete")?.addEventListener("click", () => {
if (modal) modal.style.display = "none";
});

document.getElementById("confirmDelete")?.addEventListener("click", async () => {
try {
const response = await fetch("https://dummyjson.com/posts/" + encodeURIComponent(postId), {
    method: "DELETE"
});

  const data = await response.json();
  console.log(data);

  if (response.ok) {
    window.location.href = "posts.html";
  } else {
    alert("Failed to delete post");
  }
} catch (error) {
  console.error("Delete failed:", error);
  alert("Failed to delete post");
}
});

if (postId) {
getPost();
getComments();
} else {
alert("Post ID is missing");
}
});