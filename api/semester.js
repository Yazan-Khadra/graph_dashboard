const editBtn = document.getElementById("editSemesterBtn");
const modal = document.getElementById("editModal");
const closeModal = document.getElementById("closeModal");
const closeBtn = document.getElementById("closeBtn");
const form = document.getElementById("editSemesterForm");

document.addEventListener("DOMContentLoaded", async () => {
 
     fetch('http://127.0.0.1:8000/api/active/semester', {
      method: "GET"
    })
    .then((response) => {
         if(!response.ok) {
            throw new Error('response error')
         }
        
         return response.json();
    })
    .then((data) => {
        
          document.getElementById("semesterName").textContent = `Semester: ${data.message.name}`+' '+'semester';
    document.getElementById("semesterStart").textContent = `Start Date: ${data.message.start_date}`;
    document.getElementById("semesterEnd").textContent = `End Date: ${data.message.end_date}`;
    document.getElementById("semesterExams").textContent = `status  : ${data.message.status || "Not set"}`;
    })
    .catch(error => {
        throw new Error(error);
    });

   


 

  // التحكم بالمودال
  modal.style.display = "none";
  editBtn.onclick = () => modal.style.display = "flex";
  closeModal.onclick = () => modal.style.display = "none";
  closeBtn.onclick = () => modal.style.display = "none";
  window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; }

  // تعديل بيانات الفصل
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById("semester").value,
      start_date: document.getElementById("start_date").value,
      end_date: document.getElementById("end_date").value,
      status: document.getElementById("status").value,
    };

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/activate/semester`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update semester");

      const data = await response.json();
      console.log(data);
      modal.style.display = "none";

      // تحديث البطاقة مباشرة بالفصل الجديد
      document.getElementById("semesterName").textContent = `Semester: ${data.name}`;
      document.getElementById("semesterStart").textContent = `Start Date: ${data.start_date}`;
      document.getElementById("semesterEnd").textContent = `End Date: ${data.end_date}`;
      document.getElementById("semesterExams").textContent = `Exams: ${data.status || "Not set"}`;
      location.reload();

    } catch (error) {
      console.error(error);
     
    }
  });
}); // ✅ إغلاق DOMContentLoaded
