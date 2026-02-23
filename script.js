const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.querySelector(".card");

document.addEventListener("mousemove", (e) => {

    const rect = yesBtn.getBoundingClientRect();

    const distance = Math.hypot(
        e.clientX - (rect.left + rect.width/2),
        e.clientY - (rect.top + rect.height/2)
    );

    if(distance < 120){
        moveButton();
    }
});

function moveButton(){
    const maxX = card.clientWidth - yesBtn.offsetWidth;
    const maxY = card.clientHeight - yesBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    yesBtn.style.left = randomX + "px";
    yesBtn.style.top = randomY + "px";
}

noBtn.addEventListener("click", ()=>{
    window.location.href="no.html";
});