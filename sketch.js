let bearX, bearY;
let foodX, foodY;
let score = 0;

function setup() {
  createCanvas(windowWidth, windowHeight); // 全螢幕畫布
  bearX = width / 2; // 熊的初始位置
  bearY = height / 2;
  spawnFood(); // 生成第一個食物
}

function draw() {
  background(220);

  // 顯示分數
  fill(0);
  textSize(24);
  text(`Score: ${score}`, 20, 30);

  // 熊的身體
  fill(139, 69, 19); // 棕色
  ellipse(bearX, bearY + 100, 150, 180); // 身體

  // 熊的頭
  ellipse(bearX, bearY, 120, 120); // 頭

  // 熊的耳朵
  ellipse(bearX - 40, bearY - 50, 50, 50); // 左耳
  ellipse(bearX + 40, bearY - 50, 50, 50); // 右耳

  // 熊的臉
  fill(255); // 白色
  ellipse(bearX, bearY + 10, 80, 60); // 臉部區域

  // 熊的眼睛
  fill(0); // 黑色
  ellipse(bearX - 15, bearY - 5, 10, 10); // 左眼
  ellipse(bearX + 15, bearY - 5, 10, 10); // 右眼

  // 熊的鼻子
  fill(0); // 黑色
  ellipse(bearX, bearY + 20, 15, 10); // 鼻子

  // 熊的嘴巴
  noFill();
  arc(bearX, bearY + 30, 30, 20, 0, PI); // 嘴巴

  // 食物
  fill(255, 0, 0); // 紅色
  ellipse(foodX, foodY, 20, 20); // 食物

  // 檢查熊是否吃到食物
  if (dist(bearX, bearY, foodX, foodY) < 50) {
    score++;
    spawnFood(); // 生成新的食物
  }
}

// 生成隨機食物位置
function spawnFood() {
  foodX = random(20, width - 20);
  foodY = random(20, height - 20);
}

// 使用鍵盤控制熊的移動
function keyPressed() {
  const step = 10; // 每次移動的距離
  if (keyCode === LEFT_ARROW) {
    bearX -= step;
  } else if (keyCode === RIGHT_ARROW) {
    bearX += step;
  } else if (keyCode === UP_ARROW) {
    bearY -= step;
  } else if (keyCode === DOWN_ARROW) {
    bearY += step;
  }
}

// 調整畫布大小時自動適應
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
