const menteeUrl = 'http://localhost:5000/mentee/login';
const mentorUrl = 'http://localhost:5000/mentor/login';
const closeDialogBtn = document.getElementsByClassName("dialog-close-btn");
const mentorLoginBtn = document.getElementById("login-btn");
const menteeLoginBtn = document.getElementById("mentee-login-btn");
const mentorLoginDialog = document.getElementById("mentor-login-dialog");
const menteeLoginDialog = document.getElementById("mentee-login-dialog");
const landingPageContent = document.getElementsByClassName("main")[0];

function openPage(button) {
    if (button.id === 'btn1') {
        landingPageContent.style.display = "none";
        mentorLoginDialog.show();
    }

    if (button.id === 'btn2') {
        landingPageContent.style.display = "none";
        menteeLoginDialog.show();
    }
}

closeDialogBtn[0].addEventListener('click', () => {
    landingPageContent.style.display = "flex";
    mentorLoginDialog.close();
});

closeDialogBtn[1].addEventListener('click', () => {
    landingPageContent.style.display = "flex";
    menteeLoginDialog.close();
});

// Action going to be done after Mentor login
mentorLoginBtn.addEventListener('click', () => {
    const userId = document.getElementById('form-userid').value;
    const pass = document.getElementById('form-password').value;

    if (!userId || !pass) {
        let errorFiled = document.createElement("p")
        errorFiled.setAttribute("class", 'error-bar')
        errorFiled.innerHTML = "Fields cann't be empty"
        mentorLoginDialog.appendChild(errorFiled)
        setTimeout(() => {
            mentorLoginDialog.removeChild(errorFiled)
        }, 2000)

    }
    else {
        let mentorLoginInfo = {
            email: userId,
            password: pass
        }

        fetch(mentorUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(mentorLoginInfo)
        })
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Login Failed!");
                }
                mentorLoginDialog.close();

                return response.json()
            })
            .then((result) => {
                localStorage.setItem("mentorObject", JSON.stringify(result));
                window.location.href = "../Mentor_Page/mentor.html";
            })
            .catch((error) => {
                let errorFiled = document.createElement("p")
                errorFiled.setAttribute("class", 'error-bar')
                errorFiled.innerHTML = "Invalid Login Details!"
                mentorLoginDialog.appendChild(errorFiled)
                setTimeout(() => {
                    mentorLoginDialog.removeChild(errorFiled)
                }, 4000)
            })
    }
});



//           <<<<<<<< Mentee login action >>>>>>>>
menteeLoginBtn.addEventListener('click', () => {
    const userId = document.getElementById('mentee-userid').value;
    const pass = document.getElementById('mentee-password').value;

    let menteeLoginInfo = {
        email: userId,
        password: pass
    }
    if (menteeLoginInfo.email && menteeLoginInfo.password) {
        fetch(menteeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(menteeLoginInfo)
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Login failed!");
                }
                menteeLoginDialog.close();
                return response.json()
            })
            .then((result) => {
                localStorage.setItem("menteeObject", JSON.stringify(result));
                window.location.href = "../Mentee_Page/mentee.html";
            })
            .catch(error => {
                inputErrorMarker(menteeLoginDialog)
            })
    }
    else {
        inputErrorMarker(menteeLoginDialog)
    }
});

function inputErrorMarker(element) {
    let errorField = document.createElement("p")
    errorField.setAttribute("class", 'error-bar')
    errorField.innerHTML = "Invalid Login Details!"
    element.appendChild(errorField)
    setTimeout(() => {
        element.removeChild(errorField)
    }, 4000)
}

