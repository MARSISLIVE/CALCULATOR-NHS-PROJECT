let display = document.getElementById('result');
let expressionDisplay = document.getElementById('expression');
let currentInput = '';
let isRadian = false;
let memoryValue = 0;

function updateDisplay() {
  display.value = currentInput || '0';
  expressionDisplay.textContent = '';
}

function append(value) {
  currentInput += value;
  updateDisplay();
}

function clearAll() {
  currentInput = '';
  updateDisplay();
}

function clearEntry() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (!currentInput) return;
  try {
    let expression = currentInput;
    // Replace functions with Math equivalents
    expression = expression.replace(/sin\(/g, isRadian ? 'Math.sin(' : 'Math.sin(Math.PI/180*');
    expression = expression.replace(/cos\(/g, isRadian ? 'Math.cos(' : 'Math.cos(Math.PI/180*');
    expression = expression.replace(/tan\(/g, isRadian ? 'Math.tan(' : 'Math.tan(Math.PI/180*');
    expression = expression.replace(/asin\(/g, 'Math.asin(');
    expression = expression.replace(/acos\(/g, 'Math.acos(');
    expression = expression.replace(/atan\(/g, 'Math.atan(');
    expression = expression.replace(/log\(/g, 'Math.log10(');
    expression = expression.replace(/ln\(/g, 'Math.log(');
    expression = expression.replace(/√\(/g, 'Math.sqrt(');
    expression = expression.replace(/Math\.PI/g, Math.PI);
    expression = expression.replace(/Math\.E/g, Math.E);
    expression = expression.replace(/\^/g, '**');
    expression = expression.replace(/x²/g, '**2');
    expression = expression.replace(/xʸ/g, '**');
    expression = expression.replace(/(\d+)!/g, 'factorial($1)');

    // Auto-close parentheses if needed
    let openParens = (expression.match(/\(/g) || []).length;
    let closeParens = (expression.match(/\)/g) || []).length;
    if (openParens > closeParens) {
      expression += ')'.repeat(openParens - closeParens);
    }

    const result = eval(expression);
    
    // Convert inverse trig results to degrees if in DEG mode
    let finalResult = result;
    if (!isRadian && /(a(sin|cos|tan))\(/.test(currentInput)) {
      finalResult = result * 180 / Math.PI;
    }
    
    expressionDisplay.textContent = currentInput + ' =';
    currentInput = finalResult.toString();
    updateDisplay();
  } catch (error) {
    display.value = 'Error';
    currentInput = '';
  }
}

function sciFunction(func) {
  switch(func) {
    case 'sin': append('sin('); break;
    case 'cos': append('cos('); break;
    case 'tan': append('tan('); break;
    case 'asin': append('asin('); break;
    case 'acos': append('acos('); break;
    case 'atan': append('atan('); break;
    case 'log': append('log('); break;
    case 'ln': append('ln('); break;
    case 'sqrt': append('√('); break;
    case 'square': append('x²'); break;
    case 'pow': append('^'); break;
    case 'fact': append('!'); break;
  }
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function memory(action) {
  let num = parseFloat(currentInput) || 0;
  switch(action) {
    case 'MC': memoryValue = 0; break;
    case 'MR': currentInput = memoryValue.toString(); updateDisplay(); break;
    case 'M+': memoryValue += num; break;
    case 'M-': memoryValue -= num; break;
  }
}

// DEG/RAD toggle
document.getElementById('deg-rad').addEventListener('click', () => {
  isRadian = !isRadian;
  document.getElementById('deg-rad').textContent = isRadian ? 'RAD' : 'DEG';
});

// Keyboard support
document.addEventListener('keydown', e => {
  if (/[0-9.]/.test(e.key)) append(e.key);
  if (['+', '-', '*', '/'].includes(e.key)) append(e.key);
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (e.key === 'Escape') clearAll();
  if (e.key === 'Backspace') clearEntry();
});

updateDisplay();