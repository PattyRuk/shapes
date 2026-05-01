'use stict';

class Shape {
    #name;
    #color;
    
    constructor(name, color) {
        this.#name = name;
        this.#color = color;
    }

    get name() { return this.#name; }
    get color() { return this.#color; }
    
    getInfo() {
        return `Shape: ${this.#name}, Color: ${this.#color}`;
    }
};

const grid = document.getElementById('grid');
const actionBtn = document.getElementById('actionBtn');
let shapesArray = [];
const maxAmount = 20;

actionBtn.addEventListener('click', () => {
    if (actionBtn.innerText === 'Clear') {
        clearGrid();
    } else {
        createShape();
    }
});

function createShape() {
    if (shapesArray.length >= maxAmount) return;
    
    const shapeType = document.getElementById('shapeSelect').value;
    const color = document.getElementById('colorSelect').value;
    
    const newShape = new Shape(shapeType, color);
    shapesArray.push(newShape);
    
    const shapeDiv = document.createElement('div');
    shapeDiv.className = `shape ${shapeType}`;
    shapeDiv.style.backgroundColor = `var(--${color})`;
    shapeDiv.onclick = () => alert(newShape.getInfo());
    grid.appendChild(shapeDiv);
    if (shapesArray.length === maxAmount) {
        alert('Storage is full');
        actionBtn.innerText = 'Clear';
    }
};

function clearGrid() {
    grid.innerHTML = '';
    shapesArray = [];
    actionBtn.innerText = 'Create';
};