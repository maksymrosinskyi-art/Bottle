
function hideAll() {
  ["home", "room", "join"].forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });
}

function createRoom() {
  const code = Math.floor(100000 + Math.random() * 900000);
  hideAll();
  document.getElementById("roomCode").textContent = code;
  document.getElementById("room").classList.remove("hidden");
}

function showJoin() {
  hideAll();
  document.getElementById("join").classList.remove("hidden");
}

function goHome() {
  hideAll();
  document.getElementById("home").classList.remove("hidden");
}

function copyCode() {
  const code = document.getElementById("roomCode").textContent;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(code)
      .then(() => alert("Код скопійовано ❤️"))
      .catch(() => alert("Код: " + code));
  } else {
    alert("Код: " + code);
  }
}

function joinRoom() {
  const code = document.getElementById("joinCode").value.trim();

  if (!/^\d{6}$/.test(code)) {
    alert("Введи шестизначний код!");
    return;
  }

  alert("Наступним етапом підключимо справжні кімнати!");
}
