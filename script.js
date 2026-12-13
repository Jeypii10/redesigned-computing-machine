// Small interactive features for John Paul's portfolio
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const helloButton=document.getElementById("helloButton");
const topButton=document.getElementById("topButton");
menuToggle.addEventListener("click",()=>{const isOpen=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",isOpen);menuToggle.textContent=isOpen?"✕":"☰";});
document.querySelectorAll(".nav-links a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
helloButton.addEventListener("click",()=>alert("Hi there! Thanks for visiting my personal portfolio. Have a great day! ♡"));
window.addEventListener("scroll",()=>{if(window.scrollY>350)topButton.classList.add("visible");else topButton.classList.remove("visible");});
topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
document.getElementById("year").textContent=new Date().getFullYear();