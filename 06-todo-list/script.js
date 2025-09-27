const inputText = document.querySelector('.note-input');
const output = document.querySelector('.output');
const clear = document.querySelector('#clear');
let bins = document.querySelectorAll('.bin');
let countInfo = document.querySelector('.count');

let taskCount = 0;


clear.addEventListener('click', () => {
    let outputexts = (document.querySelectorAll('.output-text'));
    outputexts.forEach((element, index) => {
        output.removeChild(element);
    });
    taskCount = 0;
    updateTaskCount();
});

let count = 0;

inputText.addEventListener('keydown', (e) => {

    if (e.key === 'Enter' && inputText.value.trim() !== '') {
        let innertxt = inputText.value;

        let out = document.createElement("div");
        let checkbox = document.createElement("input");

        let id = `out-${count++}`;

        checkbox.type = "checkbox";
        checkbox.id = id;

        checkbox.addEventListener('change', () => {
            let parent = checkbox.parentNode;
            if (checkbox.checked) {
                parent.classList.add('check');
                parent.children[2].style.color = 'rgb(4, 166, 4)';
                taskCount--;
            }
            else {
                parent.classList.remove('check');
                parent.children[2].style.color = 'black';
                taskCount++;
            }
            updateTaskCount();
        });

        // 2. Create a label for the checkbox
        let label = document.createElement("label");
        let dustbin = document.createElement("div");
        dustbin.classList.add('bin');
        dustbin.innerHTML = "&#x1F5D1;";
        // dustbin.classList.add('bin');

        dustbin.addEventListener('click', () => {
            let parent = dustbin.parentNode;
            let parentChild = parent.children[0];
            if (!parentChild.checked) {
                taskCount--;
            }
            updateTaskCount();
            parent.classList.remove('show');
            parent.classList.add('removing');

            setTimeout(() => {
                output.removeChild(parent);
            }, 350);
        });

        label.htmlFor = id;
        label.textContent = innertxt;

        out.classList.add('output-text');
        out.append(checkbox, dustbin, label);
        output.append(out);



        setTimeout(() => {
            out.classList.add('show');
        }, 100);

        ++taskCount;
        updateTaskCount();
        inputText.value = "";
    }

});

function updateTaskCount() {
    let tmp = taskCount === 0 ? 'no' : taskCount;
    countInfo.innerText = tmp;
}