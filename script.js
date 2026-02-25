let cursor = document.querySelector('.cursor');
let smile = document.querySelector('.smile');
let img = document.querySelector('.smile img');

document.body.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.x + 'px';
    cursor.style.top = e.y + 'px';
});

document.body.addEventListener('mousemove', (e) => {
    let rect = smile.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    let centerX = rect.width / 2;
    let centerY = rect.height / 2;
    let rotateX = (y - centerY) / 15;
    let rotateY = (centerX - x) / 15;
    img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
