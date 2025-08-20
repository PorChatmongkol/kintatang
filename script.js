// script.js

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // ลบ active ออกจากปุ่มทั้งหมด
      filterButtons.forEach(btn => btn.classList.remove("active"));
      // ใส่ active ปุ่มที่ถูกกด
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      menuItems.forEach(item => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || itemCategory === filterValue) {
          item.style.display = "block"; // แสดง
        } else {
          item.style.display = "none";  // ซ่อน
        }
      });
    });
  });
});
