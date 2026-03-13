let wheel = document.querySelector(".wheel");
let spnBtn = document.querySelector(".spnBtn");
let value = Math.ceil(Math.random() * 3600);

spnBtn.onclick = function(){
    wheel.style.transform = "rotate(" + value + "deg)";
    value += Math.ceil(Math.random() * 3600);
};