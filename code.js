const Container = document.getElementById('GameContainer');
const Context = Container.getContext('2d');

function Pythagoras(a, b) {
    return Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
}

function DrawHexagon(width, x, y) {
    let height = Math.sqrt(3) * width;

    let xOffset = x * (1.5 * width);
    let yOffset = y * height + (x % 2) * (height / 2);

    Context.moveTo(xOffset, yOffset);
    Context.lineTo(xOffset + width, yOffset);
    Context.lineTo(xOffset + width * 1.5, yOffset + height / 2);
    Context.lineTo(xOffset + width, yOffset + height);
    Context.lineTo(xOffset, yOffset + height);
    Context.lineTo(xOffset - width * 0.5, yOffset + height / 2);
    Context.lineTo(xOffset, yOffset);
    /*
    Context.lineTo(Pythagoras(width / 2 , width) + x * width + width, (height * width) + width * 2);
    Context.lineTo(width + x * width - 40, (height * width) + width * 2);
    Context.lineTo(width / 2 + x * width - 40, (height * width) + width);
    Context.lineTo(width + x * width - 40, height * width);
    */
    Context.stroke();
}

function DrawGrid() {
    for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
            DrawHexagon(100, x, y);
        }
    }

    /*
    for (let x = 0; x < 4; x++) {
        for (let y = 0; y < 4; y++) {
            DrawHexagon(100, x * 2, y);
        }
    }
    */
}

DrawGrid();
/*
    Context.moveTo(width, height * width);
    Context.lineTo(Pythagoras(width / 2, width) + width, height * width);
    Context.lineTo(Pythagoras(width / 2, width) + width * 1.5, (height * width) + width);
    Context.lineTo(Pythagoras(width / 2, width) + width, (height * width) + width * 2);
    Context.lineTo(width, (height * width) + width * 2);
    Context.lineTo(width / 2, (height * width) + width);
    Context.lineTo(width, height * width);
    Context.stroke();
*/