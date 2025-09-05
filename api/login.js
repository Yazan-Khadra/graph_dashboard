document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById("loginform"); // form id must match HTML
    const loginBtn = document.getElementById("loginBtn");
    const btnText = loginBtn.querySelector(".btn-text");
    const spinner = loginBtn.querySelector(".spinner");
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Show spinner
        btnText.classList.add("hidden");
        spinner.classList.remove("hidden");

        const email = document.querySelector('input[type="email"]').value;
        const password = document.querySelector('input[type="password"]').value;

        const data = {
            email: email,
            password: password
        };

        fetch('http://127.0.0.1:8000/api/user/login', {   // removed double //
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) {
                if (response.status === 401) {
                    document.querySelector('label').style.display = "block";
                    btnText.classList.remove("hidden");
                    spinner.classList.add("hidden");
                }
                throw new Error("فشل الاتصال بالخادم");
            }
            return response.json(); // parse response
        })
        .then(res => {
            // check your API response structure

            // if login is successful redirect
            
            
            localStorage.setItem("auth_token", res.token);
            
            window.location.href = "home.html";
            
          
            btnText.classList.remove("hidden");
            spinner.classList.add("hidden");
        })
        .catch(error => {
            console.error(error);
        });
    });
});
