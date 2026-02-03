/**
 * 
 */
const result = document.getElementById("result");

function capture() {
    const userId = document.getElementById("userId").value;
    const numImages = document.getElementById("numImages").value;

    fetch(`/api/face/capture/${userId}/${numImages}`)
        .then(res => res.text())
        .then(msg => {
            result.innerText = msg;
            document.getElementById("step2").style.display = "block";
        });
}

function train() {
    fetch("/api/face/train")
        .then(res => res.text())
        .then(msg => {
            result.innerText = msg;
            document.getElementById("step3").style.display = "block";
        });
}

function mark() {
    fetch("/api/face/mark-attendance")
        .then(res => res.text())
        .then(msg => {
            result.innerText = msg;
            document.getElementById("home").style.display = "block";

            setTimeout(() => {
                location.href = "index.html";
            }, 10000);
        });
}

function goHome() {
    location.href = "index.html";
}
