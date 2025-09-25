const input = document.getElementById("GET-numbers");

const result = document.getElementById("result")

const btn_calculate = document.getElementById("btn_calculate")

function plus(){
    let numbers = input.value.split(" ").map(Number);
    let sum = 0;

    console.log(numbers);

    for (let i = 0; i < numbers.length; i++) {
        let number = numbers[i];

        sum += number;
        result.innerText = sum;
    }
}

btn_calculate.addEventListener("click", plus);

