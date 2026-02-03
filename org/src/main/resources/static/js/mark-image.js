/**
 * 
 */
function upload() {
    const file = document.getElementById("image").files[0];
    const result = document.getElementById("result");

    const formData = new FormData();
    formData.append("image", file);

    fetch("/api/face/mark-attendance-from-image", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(msg => {
        result.innerText = msg;
        document.getElementById("home").style.display = "block";
    });
}
