/**
 * 
 */
const BASE_URL = "http://localhost:8089/api/face";
const token = localStorage.getItem("jwt");

if (!token) {
    window.location.href = "login.html";
}

function showMsg(text, success=true) {
    const msg = document.getElementById("msg");
    msg.innerText = text;
    msg.style.color = success ? "green" : "red";
}

/* Capture Training Images */
function captureImages() {
    const userId = document.getElementById("userId").value;
    const numImages = document.getElementById("numImages").value;

    if (!userId || !numImages) {
        showMsg("Please enter User ID and Number of Images", false);
        return;
    }

    fetch(`${BASE_URL}/capture/${userId}/${numImages}`, {
        headers: { Authorization: "Bearer " + token }
    })
    .then(res => res.text())
    .then(data => showMsg(data))
    .catch(err => showMsg("Capture failed", false));
}

/* Train Model */
function trainModel() {
    fetch(`${BASE_URL}/train`, {
        headers: { Authorization: "Bearer " + token }
    })
    .then(res => res.text())
    .then(data => showMsg(data))
    .catch(err => showMsg("Training failed", false));
}

/* Mark Attendance */
function markAttendance() {
    fetch(`${BASE_URL}/mark-attendance`, {
        headers: { Authorization: "Bearer " + token }
    })
    .then(res => res.text())
    .then(data => showMsg(data))
    .catch(err => showMsg("Attendance failed", false));
}