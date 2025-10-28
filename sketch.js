let x,y,r, g, b,xDir, yDir, speed, size;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  x = x = width/2;
  y = height/2;
  speed = 5;
  xDir = random(-1,1);
 yDir = random(-1,1);
  r = 0;
 g = 0;
 b = 0;
 size = 50;
}

function draw() {
background(73,130,191);
fill(r,g,b);
noStroke();
square(x,y,size);
 r += 1;

if ((r = 250))
{
  g += 1;
r -= 1;}
if ((x > width)||(x < 0))
{
  xDir = -xDir;
   
}
if ((y > height)||(y < 0))
{
  yDir = -yDir;
 
}
if ((x > width)||(x < 0))
{size = size/2; 
}
if ((y > height)||(y < 0))
{
 size = size/2;
 
}


 
x += xDir*speed;
y += yDir*speed;

}