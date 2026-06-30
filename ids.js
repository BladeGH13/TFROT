document.getElementById("citizenForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const reason = document.getElementById("reason").value;

  const id = "TREE-" + Math.floor(Math.random() * 10000);

  const citizen = {
    name: name,
    reason: reason,
    id: id
  };

  let citizens = JSON.parse(localStorage.getItem("citizens") || "[]");
  citizens.push(citizen);
  localStorage.setItem("citizens", JSON.stringify(citizens));

  alert("Approved into the Republic of Tree! Your ID: " + id);
});