const notice = document.getElementById("notice");
const openNotice = () => { notice.hidden = false; };
const closeNotice = () => { notice.hidden = true; };

document.getElementById("signInButton").addEventListener("click", openNotice);
document.getElementById("accessButton").addEventListener("click", openNotice);
document.getElementById("closeNotice").addEventListener("click", closeNotice);
document.getElementById("understandButton").addEventListener("click", closeNotice);
document.getElementById("exploreButton").addEventListener("click", () => {
  document.getElementById("learning").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});

notice.addEventListener("click", (event) => {
  if (event.target === notice) closeNotice();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNotice();
});
