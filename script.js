// Counters
document.querySelectorAll("[data-number]").forEach(el => {
  let count = 0;
  const end = +el.dataset.number;
  const step = Math.ceil(end / 40);

  const timer = setInterval(() => {
    count += step;
    if (count >= end) {
      count = end;
      clearInterval(timer);
    }
    el.innerText = count;
  }, 30);
});

// Reminders
const reminders = [
  "Appointment today at 3 PM",
  "New patient registered in the system",
  "Medical report pending approval by doctor",
  "Lab results uploaded for review"
];

const list = document.getElementById("reminders");
reminders.forEach(r => {
  const li = document.createElement("li");
  li.textContent = r;
  list.appendChild(li);
});