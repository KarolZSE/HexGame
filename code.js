const Container = document.getElementById('GameContainer');
const Context = Container.getContext('2d');

function Pythagoras(a, b) {
    return Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
}

function DrawHexagon(width, height) {
    Context.moveTo(width, height * width);
    Context.lineTo(Pythagoras(width / 2, width) + width, height * width);
    Context.lineTo(Pythagoras(width / 2, width) + width * 1.5, (height * width) + width);
    Context.lineTo(Pythagoras(width / 2, width) + width, (height * width) + width * 2);
    Context.lineTo(width, (height * width) + width * 2);
    Context.lineTo(width / 2, (height * width) + width);
    Context.lineTo(width, height * width);
    Context.stroke();
}

function DrawGrid() {
    for (let y = 0; y < 4; y++) {
        DrawHexagon(100, y * 2);
    }
}

DrawGrid();
/*
Context.moveTo(100, 0);
Context.lineTo(200, 0);
Context.lineTo(250, 100);
Context.lineTo(200, 200);

Context.lineTo(88, 200);

Context.lineTo(38, 100);
Context.lineTo(88, 0);
Context.stroke();
*/