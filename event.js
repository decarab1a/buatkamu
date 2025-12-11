const mau = document.getElementById("mw");
const gamau = document.getElementById("gmw");

let scaleMau = 1;    
let scaleGamau = 1;   

gamau.addEventListener("click", () => {
    scaleGamau *= 0.8;  
    scaleMau *= 1.1;    

    gamau.style.transform = `scale(${scaleGamau})`;
    mau.style.transform = `scale(${scaleMau})`;
});