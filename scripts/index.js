GROUND_Y = innerHeight - 200
GROUND_X = 0


function getBaseURL(){
	const {origin, path} = window.location;
	
	// running on server
	if (origin.startsWith("https")){
		return window.location.href;
	} else {
		return `./`;
	}
}
const baseURL = getBaseURL();

function getFullURL(path){
	console.log("Debug URL: ", baseURL + path);
	return baseURL + path;
}

class Box {
    constructor({
        position = { x: 0, y: 0 },
        color = "red",
        width = 100,
        height = 100,
        velocity = { x: 30, y: 0 },
		speed = 100,
        imageSrc,
        gravityEnabled = false,
    }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocity = velocity;
		this.speed = speed; // controls how many steps takes in one sec
        this.loaded = false;

        this.gravityEnabled = gravityEnabled;

        // this.imageSrc = imageSrc;
		this.imageSrc = getFullURL(imageSrc);
        this.img = new Image();
		// this.img_arr = ["./../assets/sprits/player/model1/f1.png", "./../assets/sprits/player/model1/f2.png"]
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
        if (getFullURL(imageSrc) == this.imageSrc) return;
        this.imageSrc = getFullURL(imageSrc);
        this.img.src = this.imageSrc;
        // this.loaded = false
    }

    draw() {
        if (this.gravityEnabled){
            let temp = this.position.y + 1;
            if (temp == (GROUND_Y - 100)){
                console.log("BOOM");
            } else {
                this.position.y = temp;
                console.log("DROP");
            }
        }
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
        // c.strokeStyle = this.color;
        // c.strokeRect(this.position.x, this.position.y, this.width, this.height);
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

// SCORING SYSTEM
/*
I am thinking to check enemy 
*/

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


function scrollAnime(canvaElem){
	canvaElem.position.x -= 2;
}
const ground = new Box({
	width: innerWidth,
	height: 200,
    position: {
        x: GROUND_X,
        y: GROUND_Y,
    },
    color: "orange",
    imageSrc: "assets/ground2.jpg",
});
const ground2 = new Box({
	width: innerWidth,
	height: 200,
    position: {
        x: innerWidth - 5,
        y: GROUND_Y,
    },
    color: "orange",
    imageSrc: "assets/ground2.jpg",
});
const ground3 = new Box({
	width: innerWidth,
	height: 200,
    position: {
        x: innerWidth * 2,
        y: GROUND_Y,
    },
    color: "orange",
    imageSrc: "assets/ground2.jpg",
});
scrollAnime(ground)
const box1 = new Box({
    position: {
        x: center.x - 350,
        y: 100,
        // y: GROUND_Y - 100,
    },
    color: "red",
    imageSrc: "assets/sprits/player/model2/f3c2.png",
    gravityEnabled: true,
});

const box2 = new Box({
	position: {
		x: center.x + 50,
		y: GROUND_Y - 100,
    },
    color: "blue",
    imageSrc: "assets/OIP.webp",
});


// draw boxes
box1.draw();
box2.draw();
ground.draw();
ground2.draw();
ground3.draw();


function collision({ box1, box2 }) {
    return (
        box1.position.x + box1.width >= box2.position.x && // box1 right collides with box2 left
        box2.position.x + box2.width >= box1.position.x && // box2 right collides with box1 left
        box1.position.y + box1.height >= box2.position.y && // box1 bottom collides with box2 top
        box2.position.y + box2.height >= box1.position.y // box1 top collides with box2 bottom
    );
}


holding = false;

function animate() {
    c.clearRect(0, 0, canvas.width, canvas.height);

	window.requestAnimationFrame(animate);

    box1.draw();
    box2.draw();
	scrollAnime(ground)
	scrollAnime(ground2)
	scrollAnime(ground3)
	ground.draw();
	ground2.draw();
	ground3.draw();
	if(ground.position.x <= -innerWidth){
		ground.position.x += innerWidth * 2
	} 
	if(ground2.position.x <= -innerWidth){
		ground2.position.x += innerWidth * 2
	} 
	if(ground3.position.x <= -innerWidth){
		ground3.position.x += innerWidth * 2
	} 

    if (holding) {
        box1.update();
    } else {
        box1.clearUpdate();
    }
	
    if (collision({ box1, box2 })) {
        box1.updateImg("assets/sprits/player/model2/f4c.png");
        box1.position.x = box2.position.x - box2.width;
    }
}

animate();

// Only activate when button is holded
let redbutton = document.getElementById("redButton");
redbutton.addEventListener("mouseup", () => {
    holding = false;
});
redbutton.addEventListener("mousedown", 
	() => {
        holding = true;
        console.log("WOW");
});


