const sections = document.querySelectorAll(".fade-in");

function revealSections(){

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            section.classList.add("show");

        }

    });

    document.querySelectorAll(".progress").forEach(bar => {

        if(!bar.classList.contains("animated")){

            const width = bar.getAttribute("data-width");

            if(width){

                bar.style.width = width;

                bar.classList.add("animated");

            }

        }

    });

}

window.addEventListener("scroll", revealSections);

window.addEventListener("load", revealSections);

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});