const doubtSubmitUrl = 'http://localhost:5000/mentee/askDoubt'
const doubtsUrl = 'http://localhost:5000/mentee/getDoubts'
const menteeDetailsDiv = document.getElementById("mentee-details");
const doubtList = document.getElementById("history-list")
const doubtButton = document.getElementById("doubt-btn")
const doubtDialog = document.getElementById("doubt-dialog")
const form = document.getElementById("doubt-form");
const doubtSubmitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");

const user = JSON.parse(localStorage.getItem("menteeObject"));
if (!user?.token) {
    console.log("invalid token, kindly login")
    window.location.href = '../Landing_Page/index.html'
}

menteeDetailsDiv.innerHTML = `<p>Name: ${user.name}</p>
                <p>Branch: ${user.branch}</p>
                <p>Year: ${user.year}</p>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>`;

loadDoubts();

doubtButton.addEventListener('click', () => {
    doubtDialog.showModal();
})

cancelBtn.addEventListener('click', () => {
    doubtDialog.close();
})

doubtSubmitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let doubtForm = document.getElementById("doubt-form")
    const doubt = new FormData(doubtForm);
    const doubtJson = {};

    doubt.forEach((value, key) => {
        doubtJson[key] = value;
    });

    if (doubtJson.heading && doubtJson.body) {
        console.log(doubtJson)
        submitDoubt(doubtJson);
        doubtForm.reset();
        doubtDialog.close()
    }
    else {

        console.log("empty fields are not allowed.")

    }
})

doubtDialog.addEventListener('click', e => {
    if (e.target === doubtDialog) {
        doubtDialog.close();
    }
})

async function submitDoubt(doubtJson) {
    const user = JSON.parse(localStorage.getItem("menteeObject"))

    if (!user?.token) console.log("Invalid user")

    else {
        await fetch(doubtSubmitUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${user.token}`
            },
            body: JSON.stringify(doubtJson)
        })
            .then(response => {
                if (!response.ok)
                    throw new Error(response.status)
                return (response.json())
            })
            .then(data => {
                const newDoubtEntry = `to be defined`
                console.log(data)
            })
            .catch(error => {
                console.log(error)
            });
    }
}

function sendMsg() {
    const msg = (document.getElementById("msg-input"));
    alert(`Your messege "${msg.value}" has been sent.`);
    msg.value = '';
}

async function loadDoubts() {
    const response = await fetch(doubtsUrl);

    if (!response.ok) {
        document.getElementById("history").innerHTML = "No doubts submitted yet!";
    }

    const data = await response.json();
    if(data.data.length<1){
        document.getElementById("history").innerHTML = "<h3>No doubts submitted yet!</h3>";
        return;
    }
    doubtList.innerHTML = "";
    data.data.forEach(element => {
        let doubtElement = document.createElement("li");
        let time = element.createdAt.substring(11, 16);
        doubtElement.innerHTML = `
                        <div id="doubt-element">
                            <div id="doubt-body">
                                <h4 id="doubt-heading">${element.doubt}</h4>
                                <p id="doubt-text">${element.body}</p>
                            </div>
                            <div id="doubt-date">${new Date(element.createdAt).toLocaleDateString("hi-IN")}</br>${time}</div>
                        </div>
        `;
        doubtList.appendChild(doubtElement);
    });
}