

// Background Slides
const slides = document.querySelectorAll(".slide");
const header = document.querySelector("header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

let currentSlide = 0;
let isScrolling = false;




function showSlide(index){

    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

// First Background
showSlide(currentSlide);




window.addEventListener("wheel",(e)=>{

    if(isScrolling) return;

    isScrolling = true;

    if(e.deltaY > 0){

        if(currentSlide < slides.length-1){

            currentSlide++;

        }

    }else{

        if(currentSlide > 0){

            currentSlide--;

        }

    }

    showSlide(currentSlide);

    setTimeout(()=>{

        isScrolling = false;

    },800);

});




let startY = 0;

window.addEventListener("touchstart",(e)=>{

    startY = e.touches[0].clientY;

});

window.addEventListener("touchend",(e)=>{

    if(isScrolling) return;

    let endY = e.changedTouches[0].clientY;

    isScrolling = true;

    if(startY - endY > 60){

        if(currentSlide < slides.length-1){

            currentSlide++;

        }

    }

    if(endY - startY > 60){

        if(currentSlide > 0){

            currentSlide--;

        }

    }

    showSlide(currentSlide);

    setTimeout(()=>{

        isScrolling=false;

    },800);

});




window.addEventListener("scroll",()=>{

    if(window.scrollY > 30){

        header.style.background="rgba(0,0,0,.45)";
        header.style.backdropFilter="blur(20px)";
        header.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";

    }else{

        header.style.background="rgba(255,255,255,.15)";
        header.style.boxShadow="none";

    }

});




window.addEventListener("scroll",()=>{

    let currentSection="";

    sections.forEach(section=>{

        const top = section.offsetTop - 200;

        if(window.scrollY >= top){

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + currentSection){

            link.classList.add("active");

        }

    });

});

console.log("CSFJ School Clinic Loaded.");