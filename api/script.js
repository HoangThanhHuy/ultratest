/*đăng nhập*/
function login(){
    const namee = document.getElementById("username").value;
    const pass = document.getElementById("password").value; 
    const mess = document.getElementById("message").value;
/*đăng kí*/
function register(){
    const namee = document.getElementById("username").value;
    const pass = document.getElementById("password").value; 
    const mess = document.getElementById("message");

    mess.innerHTML = "Loading...";

    fetch("/api/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username: namee, password: pass })
    })
    .then(response => response.json())
    .then(data => {
    if(data.success){
        mess.innerHTML = "đăng kí thành công";
    } else {
        mess.innerHTML = "đăng kí thất bại";
    }
    })

}}