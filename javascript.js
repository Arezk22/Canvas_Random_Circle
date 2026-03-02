
let canvas = document.getElementById("canvas");
let context = canvas.getContext("2d");

let previousColor = document.getElementById("colorPicker").value;

function generateRandomCircles() {
  let numberOfCircles = Math.floor(Math.random() * 10) + 1;
  let color = document.getElementById("colorPicker").value;

  if (color !== previousColor) {
    context.clearRect(0, 0, canvas.width, canvas.height);
  }

  for (let i = 0; i < numberOfCircles; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;

    context.beginPath();
    context.arc(x, y, 30, 0, Math.PI * 2);
    context.strokeStyle = color;
    context.lineWidth = 3;
    context.stroke();
  }

  previousColor = color;
}

