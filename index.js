for (let i = 0; i < 15; i++) {
  let balloon = document.createElement("div");
  balloon.className = "balloon";

  balloon.style.left = Math.random() * window.innerWidth + "px";

  balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 70%)`;
  balloon.style.animationDuration = (6 + Math.random() * 5) + "s";
  balloon.style.animationDelay = (Math.random() * 5) + "s";

  let size = 30 + Math.random() * 40;
  balloon.style.width = size + "px";
  balloon.style.height = size * 1.4 + "px"; 

  document.body.appendChild(balloon);
}

for (let i = 0; i < 70; i++) {
  let confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.top = Math.random() * -window.innerHeight + "px";
  confetti.style.backgroundColor = `hsl(${Math.random()*360}, 90%, 70%)`;
  confetti.style.animationDuration = (2 + Math.random() * 3) + "s";
  document.body.appendChild(confetti);
}

setTimeout(() => {
  document.querySelector('.cake').classList.add("show");
}, 2500);