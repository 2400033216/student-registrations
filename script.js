document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let roll = document.getElementById("roll").value.trim();

    let message = document.getElementById("message");

    if (name === "" || email === "" || roll === "") {
        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    let student = {
        name: name,
        email: email,
        roll: roll
    };

    localStorage.setItem("student", JSON.stringify(student));

    message.textContent = "Registration Successful!";
    message.style.color = "green";

    document.getElementById("studentForm").reset();
});
