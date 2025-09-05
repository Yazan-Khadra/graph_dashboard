const API_URL = "http://127.0.0.1:8000/api/technical-support"; 
// غير الـ IP حسب جهازك

document.addEventListener("DOMContentLoaded", () => {
  loadRequests();
});

// جلب الطلبات من الـ backend
async function loadRequests() {
  try {
    const res = await fetch(`${API_URL}/issues`);
    const data = await res.json();

    const container = document.querySelector(".requests");
    container.innerHTML = "<h2>User Requests</h2>"; // reset

    data.data.forEach(issue => {
      const card = document.createElement("div");
      card.classList.add("request-card");

      card.innerHTML = `
        <p><strong>Name:</strong> ${issue.name}</p>
        <p><strong>Email:</strong> ${issue.email}</p>
        <p><strong>Issue:</strong> ${issue.issue}</p>
        <p><strong>Description:</strong> ${issue.description}</p>
        <button class="reply-btn" onclick="openReply(this)">Reply</button>
        <div class="reply-form hidden">
          <textarea placeholder="Write your response..."></textarea>
          <button onclick="sendReply(this, ${issue.id})">Send Reply</button>
        </div>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading issues:", err);
  }
}

// فتح نموذج الرد
function openReply(btn) {
  const form = btn.nextElementSibling;
  form.classList.toggle("hidden");
}

// إرسال الرد للباكند
async function sendReply(btn, id) {
  const textarea = btn.previousElementSibling;
  const responseText = textarea.value;

  if (!responseText) {
    alert("Please write a response first!");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/respond/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ response: responseText })
    });

    const data = await res.json();
    alert(data.message);

    // إعادة تحميل الطلبات بعد الرد
    loadRequests();
  } catch (err) {
    console.error("Error sending reply:", err);
  }
}
