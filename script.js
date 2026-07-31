const reasons = [
  "You always know how to make me smile.",
  "Your laughs are my absolute favorite sound.",
  "You make the simplest days feel unforgettable.",
  "You are insanely smart, supportive, and kind.",
  "Distance or close by, you're always on my mind.",
  "Because you're you—and nobody else comes close. ❤️"
];

let currentIndex = 0;

function showNextReason() {
  const reasonBox = document.getElementById("reason-box");
  
  reasonBox.style.opacity = 0;
  
  setTimeout(() => {
    reasonBox.innerText = reasons[currentIndex];
    reasonBox.style.opacity = 1;
    currentIndex = (currentIndex + 1) % reasons.length;
  }, 200);
}