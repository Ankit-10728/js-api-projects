const sec = document.querySelector('.sec'),
    hr = document.querySelector('.hr'),
    button = document.querySelector('.switch input'),
    min = document.querySelector('.min');



let mode = 1;
const savedTheme = localStorage.getItem('theme');

// Convert and apply saved theme
if (savedTheme) {
    mode = Number(savedTheme);
    if (mode % 2 === 0) {
        document.body.classList.add('dark-mode');
        button.value = 'Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        button.value = 'Dark Mode';
    }
}


button.addEventListener('click', () => {

    button.value = ++mode % 2 === 0 ? 'Light Mode' : 'Dark Mode';
    if (mode % 2 == 0) {
        localStorage.setItem('theme', '2');
    } else {
        localStorage.setItem('theme', '1');
    }
    document.body.classList.toggle('dark-mode');
});


const temp = new Date();

const tempminute = temp.getMinutes();
const temphour = temp.getHours();
const tempseconds = temp.getSeconds();
const tempdegreesSec = tempseconds * 6;
const tempdegreesMin = tempminute * 6;
const tempdegreesHr = (temphour % 12) * 30 + tempminute * 0.5;

sec.style.transform = ` rotate(${tempdegreesSec}deg)`;
min.style.transform = `translateX(-50%) rotate(${tempdegreesMin}deg)`;
hr.style.transform = `translateX(-50%) rotate(${tempdegreesHr}deg)`;


setInterval(() => {
    const now = new Date();

    const minute = now.getMinutes();
    const hour = now.getHours();
    const seconds = now.getSeconds();
    const degreesSec = seconds * 6;
    const degreesMin = minute * 6;
    const degreesHr = (hour % 12) * 30 + minute * 0.5;

    sec.style.transform = ` rotate(${degreesSec}deg)`;
    min.style.transform = `translateX(-50%) rotate(${degreesMin}deg)`;
    hr.style.transform = `translateX(-50%) rotate(${degreesHr}deg)`;
}, 1000);
