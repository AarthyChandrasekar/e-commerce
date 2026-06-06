function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    })
    .then(res => res.text())
    .then(data => {

        alert(data);

        if(data === "Login Successful"){
            window.location.href = "index.html";
        }

    });

}