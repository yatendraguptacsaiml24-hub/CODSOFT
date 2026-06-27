const displayEl = document.getElementById('display');
const buttonsEl = document.querySelector('.buttons');

window.onload = function () {
    document.getElementById("display").value = "0";
};

function appendValue(value) {
  const current = displayEl.value;
  // Prevent multiple consecutive operators (simple handling)
  if (isOperator(value)) {
    const trimmed = current.trim();
    if (!trimmed) return; // don't start with operator

    const last = trimmed[trimmed.length - 1];
    if (isOperator(last)) {
      displayEl.value = trimmed.slice(0, -1) + value;
      return;
    }
  }

  // Prevent more than one decimal in the current number segment
  if (value === '.') {
    const parts = current.split(/([+\-*/])/);
    // Find the segment after the last operator
    const lastOpIndex = Math.max(
      current.lastIndexOf('+'),
      current.lastIndexOf('-'),
      current.lastIndexOf('*'),
      current.lastIndexOf('/')
    );
    const segment = lastOpIndex === -1 ? current : current.slice(lastOpIndex + 1);
    if (segment.includes('.')) return;
    if (!segment) {
      // start decimal number like "0."
      displayEl.value = current + '0.';
      return;
    }
  }

  displayEl.value = current + value;
}

function clearDisplay() {
  displayEl.value = '';
}

function deleteLast() {
  displayEl.value = displayEl.value.slice(0, -1);
}

function calculate() {
  const expr = displayEl.value.trim();
  if (!expr) return;

  // Basic sanitization: allow digits, operators, decimal, whitespace
  if (!/^[0-9.+\-*/\s]+$/.test(expr)) {
    displayEl.value = 'Error';
    return;
  }

  try {
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expr});`)();

    if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
      displayEl.value = 'Error';
      return;
    }

    // Avoid long floating point tails
    const rounded = Math.round((result + Number.EPSILON) * 1e12) / 1e12;
    displayEl.value = String(rounded);
  } catch {
    displayEl.value = 'Error';
  }
}

function isOperator(ch) {
  return ch === '+' || ch === '-' || ch === '*' || ch === '/';
}

buttonsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  if (action === 'clear') return clearDisplay();
  if (action === 'delete') return deleteLast();
  if (action === 'equals') return calculate();

  if (value) return appendValue(value);
});

// Optional keyboard support (bonus)
document.addEventListener('keydown', (e) => {
  const key = e.key;

  if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
    appendValue(key);
    return;
  }

  if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculate();
    return;
  }

  if (key === 'Backspace') {
    e.preventDefault();
    deleteLast();
    return;
  }

  if (key === 'Escape' || key.toLowerCase() === 'c') {
    e.preventDefault();
    clearDisplay();
    return;
  }
});

