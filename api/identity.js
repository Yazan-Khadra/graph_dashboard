const token = localStorage.getItem("auth_token"); // لازم يكون عندك token بعد تسجيل الدخول
const cardsContainer = document.getElementById("identityCards");

// 1. تحميل الطلبات المعلقة
async function loadPendingOrders() {
  const response = await fetch("http://127.0.0.1:8000/api/identity/pending-orders", {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Accept": "application/json"
    }
  });

  const data = await response.json();
  cardsContainer.innerHTML = ""; // تنظيف

  data.data.forEach(identity => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <b>User: ${identity.user.name}</b>
      <p>User ID : ${identity.user.id}</p>
      <p>Identity ID : ${identity.identity_id}</p>
      <img src="${identity.image_url}" alt="Identity Document">
      <div class="buttons">
        <button onclick="approve(${identity.identity_id}, ${identity.user.id})">Approve</button>
        <button onclick="reject(${identity.identity_id}, ${identity.user.id})">Deny</button>
      </div>
    `;
    cardsContainer.appendChild(card);
  });
}

// 2. الرد على الطلب
async function approve(identityId, userId) {
  await fetch("http://127.0.0.1:8000/api/identity/response", {
    method: "POST",
    headers: {
    //   "Authorization": `Bearer ${token}`,
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      response: "accept",
      identity_id: identityId,
      user_id: userId
    })
  });
  console.log(identityId);
  loadPendingOrders(); // إعادة تحميل القائمة
}

async function reject(identityId, userId) {
  await fetch("http://127.0.0.1:8000/api/identity/response", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      response: "reject",
      identity_id: identityId,
      user_id: userId
    })
  });
  loadPendingOrders();
}

// تحميل البيانات عند فتح الصفحة
loadPendingOrders();