// // setup() is called once at page-load
// function setup() {
//     createCanvas(800, 600); // make an HTML canvas element width x height pixels
// }
//
// // draw() is called 60 times per second
// function draw() {
//     let hr = hour();
//     let min = minute();
//     let sec = second();
//
//     background(225);
//     textSize(32);
//     fill(180);
//     text(hr, 10, 30);
//     fill(100);
//     text(min, 10, 60);
//     fill(0);
//     text(sec, 10, 90);
//
// }

let lastMin;

function setup() {
    createCanvas(windowWidth, windowHeight);
    angleMode(DEGREES);
    lastMin = minute();
    background(10, 10, 25); // Initial space color
}

function draw() {
    // 1. THE TRAIL EFFECT
    // Instead of background(), we draw a translucent black square
    // The '20' is the opacity; lower numbers = longer trails
    fill(10, 10, 25, 20);
    noStroke();
    rect(0, 0, width, height);

    let h = hour();
    let m = minute();
    let s = second();

    // Console log requirement
    if (m !== lastMin) {
        console.log("Current Minute: " + m);
        lastMin = m;
    }

    translate(width / 2, height / 2);

    // --- SUN (Reference Point) ---
    fill(255, 200, 50);
    circle(0, 0, 40);

    // --- SECOND PLANET (Inner) ---
    push();
    // Map 0-60 seconds to 0-360 degrees
    // Use 'frameCount' or 'millis' if you want perfectly smooth movement
    let s_angle = map(s, 0, 60, 0, 360) - 90;
    rotate(s_angle);
    fill(100, 200, 255); // Cyan
    circle(80, 0, 10);
    pop();

    // --- MINUTE PLANET (Middle) ---
    push();
    let m_angle = map(m, 0, 60, 0, 360) - 90;
    rotate(m_angle);
    fill(150, 255, 150); // Green
    circle(160, 0, 25);
    pop();

    // --- HOUR PLANET (Outer) ---
    push();
    // Map 0-12 (or 24) hours to 0-360 degrees
    let h_angle = map(h % 12, 0, 12, 0, 360) - 90;
    rotate(h_angle);
    fill(255, 100, 100); // Red/Orange
    circle(250, 0, 45);
    pop();
}

function windowResized() {
    createCanvas(windowWidth, windowHeight);
    background(10, 10, 25);
}