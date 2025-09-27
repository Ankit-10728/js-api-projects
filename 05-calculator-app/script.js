let btns = document.querySelectorAll(".btn");
const result = document.querySelector(".result");

function findAns(num1, op, num2) {
    if (num1 === "" || op === "" || num2 === "") return "";

    switch (op) {
        case "+":
            return parseFloat(num1) + parseFloat(num2);

        case "-":
            return parseFloat(num1) - parseFloat(num2);

        case "*":
            return parseFloat(num1) * parseFloat(num2);

        case "/":
            return parseFloat(num1) / parseFloat(num2);

        case "%":
            return (parseFloat(num1) / parseFloat(num2)) * 100;

        default:
            return 0;

    }
}

function evalute(str) {
    let n = str.length;
    let ans = "";
    while (str.length > 0) {
        let op = "";
        if (["+", "-", "*", "/", "%"].includes(str.charAt(0))) {
            op = str.charAt(0);
            str = str.substring(1);
        }
        if (str.length == 0) {
            if (ans !== "") result.innerText = ans;
            else result.innerText = "";
            return;
        }
        let firstNum = getFirstNum(str);
        let num1 = firstNum.num;
        str = str.substring(firstNum.index);
        let temp = "";
        if (ans === "") ans = num1;
        else ans = findAns(ans, op, num1);

        // let temp = findAns(ans, op, num1);


    }
    result.innerText = ans;
}

function getFirstNum(str) {
    let index = 0, n = str.length;
    let num = "";

    while (index < n && (!isNaN(str.charAt(index)) || str.charAt(index) == '.')) {
        num += str.charAt(index);
        index++;
    }
    let numInd = { num, index };
    return numInd;
}

let isAfterAns = false;

btns.forEach((btn) => {
    btn.addEventListener('click', () => {
        let cur = btn.innerText;
        if (cur === "DEL") {
            isAfterAns = false;
            let curdisplay = result.innerText;
            if (curdisplay.length === 0) {
                result.innerText = "";
            } else {
                result.innerText = curdisplay.substring(0, curdisplay.length - 1);
            }
        }
        else if (cur == "AC") result.innerText = "";
        else if (["+", "-", "*", ".", "/", "%"].includes(cur)) {
            isAfterAns = false;
            let l = result.innerText.length;
            if (l == 0) return;
            let last = l > 0 ? result.innerText.charAt(l - 1) : "";
            if (last && ["+", "-", "*", ".", "/", "%"].includes(last)) {
                result.innerText = result.innerText.slice(0, -1); // remove last operator
            }
            result.append(cur);
        }
        else if (!isNaN(cur)) {
            if (isAfterAns) {
                result.innerText = "";
                isAfterAns = false;
            }
            result.append(cur);
        } else if (cur == "=") {
            isAfterAns = true;
            evalute(result.innerText);
        }
    });
})