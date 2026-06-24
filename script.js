function createProfile() {
  const name = document.getElementById("name").value;
  const job = document.getElementById("job").value;

  if (!name || !job) {
    alert("Please fill name and profession");
    return;
  }

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${name}</h3>
    <p>${job}</p>
    <p>CV: uploaded 📄</p>
    <p>Video: uploaded 🎥</p>
  `;

  document.getElementById("profiles").appendChild(card);

  document.getElementById("name").value = "";
  document.getElementById("job").value = "";
}