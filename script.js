let input = document.getElementById('input');
let buttons = document.querySelectorAll('button');

let string = "";
let isResult = false;

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerText;

        if (value === '=') {
            try {
                if (string === "") return;
                string = eval(string).toString();
                input.value = string;
                isResult = true;
            } catch {
                input.value = "Error";
                string = "";
            }
        } 
        else if (value === 'AC') {
            string = "";
            input.value = "";
            isResult = false;
        } 
        else if (value === 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
        } 
        else {
            
            if (isResult && string === "0") {
                string = value;
                isResult = false;
            } 
            else if (isResult) {
                string += value;
                isResult = false;
            } 
            else {
                string += value;
            }

            input.value = string;
        }
    });
});