const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");

openBtn.addEventListener("click", () => {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        openBtn.innerText = "Close Letter 💌";
    } else {
        openBtn.innerText = "Open My Letter ❤️";
    }

});