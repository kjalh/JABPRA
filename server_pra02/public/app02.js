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
    if(!userid || !password || !email || !name){
        alert("전부입력해라")
        return
    }

    try{
        const response = await fetch("/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({userid}, {password}, {email}, {name})
        })
    }
    catch(error){
        alert("회원가입 실패")
    }

})