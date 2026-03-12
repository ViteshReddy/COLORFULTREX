var PLAY = 1;
var END = 0;
var gameState = PLAY;

var bgImg;
var sun, sunImg;

var trex, trex_running, trex_collided;
var ground, invisibleGround, groundImage;

var jump, collide;

var cloudsGroup, cloudImage;
var obstaclesGroup, obstacle1, obstacle2, obstacle3;

var score = 0;

var gameOver, restart;

function preload(){

trex_running = loadAnimation("trex1.png","trex2.png","trex3.png");
trex_collided = loadAnimation("trex_collided.png");

sunImg = loadImage("sun.png");

bgImg = loadImage("backgroundImg.png");

groundImage = loadImage("ground.png");

cloudImage = loadImage("cloud.png");

obstacle1 = loadImage("obstacle1.png");
obstacle2 = loadImage("obstacle2.png");

jump = loadSound("jump.wav");
collide = loadSound("collided.wav");

gameOverImg = loadImage("gameOver.png");
restartImg = loadImage("restart.png");

}

function setup(){

createCanvas(windowWidth,windowHeight);

sun = createSprite(width-90,120);
sun.addImage(sunImg);
sun.scale = 0.15;

trex = createSprite(100,height-120);

trex.addAnimation("running",trex_running);
trex.addAnimation("collided",trex_collided);
trex.scale = 0.15;

ground = createSprite(width/2,height-60,width,10);
ground.addImage(groundImage);

invisibleGround = createSprite(width/2,height-60,width,10);
invisibleGround.visible = false;

gameOver = createSprite(width/2,height/2 - 50);
gameOver.addImage(gameOverImg);
gameOver.visible = false;

restart = createSprite(width/2,height/2 + 50);
restart.addImage(restartImg);
restart.scale = 0.1;
restart.visible = false;

cloudsGroup = new Group();
obstaclesGroup = new Group();

score = 0;

}

function draw(){

background(bgImg);

fill("black");
textSize(22);
text("Score: "+score,width/5,height/10);

// YOUR NAME
textSize(16);
text("VITESHREDDY",width-150,height-20);

if(gameState === PLAY){

score = score + Math.round(getFrameRate()/60);

ground.velocityX = -(6 + score/100);

// 🔹 FIXED JUMP CONDITION
if((keyDown("SPACE") || touches.length > 0) && trex.collide(invisibleGround)){

jump.play();
trex.velocityY = -12;

touches = [];

}

trex.velocityY = trex.velocityY + 0.8;

if(ground.x < 0){
ground.x = ground.width/2;
}

trex.collide(invisibleGround);

spawnClouds();
spawnObstacles();

if(obstaclesGroup.isTouching(trex)){

gameState = END;
collide.play();

}

}

else if(gameState === END){

gameOver.visible = true;
restart.visible = true;

ground.velocityX = 0;

obstaclesGroup.setVelocityXEach(0);
cloudsGroup.setVelocityXEach(0);

trex.velocityY = 0;

trex.changeAnimation("collided",trex_collided);

obstaclesGroup.setLifetimeEach(-1);
cloudsGroup.setLifetimeEach(-1);

if(mousePressedOver(restart)){
reset();
}

}

drawSprites();

}

function spawnClouds(){

if(frameCount % 80 === 0){

var cloud = createSprite(width+20,random(height-300,height-200));

cloud.addImage(cloudImage);
cloud.scale = 0.5;
cloud.velocityX = -3;

cloud.lifetime = 500;

cloudsGroup.add(cloud);

}

}

function spawnObstacles(){

if(frameCount % 60 === 0){

var obstacle = createSprite(width,height-90);

obstacle.velocityX = -(6 + score/100);

var rand = Math.round(random(1,2));

switch(rand){

case 1: obstacle.addImage(obstacle1);
break;

case 2: obstacle.addImage(obstacle2);
break;

}

obstacle.scale = 0.5;

obstacle.lifetime = 500;

obstaclesGroup.add(obstacle);

}

}

function reset(){

gameState = PLAY;

gameOver.visible = false;
restart.visible = false;

obstaclesGroup.destroyEach();
cloudsGroup.destroyEach();

trex.changeAnimation("running",trex_running);

score = 0;

}