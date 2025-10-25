    const container = document.getElementById('container')
    const reqisterBtn = document.getElementById('reqister');
    const loginBtn = document.getElementById('login');

    reqisterBtn.addEventListener('click', () =>{
        container.classList.add("active");
    }); 
    loginBtn.addEventListener('click', () =>{
        container.classList.remove("active");
    }); 