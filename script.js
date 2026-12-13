const fields = [
  {
    id: 'full-name', label: 'ПІБ', example: 'Дубров Д.О.',
    pattern: /^\p{L}+(?:[-'’ʼ]\p{L}+)* \p{L}\. ?\p{L}\.$/u,
  },
  {
    id: 'group', label: 'Група', example: 'ІО-41',
    pattern: /^\p{L}{2}-\d{2}$/u,
  },
  {
    id: 'phone', label: 'Телефон', example: '(000)-123-45-67',
    pattern: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
  },
  {
    id: 'address', label: 'Адреса', example: 'м. 123456',
    pattern: /^м\. \d{6}$/iu,
  },
  {
    id: 'email', label: 'E-mail', example: 'student@demo.com',
    pattern: /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)*\.com$/i,
  },
].map((field) => ({
  ...field,
  input: document.getElementById(field.id),
  error: document.getElementById(`${field.id}-error`),
}));

const form = document.getElementById('student-form');
const formStatus = document.getElementById('form-status');
const resultTemplate = document.getElementById('result-template');
const resultDialog = document.getElementById('result-dialog');
const dialogContent = document.getElementById('dialog-content');
const stylesheetUrl = document.querySelector('link[rel="stylesheet"]').href;

function validateField(field) {
  const valid = field.pattern.test(field.input.value.trim());
  field.error.hidden = valid;
  field.input.setAttribute('aria-invalid', String(!valid));
  return valid;
}

function showResult() {
  const result = resultTemplate.content.cloneNode(true);
  const list = result.querySelector('.result-list');
  for (const field of fields) {
    const label = document.createElement('dt');
    const value = document.createElement('dd');
    label.textContent = field.label;
    value.textContent = field.input.value.trim();
    list.append(label, value);
  }

  const resultWindow = window.open('', 'lab5Result', 'popup,width=520,height=520');
  if (!resultWindow) {
    dialogContent.replaceChildren(result);
    resultDialog.showModal();
    formStatus.textContent = 'Браузер заблокував нове вікно. Дані показано у діалозі.';
    return;
  }

  const resultDocument = resultWindow.document;
  resultDocument.documentElement.lang = 'uk';
  const stylesheet = resultDocument.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = stylesheetUrl;
  const viewport = resultDocument.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  resultDocument.head.replaceChildren(viewport, stylesheet);
  resultDocument.title = 'Введені дані · Дубров Дмитро Олександрович, ІО-41, ЛР №5, варіант 10';
  resultDocument.body.className = 'popup';
  resultDocument.body.replaceChildren(result);
  resultWindow.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => !validateField(field));
  if (invalidFields.length) {
    formStatus.textContent = 'Виправте виділені поля та повторіть перевірку.';
    invalidFields[0].input.focus();
    return;
  }

  formStatus.textContent = 'Дані перевірено. Результат відкрито в окремому вікні.';
  showResult();
});

for (const field of fields) {
  field.input.addEventListener('input', () => {
    if (field.input.getAttribute('aria-invalid') === 'true') {
      validateField(field);
    }
    formStatus.textContent = '';
  });
}

document.getElementById('fill-example').addEventListener('click', () => {
  for (const field of fields) {
    field.input.value = field.example;
    field.input.removeAttribute('aria-invalid');
    field.error.hidden = true;
  }
  formStatus.textContent = '';
});

const gridSize = 6;
const variant = 10;
const grid = document.getElementById('color-grid');
const palette = document.getElementById('palette-color');
const colorCode = document.getElementById('color-code');
const tableStatus = document.getElementById('table-status');

for (let rowIndex = 0; rowIndex < gridSize; rowIndex += 1) {
  const row = grid.insertRow();
  for (let columnIndex = 0; columnIndex < gridSize; columnIndex += 1) {
    const number = rowIndex * gridSize + columnIndex + 1;
    const cell = row.insertCell();
    if (number === variant) {
      cell.id = 'variant-cell';
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(number);
      button.setAttribute('aria-label', `Клітинка №${number}`);
      cell.append(button);
    } else {
      cell.textContent = String(number);
    }
  }
}

const selectedCell = document.getElementById('variant-cell');
const selectedButton = selectedCell.querySelector('button');

function paintCell(cell, color) {
  cell.style.backgroundColor = color;
  const channels = color.slice(1).match(/../g).map((pair) => parseInt(pair, 16) / 255);
  const [red, green, blue] = channels.map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ));
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  cell.style.color = luminance > 0.179 ? '#000' : '#fff';
}

selectedCell.addEventListener('mouseenter', () => {
  const randomHex = Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
  paintCell(selectedCell, `#${randomHex}`);
  tableStatus.textContent = 'Наведення. Для №10 вибрано випадковий колір.';
});

selectedButton.addEventListener('click', () => {
  paintCell(selectedCell, palette.value);
  tableStatus.textContent = 'Клік. №10 зафарбовано кольором палітри.';
});

selectedButton.addEventListener('dblclick', () => {
  const rowCells = selectedCell.parentElement.cells;
  const painted = [];
  for (let index = selectedCell.cellIndex; index < rowCells.length; index += 2) {
    paintCell(rowCells[index], palette.value);
    painted.push(rowCells[index].textContent);
  }
  tableStatus.textContent = `Подвійний клік. Зафарбовано клітинки №${painted.join(' та №')}.`;
});

palette.addEventListener('input', () => {
  colorCode.value = palette.value.toUpperCase();
});

document.getElementById('reset-colors').addEventListener('click', () => {
  for (const cell of grid.querySelectorAll('td')) {
    cell.style.removeProperty('background-color');
    cell.style.removeProperty('color');
  }
  tableStatus.textContent = 'Кольори клітинок скинуто.';
});
