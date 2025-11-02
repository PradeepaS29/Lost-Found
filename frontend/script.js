const form = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

// Backend URL
const API_URL = "http://localhost:5000/api/items";

// Handle form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("location", document.getElementById("location").value);
  formData.append("date", document.getElementById("date").value);
  formData.append("category", document.getElementById("category").value);
  formData.append("image", document.getElementById("image").files[0]);

  const res = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (res.ok) {
    alert("✅ Item submitted successfully!");
    form.reset();
    loadItems();
  } else {
    alert("❌ Failed to submit");
  }
});

// Load items from backend
async function loadItems() {
  const res = await fetch(API_URL);
  const items = await res.json();
  renderItems(items);
}

// Render items with search + filter
function renderItems(items) {
  const searchValue = searchInput.value.toLowerCase();
  const filterValue = filterCategory.value;

  const filtered = items.filter(item => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchValue) ||
      item.description.toLowerCase().includes(searchValue);
    const matchesCategory = filterValue === "" || item.category === filterValue;
    return matchesSearch && matchesCategory;
  });

  itemsList.innerHTML = "";
  if (filtered.length === 0) {
    itemsList.innerHTML = "<p>No items found ❌</p>";
    return;
  }

  filtered.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("item-card");
    div.innerHTML = `
      <h3>${item.title}</h3>
      <p><b>Description:</b> ${item.description}</p>
      <p><b>Location:</b> ${item.location}</p>
      <p><b>Date:</b> ${item.date}</p>
      <p><b>Category:</b> ${item.category}</p>
      ${item.image ? `<img src="http://localhost:5000${item.image}" alt="Item Image">` : ""}
    `;
    itemsList.appendChild(div);
  });
}

// Events for search + filter
searchInput.addEventListener("input", loadItems);
filterCategory.addEventListener("change", loadItems);

// Load items on page load
loadItems();
