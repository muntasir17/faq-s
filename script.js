let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});


let details = document.querySelectorAll("details");
details.forEach((detais)=>{
detais.addEventListener("click",()=>{
details.forEach((isOpen)=>{
if(isOpen !== detais){
isOpen.removeAttribute("open");
}
})
});
})


