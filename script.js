const colors = [
    { title: "Красный", hex: "#E32636" },
    { title: "Желтый", hex: "#FDE910" },
    { title: "Зеленый", hex: "#138808" },
    { title: "Синий", hex: "#1560BD" }
];

const displayArea = document.getElementById('display-area');
const colorPanel = document.getElementById('color-panel');


function createShape(type) {

    displayArea.innerHTML = ''; 
    
    const shape = document.createElement('div');
    shape.id = 'current-shape';
    shape.classList.add('shape', type);
    
    displayArea.appendChild(shape);
}

document.getElementById('circle').onclick = () => createShape('circle');
document.getElementById('square').onclick = () => createShape('square');


colors.forEach(color => {
    const btn = document.createElement('button');
    btn.textContent = color.title;
    
    btn.onclick = () => {
        const activeShape = document.getElementById('current-shape');
        
        if (activeShape) {
            activeShape.style.backgroundColor = color.hex;
        } else {
            alert("Сначала выберите фигуру!");
        }
    };
    
    colorPanel.appendChild(btn);
});


document.getElementById('clear-btn').onclick = () => {
    displayArea.innerHTML = '';
};