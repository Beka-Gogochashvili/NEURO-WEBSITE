const ham_menu_desk = document.getElementById("ham_menu_desk");
const offScreenMenu = document.getElementById("off_screen_menu");
const ham_menu_mobile = document.getElementById("ham_menu_mobile");
const off_screen_menu_mobile = document.getElementById(
  "off_screen_menu_mobile"
);

ham_menu_desk.addEventListener("click", () => {
  ham_menu_desk.classList.toggle("active");
  offScreenMenu.classList.toggle("active");
  document.body.classList.toggle("no_scroll");
});

ham_menu_mobile.addEventListener("click", () => {
  ham_menu_mobile.classList.toggle("active");
  off_screen_menu_mobile.classList.toggle("active");
  document.body.classList.toggle("no_scroll");
});
