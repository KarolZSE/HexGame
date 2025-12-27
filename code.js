const Container = document.getElementById('GameContainer');
const Context = Container.getContext('2d');

function Pythagoras(a, b) {
    return Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
}

function DrawHexagon() {
    Context.moveTo(100, 0);
    Context.lineTo(Pythagoras(50, 100) + 100, 0);
    Context.lineTo(Pythagoras(50, 100) + 150, 100);
    Context.lineTo(Pythagoras(50, 100) + 100, 200);
    Context.lineTo(100, 200);
    Context.lineTo(50, 100);
    Context.lineTo(100, 0);
    Context.stroke();
}

DrawHexagon();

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