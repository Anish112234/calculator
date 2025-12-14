const display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        alert('Invalid expression');
    }
}

function clearDisplay() {
    display.value = '';
}