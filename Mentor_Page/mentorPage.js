const mentorUrl = 'http://localhost:5000/mentor/login';
const menteeListUrl = 'http://localhost:5000/mentor/getAllMentees';
const removeMenteeUrl = 'http://localhost:5000/mentor/';
const mentorDetalilsDiv = document.getElementById("mentor-details");
const moreInfoDialog = document.getElementById("mentee-dialog");
const moreInfoCloseBtn = document.getElementById("dialog-close-btn")
const menteeContainer = document.getElementById("mentee-list");
const addMenteeBtn = document.getElementById("add-new-btn");
const requestBtn = document.getElementById("request-btn");


function moreMenteeInfo(button) {
    const menteeCard = button.parentElement.parentElement;
    const menteeDetails = menteeCard.children;
    moreInfoDialog.firstElementChild.innerText = menteeDetails[1].textContent;
    moreInfoDialog.showModal();
}

menteeContainer.innerHTML = "Welcome to Mentee Management Platform";

const mentorObj = JSON.parse(localStorage.getItem("mentorObject"));
mentorDetalilsDiv.innerHTML = `
            <p>Name: ${mentorObj.name}</p>
            <p>Designation: Assistant Professor</p>
            <p>Department: IoT</p>
            <p>Experience: ${mentorObj.experience} Years</p>
            <p>ID: ${mentorObj.mentorId}</p>
`;

getAllMentees(menteeListUrl);

addMenteeBtn.addEventListener('click', () => {
    window.location.href = "mentee_form.html";

});

moreInfoCloseBtn.addEventListener('click', () =>{
    moreInfoDialog.close();
});

function getAllMentees(menteeListUrl) {
    const user = JSON.parse(localStorage.getItem("mentorObject"));
    if (!user?.token) {
        console.log("Login expired, please login again")
        window.location.href = "../Landing_Page/index.html"
    }
    else{
    fetch(menteeListUrl, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${user.token}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Mentor not logged in.`);
            }
            return response.json();
        })
        .then(data => {
            menteeContainer.innerText = "";
            const menteeArray = data.menteeList;

            for (let i = 0; i < menteeArray.length; i++) {
                let card = document.createElement("div");
                card.setAttribute('class', 'mentee-card');
                card.setAttribute('id', `${menteeArray[i]._id}`)
                card.setAttribute('onclick', 'removeMentee(this)');

                card.innerHTML = `<img src = "../media/mentee.png" alt = "mentee-pic" width = "80px" class= "round-profile" >
        <div id="mentee-details">
            <p>Name: ${menteeArray[i].name} </p>
            <p>Branch: ${menteeArray[i].branch} </p>
            <p>Year: ${menteeArray[i].year} </p>
            <p>${menteeArray[i].email} </p>
            <p>Phone: ${(menteeArray[i].phone)} </p>
            <p>Mentor: ${menteeArray[i].mentorName} </p> 
        </div>
        <div class="btn-section">
                <button id="more-info-btn" onclick="moreMenteeInfo(this)"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
                </button>
                <button id="request-btn">Requests</button>
                <button id="char-btn" onclick="openChat(this)">chat</button>
        </div>
    </div >`;
                menteeContainer.appendChild(card);
            }
        })
        .catch(error => {
            console.error(error);
        });
    }
}

function removeMentee(button) {
    button.addEventListener('click', async (event) => {
        if (event.target.matches('#request-btn')) {
            const menteeId = button.getAttribute('id');
            await fetch(`${removeMenteeUrl + menteeId}`, {
                method: "DELETE",
            })
                .then(response => {
                    return response.status;
                })
                .then(data => {
                    const deletedMentee = document.getElementById(menteeId)
                    menteeContainer.removeChild(deletedMentee)
                    console.log(`mentee with id ${menteeId} deleted`)
                })
                .catch(error => {
                    console.log('failed to delete. ', error);
                });
        }

    });
}
