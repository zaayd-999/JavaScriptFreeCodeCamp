const soundNames = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open HH",
  Z: "Kick n' Hat",
  X: "Kick",
  C: "Closed HH",
};

function playSound(key) {
  const audio = document.getElementById(key);
  audio.currentTime = 0;
  audio.play();
  document.getElementById("display").innerText = soundNames[key];
}

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  if (soundNames[key]) {
    playSound(key);
  }
});
