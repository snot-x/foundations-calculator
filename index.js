const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function (array) {
	return array.reduce((a, b) => a + b, 0);
};

const multiply = function(a, b) {
	return a * b;
};

const divide = function(a, b) {
	return a / b;
};

const power = function(a, b) {
	return Math.pow(a, b);	
};

const factorial = function(n) {
	let result = 1;
	for (let i = n; i > 0; i--) {
		result *= i;
	}
	return result;
};

const form = document.getElementById('calculator-form');
const resultShow = document.getElementById('result');

form.addEventListener('submit', function (event){
	event.preventDefault(); //stops page from refreshing
	
	const num1 = parseFloat(document.getElementById('num1').value)
	const num2 = parseFloat(document.getElementById('num2').value)
	const operator = document.getElementById('operator').value

	let result;

	if (operator === 'add') {
		result = add(num1, num2);
	} else if (operator === 'subtract') {
		result = subtract(num1, num2);
	} else if (operator === 'multiply') {
		result = multiply(num1, num2);
	} else if (operator === 'divide') {
		result = divide(num1, num2);
	} else {
		result = 'Invalid operator';
	}
	resultShow.textContent = `Result: ${result}`;
});

