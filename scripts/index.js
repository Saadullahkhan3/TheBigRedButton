class Box {
    constructor({
        position = { x: 0, y: 0 },
        color = "red",
        width = 100,
        height = 100,
        velocity = { x: 30, y: 0 },
		speed = 250,
        imageSrc,
    }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocity = velocity;
		this.speed = speed; // controls how many steps takes in one sec
        this.loaded = false;

        this.imageSrc = imageSrc;
        this.img = new Image();
        this.img.src = this.imageSrc;
        this.img.onload = () => {
            this.loaded = true;
        };
        this.img.onerror = (e) => {
            console.log(e);
            console.error("Failed to load image.");
        };

		this.updateFrame;
		this.updateFrameStatus = false;
    }
    updateImg(imageSrc) {
        if (imageSrc == this.imageSrc) return;
        this.imageSrc = imageSrc;
        this.img.src = this.imageSrc;
        // this.loaded = false
    }

    draw() {
        if (this.loaded) {
            c.drawImage(
                this.img,
                this.position.x,
                this.position.y,
                this.width,
                this.height,
            );
        } else {
        }
        c.strokeStyle = this.color;
        c.strokeRect(this.position.x, this.position.y, this.width, this.height);
    }

    update() {
		if (!this.updateFrameStatus) {
			this.updateFrameStatus = true
			this.updateFrame = setTimeout(()=>{
				this.position.x += this.velocity.x;
				this.position.y += this.velocity.y;
				this.updateFrameStatus = false
			}, this.speed)
		}
    }
	clearUpdate(){
		this.updateFrameStatus = false;
		clearTimeout(this.updateFrame);
	}
}

const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");

// make canvas full width and height of the screen
canvas.width = innerWidth;
canvas.height = innerHeight * .99;
c.imageSmoothingEnabled = false;

// get canvas center
const center = {
    x: canvas.width / 2,
    y: canvas.height / 2,
};

GROUND_Y = innerHeight - 200
GROUND_X = 0
const ground = new Box({
	width: innerWidth,
	height: 200,
    position: {
        x: GROUND_X,
        y: GROUND_Y,
    },
    color: "orange",
    imageSrc: "./../assets/ground.jpg",
});
const box1 = new Box({
    position: {
        x: center.x - 350,
        y: GROUND_Y - 100,
    },
    color: "red",
    imageSrc: "./../assets/sprits/player/model1/f1.png",
});

const box2 = new Box({
	position: {
		x: center.x + 50,
		y: GROUND_Y - 100,
    },
    color: "blue",
    imageSrc: "./../assets/sprits/player/model1/f5.png",
});



// c.fillStyle = "rgb(39,39,42)";
// c.fillRect(0, 0, canvas.width, canvas.height);

// draw boxes
box1.draw();
box2.draw();
ground.draw();


function collision({ box1, box2 }) {
    return (
        box1.position.x + box1.width >= box2.position.x && // box1 right collides with box2 left
        box2.position.x + box2.width >= box1.position.x && // box2 right collides with box1 left
        box1.position.y + box1.height >= box2.position.y && // box1 bottom collides with box2 top
        box2.position.y + box2.height >= box1.position.y // box1 top collides with box2 bottom
    );
}


holding = false;
y2 = box2.position.y;
function animate() {
    c.clearRect(0, 0, canvas.width, canvas.height);
    window.requestAnimationFrame(animate);

    // c.fillStyle = "rgb(54, 54, 61)";
    // c.fillRect(0, 0, canvas.width, canvas.height);

    box1.draw();
    box2.draw();
	ground.draw();

    if (holding) {
        // box1.position.x++;
        box1.update();
    } else {
		// box1.velocity.x = 0;
        // box1.updateFrameStatus = true;
        box1.clearUpdate();
    }
	
    if (collision({ box1, box2 })) {
		// box1.color = "green";
        // box2.color = "green";
        box2.updateImg("./../assets/sprits/player/model1/dead.png");
        box1.position.x = box2.position.x - box2.width;
		// box1.clearUpdate();
    }
}

// function frames(){
//   setInterval(animate(), 10000000)
// }
// frames()

animate();
// Only activate when button is holded
let redbutton = document.getElementById("redButton");
redbutton.addEventListener("mouseup", () => {
    // clearInterval(holder);
    holding = false;
    // animate();
});
redbutton.addEventListener("mousedown", 
	() => {
    // holder = setInterval(() => {
        holding = true;
        console.log("WOW");

    // }, 100);
});


