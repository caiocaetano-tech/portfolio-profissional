/* ==========================================
   PORTFOLIO FINAL
   JAVASCRIPT
========================================== */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});


/* ===========================
   SCROLL REVEAL
=========================== */

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach((item)=>{

        const windowHeight = window.innerHeight;

        const elementTop = item.getBoundingClientRect().top;

        if(elementTop < windowHeight - 120){

            item.style.opacity="1";

            item.style.transform="translateY(0px)";

        }

    });

}

window.addEventListener("scroll",revealSections);

window.addEventListener("load",revealSections);


/* ===========================
   ESTILO INICIAL DOS REVEALS
=========================== */

reveals.forEach((item)=>{

    item.style.opacity="0";

    item.style.transform="translateY(60px)";

    item.style.transition="all .9s ease";

});


/* ===========================
   BOTÃO TOPO
=========================== */

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>700){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ===========================
   NAVBAR TRANSPARENTE
=========================== */

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.style.background="rgba(5,5,5,.88)";

    }

    else{

        navbar.style.background="rgba(5,5,5,.62)";

    }

});


/* ===========================
   HOVER CARDS
=========================== */

const cards=document.querySelectorAll(".project-card,.skill-card,.stat");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y/rect.height)-0.5)*-8;

const rotateY=((x/rect.width)-0.5)*8;

card.style.transform=`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});


console.log("Portfolio carregado com sucesso 🚀");