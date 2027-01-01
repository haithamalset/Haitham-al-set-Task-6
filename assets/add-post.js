const USERS_API = "https://dummyjson.com/users?limit=208";
const ADD_POST_API = "https://dummyjson.com/posts/add";
const MAX_CHARS = 600;

const form = document.getElementById("addPostForm");
const titleInput = document.getElementById("postTitle");
const bodyInput = document.getElementById("postBody");
const authorSelect = document.getElementById("authorSelect");
const charCounter = document.getElementById("charCounter");
const statusEl = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

const previewTitle = document.getElementById("previewTitle");
const previewBody = document.getElementById("previewBody");
const previewAuthor = document.getElementById("previewAuthor");
const previewUserId = document.getElementById("previewUserId");
const previewAvatar = document.getElementById("previewAvatar");

const usersMap = new Map();

function updatePreview() {
const titleVal = titleInput.value.trim();
const bodyVal = bodyInput.value;
const userIdVal = authorSelect.value;
const user = usersMap.get(Number(userIdVal));

previewTitle.textContent = titleVal || "عنوان المنشور سيظهر هنا";
previewBody.textContent = bodyVal.trim() || "معاينة نص المنشور تتحدث لحظياً أثناء الكتابة...";

if (user) {
previewAuthor.textContent = '${user.firstName} ${user.lastName}';
previewUserId.textContent = 'User ID: '+user.id;
if (user.image) {
previewAvatar.src = user.image;
}
} else {
previewAuthor.textContent = "اختر كاتباً";
previewUserId.textContent = "User ID: —";
}

const len = bodyVal.length;
charCounter.textContent = '${len} / ${MAX_CHARS}';
charCounter.classList.toggle("is-near-limit", len >= MAX_CHARS - 60);
}

async function loadUsers() {
try {
const res = await fetch(USERS_API);
if (!res.ok) throw new Error('HTTP ${res.status}');
const data = await res.json();
console.log(data);
authorSelect.innerHTML = `<option value="">اختر الكاتب</option>`;
data.users.forEach((user) => {
   
    usersMap.set(user.id, user);
    const option = document.createElement("option");
    option.value = user.id;
    //console.log('${user.firstName} ');
    option.textContent = user.firstName+" "+user.lastName ;
     console.log(option);
        authorSelect.appendChild(option);
    });
        } catch (err) {
        console.error("Failed to load users:", err);
    authorSelect.innerHTML = '<option value="">تعذر تحميل المستخدمين (تحقق من الاتصال)</option>';
    statusEl.textContent = "تعذر جلب قائمة المستخدمين من API.";
            statusEl.className = "status-msg is-error";
    }
    }
            titleInput.addEventListener("input", updatePreview);
        bodyInput.addEventListener("input", updatePreview);
    authorSelect.addEventListener("change", updatePreview);

    form.addEventListener("submit", async (e) => {
    e.preventDefault();

const title = titleInput.value.trim();
const body = bodyInput.value.trim();
const userId = Number(authorSelect.value);

if (!title || !body || !userId) {
statusEl.textContent = "يرجى تعبئة العنوان، النص، واختيار الكاتب.";
statusEl.className = "status-msg is-error";
return;
}

submitBtn.disabled = true;
submitBtn.textContent = "جاري النشر...";
statusEl.textContent = "";
statusEl.className = "status-msg";

try {
const res = await fetch(ADD_POST_API, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ title, body, userId }),
});

if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

console.log("POST /posts/add Response:", data);
statusEl.textContent = "تم نشر المنشور بنجاح، جاري التحويل...";
statusEl.className = "status-msg is-success";

setTimeout(() => {
    window.location.href = "./posts.html";
}, 600);
} catch (err) {
console.error("Add post failed:", err);
statusEl.textContent = "فشل إرسال المنشور (تحقق من الاتصال بـ DummyJSON).";
statusEl.className = "status-msg is-error";
submitBtn.disabled = false;
submitBtn.textContent = "نشر المنشور";
}
});

updatePreview();
loadUsers();