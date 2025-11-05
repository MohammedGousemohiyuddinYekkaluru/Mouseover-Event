const xPos = document.querySelector('#x');
const yPos = document.querySelector('#y');

window.addEventListener('mouseover', (e) => {
    console.log(e);
    xPos.textContent = e.clientX;
    yPos.textContent = e.clientY;
})