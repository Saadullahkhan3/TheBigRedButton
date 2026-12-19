GROUND_Y = innerHeight - 200
GROUND_X = 0
GAP = 100
SCORE = 0
PLAYER_HEIGHT = 100
PLAYER_SPACE = 2 * PLAYER_HEIGHT
MAX_OBSTICAL = 1
REMAINING_OBS = MAX_OBSTICAL
COLLISION = false

PLAYER_STEP_X = 30
PLAYER_STEP_Y = 30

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
        velocity = { x: 30, y: 30 },
		speed = 100,
        imageSrc,
        gravityEnabled = false,
        repeat = false, // false = stretch, true / "repeat" / "repeat-y" / "repeat-x" = tile
        isPlayer = false,
    }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocity = velocity;
		this.speed = speed; // controls how many steps takes in one sec
        this.loaded = false;
        
        this.gravityEnabled = gravityEnabled;
        
        this.repeat = repeat;

        this.isPlayer = isPlayer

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
            let limitY = this.position.y + 1;
            if (limitY <= (GROUND_Y - 100)){
                this.position.y = limitY;
            }
        }
        // Window bound
        if (this.isPlayer){
            // console.log("B -> ", innerHeight - this.width, GROUND_Y - this.height)
            this.position.x = Math.max(0, Math.min(this.position.x, innerWidth - this.width));
            this.position.y = Math.max(0, Math.min(this.position.y, innerHeight - this.height));
            // this.position.y = Math.max(0, Math.min(this.position.y, GROUND_Y - this.height));
        }
        if (this.loaded) {
            if (this.repeat){
                const tileW = this.width; // or a fixed tile size like 100
                const tileH = this.width; // square tiles matching width, or another value
                c.save();
                c.beginPath();
                c.rect(this.position.x, this.position.y, this.width, this.height);
                c.clip();

                for (let x = this.position.x; x < this.position.x + this.width; x += tileW) {
                    for (let y = this.position.y; y < this.position.y + this.height; y += tileH) {
                        c.drawImage(this.img, x, y, tileW, tileH);
                    }
                }
                c.restore();
            } else {
                c.drawImage(
                    this.img,
                    this.position.x,
                    this.position.y,
                    this.width,
                    this.height,
                );
            }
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
                
                let limitY = this.position.y + this.velocity.y;
                if (limitY >= (GROUND_Y - this.height) ){
                    limitY = GROUND_Y - this.height;
                } 
                this.position.y = limitY;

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
        x: innerWidth ,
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
// scrollAnime(ground)
const player = new Box({
    position: {
        x: center.x - 350,
        y: 100,
        // y: GROUND_Y - 100,
    },
    color: "red",
    imageSrc: "assets/sprits/player/model2/f3c2.png",
    gravityEnabled: true,
    // gravityEnabled: false,
    isPlayer: true,
});

const box2 = new Box({
	position: {
		x: center.x + 50,
		y: GROUND_Y - 100,
    },
    color: "blue",
    imageSrc: "assets/orange.jpg",
    velocity: {x: -1, y: 0},
    speed: 0,
});
const wall = new Box({
    height: 500,
	position: {
		x: 1500,
		// y: GROUND_Y,  same as below
		y: GROUND_Y - 500,
    },
    // color: "blue",
    imageSrc: "assets/orange.jpg",
    velocity: {x: -1, y: 0},
    speed: 0,
    repeat: "repeat-y",
});
// console.log(wall.height);
X_GAP = 5 * GAP
let offset = GAP;
let previous_box_x = 0
function returnRandomWall(){
    // GROUD Y is max heigt, should be under it
    // Also 2x the player hight space

    r = Math.floor((Math.random() * 10));
    r_abs = Math.abs(r);
    height = GROUND_Y - (80 * r);
    X_R = (offset + (10 * r_abs))
    X = center.x + X_R + previous_box_x 
    X = X_GAP + previous_box_x 
    // X = center.x + X_R + previous_box_x  + offset + 100
    // previous_box_x += 100 * r
    previous_box_x += X_GAP
    Y = GROUND_Y - height
    // console.log("R _> ", r);
    // console.log("H _> ", height);
    // console.log("x_R _> ", X_R);
    // console.log("X _> ", X);
    // console.log("Y _> ", Y);
    // console.log("offSET _> ", offset);
    // console.log("previous_box_x _> ", previous_box_x);
    const wall = new Box({
        // height: height,
        height: height - PLAYER_SPACE,
        position: {
            // x: 1500,
            // x: center.x + (offset * r),
            x: X,
            // x: center.x + offset,
            // y: Y,
            y: height - PLAYER_SPACE,
        },
        // color: "blue",
        imageSrc: "assets/orange.jpg",
        velocity: {x: -1, y: 0},
        speed: 0,
        repeat: "repeat-y",
    });
    offset += 2*GAP;

    return {"wall": wall, "offset": offset};
}

let WALLS = Array();
for(let i = 0; i < MAX_OBSTICAL; i++){
    let {wall, offset} = returnRandomWall();
    console.log(wall);
    WALLS.push(wall);
    // wall.draw();
}

// draw boxes
player.draw();
// box2.draw();
// wall.draw();
ground.draw();
ground2.draw();
ground3.draw();


function collision({ player, box2 }) {
    return (
        player.position.x + player.width >= box2.position.x && // player right collides with box2 left
        box2.position.x + box2.width >= player.position.x && // box2 right collides with player left
        player.position.y + player.height >= box2.position.y && // player bottom collides with box2 top
        box2.position.y + box2.height >= player.position.y // player top collides with box2 bottom
    );
}


holding = false;

let SCORE_ELEM = document.getElementById("score");
let REMAINING_OBS_ELEM = document.getElementById("remaining_obs");
let SCREEN_ELEM = document.getElementById("screen");

function animate() {
    c.clearRect(0, 0, canvas.width, canvas.height);

	window.requestAnimationFrame(animate);


    // remove element that has passed the screen
    // also update the score
    let rm_index = -1
    for(let i=0; i<WALLS.length; i++){
        b = WALLS[i];
        b.draw();
        b.update();
        // b.position.x = 100;
        let pos = innerWidth - (b.position.x + 100)
        if (pos >= innerWidth){
        // if (pos >= innerWidth){
            console.log("PSO ->> ", pos);
            console.log("B XX ->> ", b.position.x);
            SCORE += 1;
            REMAINING_OBS -= 1;
            rm_index = i;
            b.updateImg("assets/gray.jpg");
        }
        if (collision({player, box2: b})){
            player.updateImg("assets/sprits/player/model2/f4c.png");
            player.position.x = b.position.x - b.width;        
            COLLISION = true
        }
    }
    if (rm_index != -1){
        console.log(WALLS)
        WALLS.splice(rm_index, 1);
        console.log("WALLS AFTER ", WALLS)
        rm_index = -1;
    }
    
    SCORE_ELEM.textContent = `SCORE: ${SCORE}`
    REMAINING_OBS_ELEM.textContent = `Remaining: ${REMAINING_OBS}`

    player.draw();
    // box2.draw();
    // wall.draw();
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

    // box2.update()
    // wall.update()

    if (COLLISION == true){
        SCREEN_ELEM.textContent = `COLLIDED! \nSCORE: ${SCORE} \nSCORE GRINDING`;    
        SCREEN_ELEM.style.visibility = "visible";        
        SCREEN_ELEM.style.setProperty('--pseudo-visibility', 'visible');  
        SCREEN_ELEM.style.setProperty('--pseudo-display', 'block'); 
        player.updateImg("assets/sprits/player/model2/f4c.png")
        console.log("COLLIDED");     
    } else if (REMAINING_OBS == 0){
        SCREEN_ELEM.textContent = `RESPECT! \nSCORE: ${SCORE} \nSCORE MAXXING`;  
        SCREEN_ELEM.style.visibility = "visible";        
        SCREEN_ELEM.style.setProperty('--pseudo-visibility', 'visible');  
        SCREEN_ELEM.style.setProperty('--pseudo-display', 'block');  
        player.updateImg("assets/sprits/player/model2/f3c2_win.png");
        console.log("RESPECT");     
    }

    if (holding) {
        player.update();
    } else {
        player.clearUpdate();
    }
	
    // if (collision({ player, box2 })) {
    //     player.updateImg("assets/sprits/player/model2/f4c.png");
    //     player.position.x = box2.position.x - box2.width;
    // }
}

animate();



// Only activate when button is holded
let redbutton = document.querySelectorAll(".redButton");
// console.log(Array.from(redbutton))

const holdigFalse = () => {
    holding = false;
}
const moveRight = () => {
    holding = true;
    player.velocity.x = -30;
    player.velocity.y = 0;
}
const moveLeft = () => {
    holding = true;
    player.velocity.x = 30;
    player.velocity.y = 0;
}
const moveDown = () => {
    holding = true;
    player.velocity.y = -30;
    player.velocity.x = 0;
}
const moveUp = () => {
    holding = true;
    player.velocity.y = 30;
    player.velocity.x = 0;
}

const movementKeys = [
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "KeyW", "KeyA", "KeyS", "KeyD"
];

window.addEventListener("keydown", (event) => {
    if (!movementKeys.includes(event.code)) return;

    // Prevent arrow keys from scrolling the page
    event.preventDefault();

    // Skip OS auto-repeat events while a key is held
    if (event.repeat) return;

    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            moveLeft();
            break;
        case "ArrowLeft":
        case "KeyA":
            moveRight();
            break;
        case "ArrowUp":
        case "KeyW":
            moveDown(); // matches your existing data-dir="up" button
            break;
        case "ArrowDown":
        case "KeyS":
            moveUp();   // matches your existing data-dir="down" button
            break;
    }
});
window.addEventListener("keyup", (event) => {
    if (movementKeys.includes(event.code)) {
        holdigFalse();
    }
});

Array.from(redbutton).forEach((redBtn) => {
    const dir = redBtn.getAttribute("data-dir");
    if (dir == "right"){
        redBtn.addEventListener("mousedown", moveRight);
    } else if (dir == "left") {
        redBtn.addEventListener("mousedown", moveLeft);
    } else if (dir == "up") {
        redBtn.addEventListener("mousedown", moveDown);
    } else if (dir == "down") {
        redBtn.addEventListener("mousedown", moveUp);
    }
    redBtn.addEventListener("mouseup", holdigFalse);
    redBtn.addEventListener("pointerup", holdigFalse);
    redBtn.addEventListener("pointerleave", holdigFalse);
    redBtn.addEventListener("pointercancel", holdigFalse);
    // redBtn.addEventListener("mousedown", 
    //     () => {
    //         holding = true;
    //         console.log("WOW");
    // });
});


