document.addEventListener('DOMContentLoaded',() => {
    const profile_image = document.getElementById('profile_image');
    console.log(profile_image);
    const admin_name = document.getElementById('admin_name');
    const logout = document.getElementById('logout');
    fetch('http://127.0.0.1:8000/api/get/user_profile/info',
        {
            method : "GET",
             headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${window.localStorage.getItem('auth_token')}` // تمرير الـ token
  }
        }
    )
    .then((response) => {
        if(!response.ok) {
             throw new Error("فشل الاتصال بالخادم");
        }
        return response.json();
    })
    .then((data)=> {
        profile_image.src = data.message.profile_image_url;
        admin_name.textContent = data.message.name;
       
    })
    .catch(error => {
            console.error(error);
        });
});
logout.addEventListener('click',() => {
    fetch('http://127.0.0.1:8000/api/logout',{
        method: "GET",
       headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${window.localStorage.getItem('auth_token')}`
       }
    })
    .then((res) => {
        if(!res.ok) {
            throw new Error("field to logout");
            
        }
        return res.json();
    })
    .then(()=> {
        localStorage.clear();
        window.location.href = "index.html";
    });
})