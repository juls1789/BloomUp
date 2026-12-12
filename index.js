
let users = JSON.parse(localStorage.getItem("users")) || [];

function register() {

    let username = document.getElementById("rname").value.trim();
    let password = document.getElementById("rpass").value;

    if (username === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    let existingUser = users.find(user =>
        user.username === username
    );

    if (existingUser) {
        alert("Username already exists!");
        return;
    }

    let newUser = {
        username: username,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account Successfully Registered!");

    document.getElementById("rname").value = "";
    document.getElementById("rpass").value = "";
}

function login() {

    let username = document.getElementById("lname").value.trim();
    let password = document.getElementById("lpass").value;

    let flag = false;

    for (let index = 0; index < users.length; index++) {

        if (users[index].password == password &&
            users[index].username == username) {

            flag = true;
            break;
        }
    }

    if (flag) {

        alert("Login Successfully!");

        window.location.href = "index.html";

    } else {

        alert("Incorrect username or password...");

    }
}

function showPassword() {

    let password_txtbox = document.getElementById("rpass");
    let password_btn = document.getElementById("btnpass");

    if (password_txtbox.type == "password") {

        password_txtbox.type = "text";
        password_btn.innerHTML = "Hide Password";

    } else {

        password_txtbox.type = "password";
        password_btn.innerHTML = "Show Password";

    }
}
