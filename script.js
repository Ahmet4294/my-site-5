const sideBar=document.getElementById("sideBar");
const links=document.querySelectorAll("header nav ul li a");

function sideBAR(event) {
  const button=event.currentTarget;
  const nav=button.nextElementSibling;

  button.classList.toggle("active");
  nav.style.display=button.classList.contains("active")?"block":"none";

  for(const link of links) {
    link.addEventListener("click", () => {
      nav.style.display="none";
      button.classList.remove("active");
    });
  }
}

sideBar.addEventListener("click", sideBAR);
