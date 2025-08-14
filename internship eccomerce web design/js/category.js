const params = new URLSearchParams(window.location.search);
const category = params.get("cat") || "Category";
document.getElementById("category-title").textContent = category;
document.getElementById("breadcrumb-category").textContent = category;
