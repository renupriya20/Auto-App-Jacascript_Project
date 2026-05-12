const usernameInput = document.getElementById("username")
const emailInput = document.getElementById("email")
const passworlInput = document.getElementById("password")
const confirmPasswordInput = document.getElementById("confirm-password")
const signupFormElement = document.getElementById("signup-form")

console.log(username);
console.log(emailInput);
console.log(passworlInput);
console.log(confirmPasswordInput);

signupFormElement.addEventListener("submit",async (e) => {
    e.preventDefault();// stop refresh
    console.log("Form Submitted");
    
    let newuser = {
        username : usernameInput.value.trim(),
        email : emailInput.value.trim().toLowerCase(),
        password : passworlInput.value.trim(),
        confirmPassword : confirmPasswordInput.value.trim(),
    };
    console.log(newuser);
    
    if (newuser.password !== newuser.confirmPassword) {
        alert("Password mismatch");
        return;
    }

    //! sending data to backend using fetch( method)
    let resp = await fetch("http://localhost:9000/users" , {
        method : "POST", 
        headers : {
            "content-type" : "application/json",
        },
        body : JSON.stringify(newuser),
    });
    
    if (resp) {
        console.log("Done")
        window.location.href = "/Pages/Login.html"
    }
})

