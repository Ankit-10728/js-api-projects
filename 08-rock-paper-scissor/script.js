// alert("JS file is connected!");
const userOutput = document.querySelector('.userOutput');
const cpuOutput = document.querySelector('.cpuOutput');
const result = document.querySelector('.result');

let options = document.querySelectorAll('.option-img');


options.forEach((image, index) => {
    image.addEventListener("click", () => {
        image.classList.add("active");


        options.forEach((image2, index2) => {
            index !== index2 && image2.classList.remove("active");
        });

        result.innerText = "Waiting..."

        userOutput.classList.add('loadinguser');
        cpuOutput.classList.add('loadingcpu');

        let time = setTimeout(() => {

            userOutput.classList.remove('loadinguser');
            cpuOutput.classList.remove('loadingcpu');

            const img = image.querySelector('img');  // select the img inside the div
            const imgsrc = img.src;

            const userImage = userOutput.querySelector('img');
            userImage.src = imgsrc;

            let randomSrc = ['images/rock.png', 'images/paper.png', 'images/scissors.png'];
            let randomIndex = Math.floor(Math.random() * 3);

            const cpusrc = randomSrc[randomIndex];

            const cpuimage = cpuOutput.querySelector('img');
            cpuimage.src = cpusrc;

            let cpuval = ['R', 'P', 'S'][randomIndex];
            let userval = ['R', 'P', 'S'][index];

            let allVal = {
                RR: "Draw !!",
                RP: "You Loose...",
                RS: "You Won!!!",
                PR: "You Won!!!",
                PP: "Draw !!",
                PS: "You Loose...",
                SR: "You Loose...",
                SP: "You Won!!!",
                SS: "Draw !!"
            };
            let key = userval + cpuval;
            let resultval = allVal[key];

            result.innerText = resultval;
        }, 1500);
    });
});


