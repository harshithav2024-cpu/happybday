function showPage(id){

    document
    .querySelectorAll(".page")
    .forEach(page=>{

        page.classList.remove("active");

    });

    document
    .getElementById(id)
    .classList.add("active");

}

let count = 3;

let cakeStage = 0;

const timer = setInterval(()=>{

    document
    .getElementById("countdown")
    .textContent = count;

    count--;

    if(count < 0){

        clearInterval(timer);

        document
        .getElementById("countdown")
        .innerHTML =
        "✨ Make a wish...<br>Click the cake 🎂";

    }

},1000);

document
.getElementById("cake")
.onclick = function(){

    const cake =
    document.getElementById("cake");

    cakeStage++;

    if(cakeStage === 1){

        cake.classList.add("hiddenCake");

        setTimeout(()=>{

            cake.src =
            "Images/cakew/cake withoutcandle.jpg";

            cake.classList.remove("hiddenCake");

        },400);

    }

    else if(cakeStage === 2){

        cake.classList.add("hiddenCake");

        setTimeout(()=>{

            cake.src =
            "Images/piece.jpg";

            cake.classList.remove("hiddenCake");

        },400);

    }

    else{

        showPage("page2");

    }

};

function openCurtains(){

    document
    .getElementById("leftCurtain")
    .classList.add("open");

    document
    .getElementById("rightCurtain")
    .classList.add("open");

    for(let i=0;i<80;i++){

        const confetti =
        document.createElement("div");

        confetti.className =
        "confetti";

        const emojis =
        ["🎊","🎉","✨","⭐"];

        confetti.textContent =
        emojis[
            Math.floor(
                Math.random()*emojis.length
            )
        ];

        confetti.style.left =
        Math.random()*100 + "vw";

        confetti.style.animationDuration =
        (3 + Math.random()*2) + "s";

        document
        .getElementById("confettiOverlay")
        .appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

    setTimeout(()=>{

        showPage("page3");

    },3000);

}


function dressTeddy(image){

    document
    .getElementById("teddy")
    .src = image;

    document
    .getElementById("finalTeddy")
    .src = image;

}

function showFinal(){

    showPage("page5");

}