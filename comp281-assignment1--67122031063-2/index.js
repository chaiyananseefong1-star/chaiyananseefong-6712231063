import { getContext, FPS } from "./utils-module.js";

document.title = "A01 - App Graphics 2D (Modified)";
document.addEventListener("DOMContentLoaded", main);

let sunAngle = 0;

// 🐦 ตัวแปรนก
let wingAngle = 0;
let wingSpeed = 0.1;
let birdX = 0;
let birdY = 120;
let birdSpeed = 0.8;

// ฟังก์ชันวาดนก
function drawBird(ctx, x, y, scale = 1, flap = 0) {
    ctx.save();
    ctx.translate(x, y); 
    ctx.scale(scale, scale);  
    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;

    // ปีกซ้าย
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(30, -40 - flap, 60, 0, 60, 0);

    // ปีกขวา
    ctx.moveTo(60, 0);
    ctx.bezierCurveTo(90, -40 - flap, 120, 0, 120, 0);

    ctx.stroke();
    ctx.closePath();
    ctx.restore();
}

function main() {
    const ctx = getContext("#myCanvas");

    const config = {
        width: 1400,
        height: 600,
        bgColor: "lightblue",
        debug: true,
    };

    ctx.canvas.width = config.width;
    ctx.canvas.height = config.height;

    function draw() {
        FPS.update();

        ctx.fillStyle = config.bgColor;
        ctx.fillRect(0, 0, config.width, config.height);

        // =============================
        // 🐦 นกบิน
        let flap = Math.sin(wingAngle) * 20;
        drawBird(ctx, birdX, birdY, 0.6, flap);

        // อัปเดตปีก
        wingAngle += wingSpeed;

        // อัปเดตตำแหน่งนก → บินไปทางขวา
        birdX += birdSpeed;
        if (birdX > config.width + 50) { 
            birdX = -100; // รีเซ็ตกลับซ้าย
            birdY = 80 + Math.random() * 150; // เปลี่ยนความสูงแบบสุ่ม
        }
        // =============================

        // พื้นดิน
        ctx.fillStyle = "#228B22";
        ctx.fillRect(0, 520, config.width, 80);

        // ภูเขา
        ctx.beginPath();
        ctx.arc(300, 520, 450, Math.PI, 0);
        ctx.fillStyle = "#014d26";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(700, 520, 200, Math.PI, 0);
        ctx.fillStyle = "#026c34";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(1100, 520, 270, Math.PI, 0);
        ctx.fillStyle = "#017a3d";
        ctx.fill();

    // 🏠 บ้านใหม่
    // ชั้นล่าง
    ctx.fillStyle = "#f5deb3"; // ผนังสีครีม
    ctx.fillRect(520, 380, 200, 140);

    // ชั้นบน (เล็กกว่า)
    ctx.fillStyle = "#ffe4b5";
    ctx.fillRect(570, 300, 100, 80);

    // หลังคาชั้นล่าง
    ctx.beginPath();
    ctx.moveTo(500, 380);
    ctx.lineTo(740, 380);
    ctx.lineTo(620, 240);
    ctx.closePath();
    ctx.fillStyle = "#8b0000"; // แดงเข้ม
    ctx.fill();

// หลังคาชั้นบน
ctx.beginPath();
ctx.moveTo(560, 300);
ctx.lineTo(680, 300);
ctx.lineTo(620, 220);
ctx.closePath();
ctx.fillStyle = "#a52a2a";
ctx.fill();

// ประตู
ctx.fillStyle = "#654321";
ctx.fillRect(600, 440, 40, 80);

// ลูกบิดประตู
ctx.beginPath();
ctx.arc(635, 480, 5, 0, Math.PI * 2);
ctx.fillStyle = "gold";
ctx.fill();

// หน้าต่างกลม (ชั้นล่าง)
ctx.beginPath();
ctx.arc(560, 420, 15, 0, Math.PI * 2);
ctx.fillStyle = "#87ceeb";
ctx.fill();
ctx.strokeStyle = "white";
ctx.stroke();

ctx.beginPath();
ctx.arc(680, 420, 15, 0, Math.PI * 2);
ctx.fillStyle = "#87ceeb";
ctx.fill();
ctx.strokeStyle = "white";
ctx.stroke();

// หน้าต่างกลม (ชั้นบน)
ctx.beginPath();
ctx.arc(620, 330, 12, 0, Math.PI * 2);
ctx.fillStyle = "#87ceeb";
ctx.fill();
ctx.strokeStyle = "white";
ctx.stroke()
        // ดวงอาทิตย์
        ctx.beginPath();
        ctx.fillStyle = "yellow";
        ctx.arc(1150, 100, 45, 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();

        // รังสีดวงอาทิตย์แบบยาวสั้นสลับ
        ctx.save();
        ctx.translate(1150, 100);
        ctx.rotate(sunAngle);
        for (let i = 0; i < 16; i++) {
            let len = i % 2 === 0 ? 70 : 50;
            ctx.beginPath();
            ctx.moveTo(50, 0);
            ctx.lineTo(len, 0);
            ctx.strokeStyle = "gold";
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.rotate(Math.PI / 8);
        }
        ctx.restore();
        sunAngle += 0.01;

    // 🌊 แม่น้ำไหลจากภูเขาทางซ้าย
      ctx.beginPath();
    ctx.moveTo(450, 500);   // เริ่มจากเชิงเขาทางซ้าย

    // โค้งแรก
   ctx.bezierCurveTo(600, 530, 400, 560, 520, 580);

   // โค้งกลาง
   ctx.bezierCurveTo(600, 600, 600, 640, 600, 670);

   // ปากแม่น้ำด้านล่าง
   ctx.lineTo(300, 670);
   ctx.bezierCurveTo(400, 630, 220, 600, 400, 560);
   ctx.bezierCurveTo(460, 540, 420, 520, 450, 500);

   ctx.closePath();
   ctx.fillStyle = "#4fa9f7"; // น้ำ
   ctx.fill();

   ctx.strokeStyle = "#2c6fb3"; // ขอบน้ำ
   ctx.lineWidth = 2;
   ctx.stroke();

   // 🌳 ต้นไม้ 
   ctx.fillStyle = "#8b4513";
   ctx.fillRect(1050, 400, 30, 120);   // ลำต้นใหม่
   ctx.beginPath();
   ctx.fillStyle = "green";
   ctx.arc(1065, 370, 50, 0, Math.PI * 2);
   ctx.arc(1035, 340, 40, 0, Math.PI * 2);
   ctx.arc(1095, 340, 40, 0, Math.PI * 2);
   ctx.fill();
        // แปลงผัก
        ctx.fillStyle = "#8b5a2b";
        ctx.fillRect(900, 520, 120, 80);
        ctx.fillStyle = "#32cd32";
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 3; j++) {
                ctx.beginPath();
                ctx.arc(925 + i * 25, 540 + j * 20, 8, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (config.debug) FPS.show(ctx, 10, 28);
        requestAnimationFrame(draw);
    }
    draw();
}
