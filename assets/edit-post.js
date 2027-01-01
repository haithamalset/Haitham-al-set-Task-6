const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const userSelect = document.getElementById("userId");
const editForm = document.getElementById("editForm");
const previewTitle = document.getElementById("previewTitle");
const previewBody = document.getElementById("previewBody");
const previewAuthor = document.getElementById("previewAuthor");

async function getUsers() {
    const response = await fetch("https://dummyjson.com/users?limit=208");
    const data = await response.json();
    data.users.forEach(function (user) {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.firstName + " " + user.lastName;
    userSelect.appendChild(option);
    });
}
async function getPost() {
        const response = await fetch(
    "https://dummyjson.com/posts/" + encodeURIComponent(postId)
        );
    const post = await response.json();
        titleInput.value = post.title ?? "";
            bodyInput.value = post.body ?? "";
    userSelect.value = post.userId ?? "";
        updatePreview();
}
function updatePreview() {
        previewTitle.textContent = titleInput.value;
            previewBody.textContent = bodyInput.value;
        const selectedOption = userSelect.options[userSelect.selectedIndex];
    previewAuthor.textContent = selectedOption ? selectedOption.textContent : "";
}
titleInput.addEventListener("input", updatePreview);
bodyInput.addEventListener("input", updatePreview);
userSelect.addEventListener("change", updatePreview);

editForm.addEventListener("submit", async function (event) {
    event.preventDefault();
        const updatedPost = {
    title: titleInput.value,
    body: bodyInput.value,
    userId: Number(userSelect.value),
        };
        const response = await fetch(
    "https://dummyjson.com/posts/" + encodeURIComponent(postId),
    {
            method: "PUT",
                headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedPost),
    }
    );
        const data = await response.json();
            console.log(data);
            if (response.ok) {
    window.location.href = "post.html?id=" + encodeURIComponent(postId);
        } else {
    alert("Failed to update post");
    }
});
document.getElementById("cancelBtn")?.addEventListener("click", function () {
        window.location.href = "post.html?id=" + encodeURIComponent(postId);
});
async function init() {
        if (postId) {
    await getUsers();
    await getPost();
        } else {
    alert("Post ID is missing");
        }
    }
        init();