var canvas = document.querySelector("canvas");


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var c = canvas.getContext("2d");


// c.fillStyle = "rgb(145, 150, 145)";
// c.fillRect(800, 200, 100, -195);
// c.fillRect(600, 400, 300, 100);
// c.fillRect(400, 5, 300, 100);
// c.fillRect(400, 500, 100, -300);
// c.fillStyle = "rgb(231, 9, 9)";
// c.fillRect(600, 500, 100, -495);
// c.fillRect(400, 200, 500, 100);
// console.log(canvas);

//line 
// c.beginPath();
// c.moveTo(50, 300)
// c.lineTo(300, 100);
// c.lineTo(200, 400);
// c.lineTo(50, 300);
// c.strokeStyle = "red";
// c.stroke();


// c.beginPath();
// c.arc(1100, 300, 100, 0, Math.PI * 2, false);
// c.stroke();

// for ( var i =0; i < 10; i++) {
//     var x = Math.random() * window.innerWidth;
//     var y = Math.random() * window.innerHeight;
//     c.beginPath();
//     c.arc(x, y, 100, 0, Math.PI * 2, false);
//     c.strokeStyle = "rgba(2, 7, 255, 0.93)";
//     c.stroke();
// }
var mouse = {
    x: undefined,
    y: undefined
}

var maxRadius = 40;
// var minRadius = 2;

var colorArray = [
    "#f72585",
    "#7209b7",
    "#3a0ca3",
    "#4361ee",
    "#4cc9f0"
]


window.addEventListener('mousemove', function (event) {
    console.log(event);
    mouse.x = event.x;
    mouse.y = event.y;
    console.log(mouse);

})

window.addEventListener('resize', function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    init();
})

function Circle(x, y, dx, dy, radius) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.minRadius = radius;
    this.color = colorArray[Math.floor(Math.random() * colorArray.length)];
    this.draw = function () {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.fillStyle = this.color;
        c.fill();
    }
    this.update = function () {
        if (this.x + this.radius > innerWidth || this.x - this.radius < 0) {
            this.dx = -this.dx;
        }

        if (this.y + this.radius > innerHeight || this.y - this.radius < 0) {
            this.dy = -this.dy;
        }
        this.x += this.dx;
        this.y += this.dy;

        // interactivity
        if (mouse.x - this.x < 50 && mouse.x - this.x > -50
            && mouse.y - this.y < 50 && mouse.y - this.y > -50
        ) {
            if (this.radius < maxRadius) {
                this.radius += 2;
            }
        } else if (this.radius > this.minRadius) {
            this.radius -= 1;
        }

        this.draw();
    }
}





var circleArray = [];
function init() {
    
    circleArray = [];
    for (var i = 0; i < 900; i++) {
        var radius = Math.random() * 3 + 1;
        var x = Math.random() * (innerWidth - radius * 2) + radius;
        var y = Math.random() * (innerHeight - radius * 2) + radius;
        var dx = (Math.random() - 0.5) * 4;
        var dy = (Math.random() - 0.5) * 4;

        circleArray.push(new Circle(x, y, dx, dy, radius));
    }
    animate();
}


function animate() {
    requestAnimationFrame(animate);


    c.clearRect(0, 0, innerWidth, innerHeight);

    for (var i = 0; i < circleArray.length; i++) {
        circleArray[i].update();
    }
}

init();