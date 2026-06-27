import './style.css'

/**
 * 1) マップデータ定義
 * 0:空間, 1:壁, 2:燃料, 3:ゴール, 4:固定障害物, 5:動く壁, 9:スタート地点
 */
const MAP_DATA = [
  [ // Level 1: チュートリアル
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,2,0,0,4,0,0,0,0,0,0,0,0,0,4,0,2,0,1],
    [1,0,0,1,1,1,1,0,0,0,0,4,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1],
    [1,0,4,0,0,1,1,1,1,0,0,0,0,0,0,0,4,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,1],
    [1,0,2,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,1],
    [1,0,0,0,1,1,1,1,0,0,2,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
  ],
  [ // Level 2: 動く壁の導入
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,1,2,0,0,0,1,0,0,0,2,1,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,0,1,0,4,1,1,1,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,1,1],
    [1,9,0,2,0,4,0,0,0,0,0,0,1,2,0,0,0,0,0,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,2,0,0,0,5,0,3,0,5,0,0,0,2,0,0,1,1],
    [1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,0,0,1],
    [1,0,0,0,4,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,4,0,4,0,0,0,0,1,0,0,1,0,0,0,0,1,1,1],
    [1,0,4,0,4,0,0,0,1,1,1,0,0,1,1,0,0,0,0,1],
    [1,2,4,0,0,0,0,1,1,1,1,1,0,2,1,0,0,0,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
  ],
  [ // Level 3: 高難易度
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,2,0,0,0,2,0,5,0,2,0,0,0,2,0,5,0,2,1],
    [1,0,0,0,5,0,0,0,0,0,0,0,5,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,4,0,0,4,0,0,4,0,0,4,0,0,4,0,0,0,0,1],
    [1,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,0,2,0,4,0,2,0,0,0,2,0,4,0,2,0,0,3,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,4,0,0,4,0,0,4,0,0,4,0,0,4,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,2,0,4,0,2,0,4,0,2,0,4,0,2,0,4,0,2,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
  ]
];

/**
 * 2) エンティティ・クラス定義
 */

// 背景の星
class Star {
  x: number; y: number; s: number;
  constructor() {
    this.x = Math.random() * 800;
    this.y = Math.random() * 600;
    this.s = Math.random() * 2 + 1; // 星の速さ/サイズ
  }
  update(ts: number, dt: number) {
    this.x -= this.s * ts * dt * 60; // 60は基準FPS換算
    if (this.x < 0) this.x = 800;
  }
}

// 爆発・エフェクト用のパーティクル
class Particle {
  x: number; y: number; vx: number; vy: number; life: number; color: string;
  constructor(x: number, y: number, color: string) {
    this.x = x; this.y = y;
    this.vx = (Math.random() - 0.5) * 8;
    this.vy = (Math.random() - 0.5) * 8;
    this.life = 1.0;
    this.color = color;
  }
}

// 飛んでくるデブリ（障害物）
class Debris {
  x: number; y: number; vx: number; vy: number; ang: number; rot: number; seed: number;
  constructor(x: number, y: number, vx: number, vy: number) {
    this.x = x; this.y = y; this.vx = vx; this.vy = vy;
    this.ang = 0;
    this.rot = (Math.random() - 0.5) * 0.1;
    this.seed = Math.random();
  }
}

// ステージ上の静的/動的オブジェクト
class StaticObj {
  x: number; y: number; baseY: number; type: number; ang: number; seed: number; timer: number = 0;
  constructor(x: number, y: number, type: number) { 
    this.x = x; this.y = y;
    this.baseY = y; // 動く壁の基準位置
    this.type = type; 
    this.ang = Math.random() * 6.28;
    this.seed = Math.random();
  }
}

/**
 * 3) メインゲームエンジン
 */
class SpaceGame {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  getRank(time: number) {
  if (time <= 20) return { text: "S", color: "rgba(110, 110, 255, 1)" }; 
  if (time <= 30) return { text: "A", color: "#ff0" }; 
  if (time <= 40) return { text: "B", color: "#aaa" }; 
  return { text: "C", color: "rgba(150, 108, 67, 1)" }; 
}
  // ゲーム状態
  state = "TITLE"; // TITLE, SELECT, PLAYING, GAMEOVER, CLEAR
  level = 0;
  fuel = 0;
  totalFuelInLevel = 0;
  shake = 0;
  gameTick = 0;
  
  // 時間・スロー演出関連
  timeLeft = 60;
  timeLimit = 60;
  timeScale = 1.0; // 1.0=通常, 0.1=スロー
  startTime = 0;
  clearTime = 0; 
  bestTimes: (number | null)[] = [null, null, null];
  deathReason = "";

  // プレイヤーデータ
  player = { 
    x: 80, y: 300, vx: 0, vy: 0, 
    gDir: 1, // 重力方向 1:下, -1:上
    facing: 1, anim: 0, width: 20, height: 28 
  };

  // オブジェクトリスト
  stars: Star[] = [];
  objects: StaticObj[] = [];
  debris: Debris[] = [];
  particles: Particle[] = [];
  keys: Record<string, boolean> = {};

  constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    this.canvas = canvas;
    this.ctx = ctx;
    
    // 背景の星を生成
    for(let i=0; i<80; i++) this.stars.push(new Star());

    // セーブデータ読み込み
    const saved = localStorage.getItem('gravity_space_best');
    if (saved) this.bestTimes = JSON.parse(saved);

    // キー入力イベント設定
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;
      // スペースキーで重力反転 ＋ スロー演出開始
      if (e.key === ' ' && this.state === "PLAYING") {
        this.player.gDir *= -1;
        this.shake = 6;
        this.timeScale = 0.1;
      }
    });
    window.addEventListener('keyup', (e) => this.keys[e.key] = false);
  }

  // レベルの初期化
  startLevel(idx: number) {
    this.level = idx;
    this.fuel = 0;
    this.state = "PLAYING";
    this.totalFuelInLevel = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.gDir = 1;
    this.objects = [];
    this.debris = [];
    this.particles = [];
    
    this.timeLimit = 60;
    this.timeLeft = this.timeLimit;
    this.startTime = Date.now();
    this.clearTime = 0;

    // マップ解析
    const map = MAP_DATA[idx % MAP_DATA.length];
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 20; c++) {
        const val = map[r][c];
        if (val === 9) {
          // スタート地点の設定
          this.player.x = c * 40 + 20;
          this.player.y = r * 40 + 20;
        } else if (val > 0) {
          // 1:壁, 2:燃料, 3:ゴール, 4:岩, 5:動く壁 を生成
          this.objects.push(new StaticObj(c * 40 + 20, r * 40 + 20, val));
          if (val === 2) this.totalFuelInLevel++;
        }
      }
    }
  }

  // 死亡処理
  triggerDeath(reason: string = "CRASHED...") {
    if (this.state === "GAMEOVER") return;
    this.state = "GAMEOVER";
    this.deathReason = reason;
    this.shake = 20;
    // 爆発エフェクト
    for(let i=0; i<30; i++) this.particles.push(new Particle(this.player.x, this.player.y, "#ffaa00"));
    for(let i=0; i<20; i++) this.particles.push(new Particle(this.player.x, this.player.y, "#ffffff"));
  }

  /**
   * 更新ロジック
   */
  update(dt: number) {
    this.gameTick++;
    
    // dtを正規化（60FPS想定）
    const frameDt = dt * 60;

    // スロー演出の回復処理
    if (this.timeScale < 1.0) {
      this.timeScale += 0.05 * frameDt; 
      if (this.timeScale > 1.0) this.timeScale = 1.0;
    }

    // 各種演出の更新
    this.stars.forEach(s => s.update(this.timeScale, dt));
    this.particles.forEach(p => {
      p.x += p.vx * this.timeScale * frameDt;
      p.y += p.vy * this.timeScale * frameDt;
      p.life -= 0.03 * this.timeScale * frameDt;
    });
    this.particles = this.particles.filter(p => p.life > 0);
    if (this.shake > 0) this.shake *= Math.pow(0.9, frameDt);

    // 非プレイ時は更新停止（ただし背景などは動かす）
    if (this.state !== "PLAYING") return;

    // タイマー更新
    const elapsed = (Date.now() - this.startTime) / 1000;
    this.timeLeft = this.timeLimit - elapsed;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.triggerDeath("TIME OVER");
      return;
    }

    // プレイヤー移動（timeScaleを考慮）
    const p = this.player;
    if (this.keys['a']) { p.vx -= 0.6 * this.timeScale * frameDt; p.facing = -1; p.anim += 0.2 * this.timeScale * frameDt; }
    if (this.keys['d']) { p.vx += 0.6 * this.timeScale * frameDt; p.facing = 1; p.anim += 0.2 * this.timeScale * frameDt; }
    p.vx *= Math.pow(0.9, frameDt); 
    p.vy += 0.5 * p.gDir * frameDt; // 重力加速度

    // 物理衝突判定
    p.x += p.vx * frameDt; this.checkWallCollision(true);
    p.y += p.vy * frameDt; this.checkWallCollision(false);

    // ステージ内オブジェクトとの判定
    this.objects.forEach(obj => {
      if (obj.type === 0) return;

      // 動く壁の計算
      if (obj.type === 5) {
        obj.timer += (0.02 + 0.01*this.level) * this.timeScale * frameDt;
        obj.y = obj.baseY + Math.sin(obj.timer+ obj.seed * 10) * 120;
        obj.ang += 0.02 * this.timeScale * frameDt;
      }

      const d = Math.hypot(p.x - obj.x, p.y - obj.y);

      // 障害物接触判定 (4:岩, 5:動く壁)
      if ((obj.type === 4 || obj.type === 5) && d < 23) {
        this.triggerDeath();
      }
      // 燃料回収 (2)
      else if (obj.type === 2 && d < 25) { 
        this.fuel++; obj.type = 0;
        for(let i=0; i<10; i++) this.particles.push(new Particle(obj.x, obj.y, "#0f0"));
      }
      // ゴール判定 (3)
      else if (obj.type === 3 && d < 30 && this.fuel >= this.totalFuelInLevel) {
        this.clearTime = parseFloat(((Date.now() - this.startTime) / 1000).toFixed(2));
        this.state = "CLEAR";
        this.saveBestTime();
      }
    });

    // デブリ（飛んでくる岩）の生成と更新
    const debrisSpeed = -2 - (this.level);
    const spawnRate = 0.99 - this.level * 0.01;
    if (Math.random() > spawnRate) {
      this.debris.push(new Debris(850, Math.random() * 600, debrisSpeed, (Math.random() - 0.5) * 1));
    }
    this.debris.forEach(d => {
      d.x += d.vx * this.timeScale * frameDt;
      d.y += d.vy * this.timeScale * frameDt;
      d.ang += d.rot * this.timeScale * frameDt;
      if (Math.hypot(p.x - d.x, p.y - d.y) < 22) this.triggerDeath();
    });
    this.debris = this.debris.filter(d => d.x > -50);
  }

  // ハイスコア保存
  saveBestTime() {
    const currentBest = this.bestTimes[this.level];
    if (currentBest === null || this.clearTime < currentBest) {
      this.bestTimes[this.level] = this.clearTime;
      localStorage.setItem('gravity_space_best', JSON.stringify(this.bestTimes));
    }
  }

  // 壁との矩形当たり判定
  checkWallCollision(horiz: boolean) {
    const p = this.player; const pw = p.width / 2, ph = p.height / 2;
    this.objects.forEach(obj => {
      if (obj.type !== 1) return; // 壁(1)のみ判定
      const ox = obj.x - 20, oy = obj.y - 20;
      if (p.x + pw > ox && p.x - pw < ox + 40 && p.y + ph > oy && p.y - ph < oy + 40) {
        if (horiz) { p.x = p.vx > 0 ? ox - pw : ox + 40 + pw; p.vx = 0; }
        else { p.y = p.vy > 0 ? oy - ph : oy + 40 + ph; p.vy = 0; }
      }
    });
  }

  /**
   * 描画処理セクション
   */
  draw() {
    const ctx = this.ctx;
    ctx.save();

    
    // 画面揺れ演出
    if (this.shake > 0.5) {
      ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
    }
    
    // 背景
    ctx.fillStyle = '#050510'; ctx.fillRect(0, 0, 800, 600);
    
    // スロー中の青みエフェクト
    if (this.timeScale < 0.8) {
      ctx.fillStyle = "rgba(0, 150, 255, 0.1)";
      ctx.fillRect(0, 0, 800, 600);
    }
    
    ctx.fillStyle = 'white'; this.stars.forEach(s => ctx.fillRect(s.x, s.y, s.s, s.s));

    if (this.state === "TITLE") {
      this.drawText("GRAVITY SPACE", 400, 250, "40px Courier");
      this.drawText("CLICK TO START", 400, 320, "20px Courier");
    } 
    else if (this.state === "HOWTO") {
      this.drawText("HOW TO PLAY", 400, 100, "30px Courier", "center", "#5f5");
      this.drawText("A / D : MOVE", 400, 200, "20px Courier");
      this.drawText("SPACE : REVERSE GRAVITY", 400, 250, "20px Courier");
      this.drawFuel(300, 310); // アイコンを描画
      this.drawText("COLLECT ALL FUEL", 400, 315, "20px Courier", "left");
      this.drawRocketGoal(300, 370); // アイコンを描画
      this.drawText("TO OPEN THE GOAL", 400, 375, "20px Courier", "left");      this.drawText("CLICK TO NEXT", 400, 450, "20px Courier", "center", "#aaa");
    }
    else if (this.state === "SELECT") {
      this.drawText("SELECT LEVEL", 400, 100, "30px Courier");
      for (let i = 0; i < 3; i++) {
        const best = this.bestTimes[i];
        ctx.strokeStyle = "white"; ctx.strokeRect(300, 180 + i * 80, 200, 50);
        this.drawText("LEVEL " + (i + 1), 400, 212 + i * 80, "20px Courier");
        if (best) {
            const rank = this.getRank(best);
            this.drawText(`BEST: ${best}s [${rank.text}]`, 510, 212 + i * 80, "14px Courier", "left", rank.color);
        } else {
            this.drawText("BEST: --", 510, 212 + i * 80, "14px Courier", "left", "#aaa");
          }
      }
    } 
    else {
      // プレイ中/リザルト描画
      this.objects.forEach(obj => {
        if (obj.type === 1) this.drawRock(obj.x, obj.y, 20, 0, "#445", obj.seed);
        if (obj.type === 2) this.drawFuel(obj.x, obj.y);
        if (obj.type === 3) this.drawRocketGoal(obj.x, obj.y);
        if (obj.type === 4) this.drawRock(obj.x, obj.y, 18, obj.ang, "#a55", obj.seed);
        if (obj.type === 5) this.drawRock(obj.x, obj.y, 22, obj.ang, "#82a", obj.seed);
      });
      this.debris.forEach(d => this.drawRock(d.x, d.y, 16, d.ang, "#f77", d.seed));
      
      if (this.state !== "GAMEOVER") {
        this.drawPlayer(this.player.x, this.player.y, this.player.facing, this.player.gDir, this.player.anim);
      }
      
      this.particles.forEach(p => { 
        ctx.globalAlpha = p.life; ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 4, 4); 
      });
      ctx.globalAlpha = 1;

      // 画面上部 UI
      const status = this.fuel >= this.totalFuelInLevel ? "READY" : `FUEL: ${this.fuel}/${this.totalFuelInLevel}`;
      this.drawText(`LEVEL: ${this.level + 1} [ ${status} ]`, 20, 30, "18px Courier", "left");
      const displayTimeLeft = this.state === "CLEAR" ? Math.max(0, this.timeLimit - this.clearTime) : this.timeLeft;
      this.drawText(`TIME: ${Math.ceil(displayTimeLeft)}s`, 780, 30, "18px Courier", "right");

      // 各種オーバーレイ
      if (this.state === "GAMEOVER") {
        ctx.fillStyle = "rgba(0,0,0,0.7)"; ctx.fillRect(0,0,800,600);
        this.drawText(this.deathReason, 400, 220, "40px Courier", "center", "#f55");
        ctx.strokeStyle = "white"; ctx.strokeRect(300, 280, 200, 50);
        this.drawText("RETRY", 400, 312, "22px Courier");
        ctx.strokeRect(300, 350, 200, 50);
        this.drawText("BACK TO TITLE", 400, 382, "22px Courier");
      }
      if (this.state === "CLEAR") {
        const rank = this.getRank(this.clearTime);
        ctx.fillStyle = "rgba(0,0,0,0.8)"; ctx.fillRect(0,0,800,600);
        this.drawText("MISSION COMPLETE!", 400, 200, "36px Courier", "center", "#5f5");
        this.drawText("RANK", 400, 270, "20px Courier", "center", "#ccc");
        this.drawText(rank.text, 400, 340, "80px Courier", "center", rank.color);
        this.drawText(`TIME: ${this.clearTime}s`, 400, 400, "20px Courier");
        this.drawText("CLICK TO RETURN", 400, 480, "18px Courier");
      }
    }
    ctx.restore();
  }

  /**
   * 補助描画パーツ
   */
  drawText(t: string, x: number, y: number, f: string, align: any = "center", col = "white") {
    this.ctx.fillStyle = col; this.ctx.font = f; this.ctx.textAlign = align;
    this.ctx.fillText(t, x, y);
  }

  drawRock(x: number, y: number, r: number, ang: number, color: string, seed: number) {
    const ctx = this.ctx; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = color; ctx.beginPath();
    for(let i=0; i<10; i++){
      const a = (i/10)*6.28;
      const d = r * (0.8 + Math.sin(i * 13 + seed * 10) * 0.2);
      ctx.lineTo(Math.cos(a)*d, Math.sin(a)*d);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.arc(r*0.2, r*0.2, r*0.8, 0, 6.28); ctx.fill();
    // 岩の凹凸演出
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    for(let j=0; j<3; j++) {
      const cx = Math.cos(seed * 20 + j * 2) * (r * 0.4);
      const cy = Math.sin(seed * 20 + j * 2) * (r * 0.4);
      const cr = r * (0.15 + (j % 2) * 0.1);
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 6.28); ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.stroke(); ctx.restore();
  }

  drawPlayer(x: number, y: number, f: number, g: number, a: number) {
    const s = 2.5; const ctx = this.ctx;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, g);
    ctx.fillStyle = "#fff"; ctx.fillRect(-3*s, -8*s, 7*s, 6*s); // ヘルメット
    ctx.fillStyle = "#39f"; ctx.fillRect(0, -7*s, 4*s, 3*s);    // バイザー
    ctx.fillStyle = "#eee"; ctx.fillRect(-3*s, -4*s, 7*s, 8*s); // ボディ
    // 足のアニメーション
    ctx.fillStyle = "#bbb"; 
    ctx.fillRect(-3*s + Math.sin(a)*5, 4*s, 3*s, 4*s); 
    ctx.fillRect(s - Math.sin(a)*5, 4*s, 3*s, 4*s);
    ctx.restore();
  }

  drawFuel(x: number, y: number) {
    const ctx = this.ctx; const hover = Math.sin(this.gameTick * 0.1) * 5;
    ctx.save(); ctx.translate(x, y + hover);
    ctx.shadowBlur = 10; ctx.shadowColor = "#0f0";
    ctx.fillStyle = "#333"; ctx.fillRect(-6, -8, 12, 16);
    ctx.fillStyle = "#0f0"; ctx.fillRect(-4, -6, 8, 12);
    ctx.restore();
  }

  drawRocketGoal(x: number, y: number) {
    const ctx = this.ctx; const s = 2.5;
    ctx.save(); ctx.translate(x, y);
    ctx.globalAlpha = (this.fuel >= this.totalFuelInLevel) ? 1.0 : 0.4;
    ctx.fillStyle = "#ccc"; ctx.fillRect(-4*s, -10*s, 8*s, 16*s);
    ctx.fillStyle = "#f00"; ctx.beginPath();
    ctx.moveTo(-4*s, -10*s); ctx.lineTo(0, -16*s); ctx.lineTo(4*s, -10*s); ctx.fill();
    ctx.restore();
  }
}

// 4) システム初期化 & メインループ
const canvas = document.createElement('canvas');
canvas.width = 800;
canvas.height = 600;
document.body.appendChild(canvas);

// CSSによる中央配置
Object.assign(document.body.style, {
  margin: "0", padding: "0", backgroundColor: "#000",
  display: "flex", justifyContent: "center", alignItems: "center",
  height: "100vh", overflow: "hidden"
});

// リサイズ対応（比率維持）
const resizeGame = () => {
  const scale = Math.min(window.innerWidth / 800, window.innerHeight / 600);
  canvas.style.transform = `scale(${scale})`;
  canvas.style.imageRendering = 'pixelated'; 
};
window.addEventListener('resize', resizeGame);
resizeGame();

const game = new SpaceGame(canvas, canvas.getContext('2d')!);

// マウスクリック/タップ判定
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (canvas.width / rect.width);
  const y = (e.clientY - rect.top) * (canvas.height / rect.height);

  if (game.state === "TITLE") {
    game.state = "HOWTO"; // タイトルから説明画面へ
  } 
  else if (game.state === "HOWTO") {
    game.state = "SELECT"; // 説明画面からレベル選択へ
  }
  else if (game.state === "SELECT") {
    for (let i = 0; i < 3; i++) {
      if (x > 300 && x < 500 && y > 180 + i * 80 && y < 230 + i * 80) game.startLevel(i);
    }
  } 
  else if (game.state === "GAMEOVER") {
    // リトライボタン
    if (x > 300 && x < 500 && y > 280 && y < 330) game.startLevel(game.level);
    // タイトルへ戻るボタン
    if (x > 300 && x < 500 && y > 350 && y < 400) game.state = "TITLE";
  } 
  else if (game.state === "CLEAR") {
    game.state = "SELECT";
  }
});

// 無限ループ開始
let lastTime = 0;
const loop = (timestamp: number) => { 
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  
  game.update(dt); 
  game.draw(); 
  requestAnimationFrame(loop); 
};
requestAnimationFrame(loop);