// 과제로 내가 만든거
const userid = document.getElementById("userid")
const password = document.getElementById("password")
const name = document.getElementById("name")
const email = document.getElementById("email")
const loginBtn = document.getElementById("loginBtn")
const signBtn = document.getElementById("signupBtn")


// async function try_login(){
//     try{
//         const login
//     }
//     catch(error){
//         alert("로그인 실패")
//     }
// }

signBtn.addEventListener("click", async() => {
    if(!userid.value || !password.value || !email.value || !name.value){
        alert("전부입력해라")
        return
    }

    try{
        const response = await fetch("/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userid: userid.value, 
                password: password.value, 
                email: email.value, 
                name: name.value
            })
        });

        const data = await response.json(); 

        if (response.ok) {
            
            alert(data.message); 
            window.location.href = "/login.html"
        } else {
            
            alert(data.message);
        }
    }
    catch(error){
        alert("회원가입 실패")
    }
})

async function signup(data){
    
}