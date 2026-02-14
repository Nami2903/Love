// function moveRandomEl(elm) {
    // elm.style.position = "absolute";
    // elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    // elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
  // }
  
  // const moveRandom = document.querySelector("#move-random");
  
  // moveRandom.addEventListener("mouseenter", function (e) {
    // moveRandomEl(e.target);
  // });
  
function moveRandomEl(elm) {
    // Switch to fixed so it escapes the container's layout
    elm.style.position = "fixed"; 
    elm.style.zIndex = "1000"; // Ensure it's above the pink card

    const maxX = window.innerWidth - elm.offsetWidth - 20;
    const maxY = window.innerHeight - elm.offsetHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    elm.style.left = Math.max(0, randomX) + "px";
    elm.style.top = Math.max(0, randomY) + "px";
}

const moveRandom = document.querySelector("#move-random");

if (moveRandom) {
    moveRandom.addEventListener("mouseover", function (e) {
        moveRandomEl(e.target);
    });

    moveRandom.addEventListener("click", function (e) {
        e.preventDefault();
        moveRandomEl(e.target);
    });
}