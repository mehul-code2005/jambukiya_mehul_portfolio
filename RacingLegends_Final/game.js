(() => {
  'use strict';

  // =========================================================
  // 1. EXACT PROJECT DATA (CarDatabase.asset, EnemyPrefabs, Highway, Constants)
  // =========================================================
  const CONSTANTS = {
    STORAGE_KEY: 'racing_legends_html5_v1',
    ACCIDENT_DURATION: 1.45,
    MAX_ROADSPEED: 15.5,
    MAX_ENEMYSPEED: 13.0,
    INIT_ROADSPEED: 8.0,
    INIT_ENEMYSPEED: 6.5,
    ROADSPEED_INC: 1.25,
    ENEMYSPEED_INC: 0.5,
    MIN_SPAWN_TIME: 1.35,
    MAX_SPAWN_TIME: 2.35,
    ON_FLYOVER_ROADSPEED: 5.0,
    ON_FLYOVER_ENEMYSPEED: 4.0,
    FLYOVER_DURATION: 5.0,
    KM_MULTIPLY: 0.0055,
    COIN_PER_KM: 100,
    PASS_COIN_BONUS: 10
  };

  const SPRITE_SHEETS = {
    btn_green:      { src: 'assets/images/bg button.png', sx: 132, sy: 142, sw: 605, sh: 311 },
    btn_blue:       { src: 'assets/images/bg button.png', sx: 801, sy: 143, sw: 605, sh: 311 },
    btn_red:        { src: 'assets/images/bg button.png', sx: 126, sy: 554, sw: 605, sh: 300 },
    btn_grey:       { src: 'assets/images/bg button.png', sx: 797, sy: 553, sw: 605, sh: 300 },
    close_btn:      { src: 'assets/images/CloseButton.png', sx: 502, sy: 234, sw: 532, sh: 520 },
    pause_btn:      { src: 'assets/images/pauseButton.png', sx: 208, sy: 197, sw: 606, sh: 611 },
    settings_icon:  { src: 'assets/images/settingIcon.png', sx: 461, sy: 206, sw: 607, sh: 564 },
    flyover_pickup: { src: 'assets/images/FlyOver.png', sx: 200, sy: 436, sw: 624, sh: 612 },
    flyover_btn:    { src: 'assets/images/FlyOverCountImage.png', sx: 145, sy: 122, sw: 749, sh: 758 }
  };

  const HIGHWAY_ROAD = {
    id: 'classic',
    name: 'Highway',
    fullName: 'CLASSIC HIGHWAY',
    src: 'assets/images/Road.png',
    lanes: [0.273, 0.420, 0.569, 0.725],
    carScale: 0.115
  };

  // All 22 Player Cars from CarDatabase.asset
  const CAR_DATABASE = [
    { id: 0,  name: 'Bumblebee',       img: 'assets/images/cars/SportRedCar (4).png',  price: 1000,  defaultUnlocked: true },
    { id: 1,  name: 'Emerald Flash',   img: 'assets/images/cars/SportRedCar (3).png',  price: 500,   defaultUnlocked: true },
    { id: 2,  name: 'Horizon Blue',    img: 'assets/images/cars/SportRedCar (2).png',  price: 10000, defaultUnlocked: true },
    { id: 3,  name: 'Rally King',      img: 'assets/images/cars/SportRedCar (5).png',  price: 6000,  defaultUnlocked: true },
    { id: 4,  name: 'Skyline Green',   img: 'assets/images/cars/GreenCar.png',         price: 5000,  defaultUnlocked: false },
    { id: 5,  name: 'Sunburst',        img: 'assets/images/cars/RaceYellowCar.png',    price: 7000,  defaultUnlocked: false },
    { id: 6,  name: 'Velocity Blue',   img: 'assets/images/cars/SportBlueCar (1).png', price: 4000,  defaultUnlocked: false },
    { id: 7,  name: 'Crimson Viper',   img: 'assets/images/cars/SportRedCar (1).png',  price: 6000,  defaultUnlocked: false },
    { id: 8,  name: 'Midnight Muscle', img: 'assets/images/cars/SportBlackCar.png',    price: 4500,  defaultUnlocked: false },
    { id: 9,  name: 'Scarlet Striker', img: 'assets/images/cars/SportRedCar.png',      price: 5000,  defaultUnlocked: false },
    { id: 10, name: 'Desert Gold',     img: 'assets/images/cars/GoldenCar.png',        price: 4000,  defaultUnlocked: false },
    { id: 11, name: 'Pearl White',     img: 'assets/images/cars/WhiteCar.png',         price: 2000,  defaultUnlocked: false },
    { id: 12, name: 'Lunar Silver',    img: 'assets/images/cars/GreyCar.png',          price: 3000,  defaultUnlocked: false },
    { id: 13, name: 'Phanton Black',   img: 'assets/images/cars/Phanton Black.png',    price: 3000,  defaultUnlocked: false },
    { id: 14, name: 'Rosso Mini',      img: 'assets/images/cars/MiniRedCar.png',       price: 3000,  defaultUnlocked: false },
    { id: 15, name: 'GT Racer',        img: 'assets/images/cars/RaceCar1.png',         price: 3000,  defaultUnlocked: false },
    { id: 16, name: 'Royal Velocity',  img: 'assets/images/cars/RaceCar3.png',         price: 5000,  defaultUnlocked: false },
    { id: 17, name: 'Shadow Racer',    img: 'assets/images/cars/RaceCar2.png',         price: 4500,  defaultUnlocked: false },
    { id: 18, name: 'Titanium Edge',   img: 'assets/images/cars/RaceCar4.png',         price: 5000,  defaultUnlocked: false },
    { id: 19, name: 'Blaze Orange',    img: 'assets/images/cars/SportOrangeCar.png',   price: 5000,  defaultUnlocked: false },
    { id: 20, name: 'Cobalt Surge',    img: 'assets/images/cars/SportBlueCar.png',     price: 5000,  defaultUnlocked: false },
    { id: 21, name: 'Turbo Lemon',     img: 'assets/images/cars/YellowCarLight.png',   price: 5000,  defaultUnlocked: false }
  ];

  // All 11 Traffic Cars (10 EnemyCarPrefabs + Truck1.png from CarCollection)
  const ENEMY_CARS = [
    { name: 'Yellow Racer',  img: 'assets/images/cars/RaceYellowCar.png' },
    { name: 'Blue Sport',    img: 'assets/images/cars/SportBlueCar.png' },
    { name: 'Heavy Hauler',  img: 'assets/images/cars/Truck2.png' },
    { name: 'Cargo Van',     img: 'assets/images/cars/Van.png' },
    { name: 'Black Sport',   img: 'assets/images/cars/SportBlackCar.png' },
    { name: 'White Coupe',   img: 'assets/images/cars/WhiteCar.png' },
    { name: 'Silver GT',     img: 'assets/images/cars/RaceCar1.png' },
    { name: 'Green Sedan',   img: 'assets/images/cars/GreenCar.png' },
    { name: 'Dark Racer',    img: 'assets/images/cars/RaceCar2.png' },
    { name: 'Orange Sport',  img: 'assets/images/cars/SportOrangeCar.png' },
    { name: 'Dump Truck',    img: 'assets/images/cars/Truck1.png' }
  ];

  const DIFFICULTY_STAGES = [
    { km: 1, spawnMax: 2.35, roadSpeed: 8.0,  enemySpeed: 6.0 },
    { km: 3, spawnMax: 2.10, roadSpeed: 9.2,  enemySpeed: 7.0 },
    { km: 5, spawnMax: 1.85, roadSpeed: 10.6, enemySpeed: 8.5 },
    { km: 8, spawnMax: 1.65, roadSpeed: 12.0, enemySpeed: 9.6 }
  ];

  // =========================================================
  // 2. PERSISTENT PROFILE & STATE
  // =========================================================
  const defaultSave = () => ({
    coins: 2000,
    highKm: 0,
    currentCarId: 1,
    selectedRoadId: 'classic',
    unlockedIds: CAR_DATABASE.filter(c => c.defaultUnlocked).map(c => c.id),
    soundOn: true,
    musicOn: true
  });

  function loadSave() {
    try {
      const raw = localStorage.getItem(CONSTANTS.STORAGE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      return { ...defaultSave(), ...parsed, selectedRoadId: 'classic' };
    } catch {
      return defaultSave();
    }
  }

  let save = loadSave();
  function persistSave() {
    try {
      localStorage.setItem(CONSTANTS.STORAGE_KEY, JSON.stringify(save));
    } catch { /* ignore storage restrictions */ }
  }

  // =========================================================
  // 3. IMAGE & SPRITE LOADER (Zero toDataURL -> Works on file:// & http://)
  // =========================================================
  const imageCache = new Map();
  const loadedImages = new Map();

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const p = new Promise(resolve => {
      const img = new Image();
      img.onload = () => { loadedImages.set(src, img); resolve(img); };
      img.onerror = () => { loadedImages.set(src, img); resolve(img); };
      img.src = src;
    });
    imageCache.set(src, p);
    return p;
  }

  async function preloadAllAssets(onProgress) {
    const urls = new Set([
      'assets/images/logo (1).png',
      'assets/images/dollar.png',
      'assets/images/racing-flag.png',
      'assets/images/racing_legends_play_button.png',
      HIGHWAY_ROAD.src,
      getCarById(save.currentCarId).img
    ]);
    Object.values(SPRITE_SHEETS).forEach(s => urls.add(s.src));
    ENEMY_CARS.forEach(e => urls.add(e.img));

    const list = [...urls];
    let done = 0;
    await Promise.all(list.map(async u => {
      await loadImage(u);
      done++;
      if (onProgress) onProgress(done / list.length);
    }));
  }

  async function paintSpriteCanvas(canvasEl) {
    const key = canvasEl.dataset.sprite;
    const spec = SPRITE_SHEETS[key];
    if (!spec) return;
    const img = await loadImage(spec.src);
    if (!img.naturalWidth) return;
    canvasEl.width = spec.sw;
    canvasEl.height = spec.sh;
    const ctx = canvasEl.getContext('2d');
    ctx.clearRect(0, 0, spec.sw, spec.sh);
    ctx.drawImage(img, spec.sx, spec.sy, spec.sw, spec.sh, 0, 0, spec.sw, spec.sh);
  }

  function refreshAllSpriteCanvases() {
    document.querySelectorAll('canvas.sprite-crop').forEach(paintSpriteCanvas);
  }

  // =========================================================
  // 4. AUDIO ENGINE (All 5 assets/sounds files)
  // =========================================================
  const AudioCtrl = (() => {
    const bgMusic = new Audio('assets/sounds/bgSound.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.36;

    const engineLoop = new Audio('assets/sounds/CarRunning.mp3');
    engineLoop.loop = true;
    engineLoop.volume = 0.25;

    const hornPool = Array.from({ length: 2 }, () => new Audio('assets/sounds/carhorn.wav'));
    const passPool = Array.from({ length: 3 }, () => new Audio('assets/sounds/CarPassedSound.mp3'));
    const crashSfx = new Audio('assets/sounds/car_Crash.mp3');

    let unlocked = false;
    let lastHornAt = 0;
    let lastPassAt = 0;
    let hornIdx = 0;
    let passIdx = 0;

    function unlock() {
      if (unlocked) return;
      unlocked = true;
      syncMusic();
    }

    function syncMusic() {
      if (!unlocked) return;
      if (save.musicOn) {
        if (bgMusic.paused) bgMusic.play().catch(() => {});
      } else {
        bgMusic.pause();
      }
    }

    function setDriving(active, speedFactor = 1) {
      if (!unlocked || !active || !save.soundOn) {
        engineLoop.pause();
        return;
      }
      engineLoop.playbackRate = Math.max(0.8, Math.min(1.55, speedFactor));
      if (engineLoop.paused) engineLoop.play().catch(() => {});
    }

    function playHorn(force = false) {
      if (!save.soundOn) return;
      const now = performance.now();
      if (!force && now - lastHornAt < 2400) return;
      lastHornAt = now;
      const s = hornPool[hornIdx++ % hornPool.length];
      s.currentTime = 0;
      s.volume = 0.65;
      s.play().catch(() => {});
    }

    function playPass() {
      if (!save.soundOn) return;
      const now = performance.now();
      if (now - lastPassAt < 220) return;
      lastPassAt = now;
      const s = passPool[passIdx++ % passPool.length];
      s.currentTime = 0;
      s.volume = 0.45;
      s.play().catch(() => {});
    }

    function playCrash() {
      engineLoop.pause();
      if (!save.soundOn) return;
      crashSfx.currentTime = 0;
      crashSfx.volume = 0.85;
      crashSfx.play().catch(() => {});
    }

    return { unlock, syncMusic, setDriving, playHorn, playPass, playCrash };
  })();

  // =========================================================
  // 5. UI HELPERS & NAVIGATION
  // =========================================================
  const $ = id => document.getElementById(id);
  let toastTimer = null;

  function showToast(msg) {
    const el = $('toastBanner');
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2000);
  }

  function getCarById(id) {
    return CAR_DATABASE.find(c => c.id === id) || CAR_DATABASE[1];
  }

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    if (screenId) $(screenId).classList.add('active');
  }

  function openModal(id) {
    $(id).classList.add('active');
    refreshAllSpriteCanvases();
  }

  function closeModal(id) {
    $(id).classList.remove('active');
  }

  function updateToggleVisuals() {
    const pairs = [
      { on: save.soundOn, icon: 'pauseSoundIcon', canvas: 'pauseSoundCanvas', label: 'pauseSoundLabel', onImg: 'assets/images/audio-speaker-on.png', offImg: 'assets/images/audio-speaker-off.png' },
      { on: save.musicOn, icon: 'pauseMusicIcon', canvas: 'pauseMusicCanvas', label: 'pauseMusicLabel', onImg: 'assets/images/MusicOn.png', offImg: 'assets/images/MusicOff.png' },
      { on: save.soundOn, icon: 'setSoundIcon',   canvas: 'setSoundCanvas',   label: 'setSoundLabel',   onImg: 'assets/images/audio-speaker-on.png', offImg: 'assets/images/audio-speaker-off.png' },
      { on: save.musicOn, icon: 'setMusicIcon',   canvas: 'setMusicCanvas',   label: 'setMusicLabel',   onImg: 'assets/images/MusicOn.png', offImg: 'assets/images/MusicOff.png' }
    ];
    pairs.forEach(p => {
      $(p.icon).src = p.on ? p.onImg : p.offImg;
      $(p.label).textContent = p.on ? 'ON' : 'OFF';
      const c = $(p.canvas);
      c.dataset.sprite = p.on ? 'btn_green' : 'btn_red';
      paintSpriteCanvas(c);
    });
  }

  function syncAllProfileUI() {
    const car = getCarById(save.currentCarId);
    $('menuCoinText').textContent = save.coins;
    $('hudCoinText').textContent = save.coins;
    $('menuHighKmText').textContent = save.highKm.toFixed(2) + ' KM';

    $('sideCarName').textContent = car.name;
    $('sideRoadName').textContent = HIGHWAY_ROAD.fullName;
    $('sideHighKm').textContent = save.highKm.toFixed(2) + ' KM';
    $('sideCoins').textContent = save.coins;
    updateToggleVisuals();
  }

  // =========================================================
  // 6. HTML5 GAMEPLAY ENGINE (Canvas 540x960)
  // =========================================================
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = 540;
  const H = 960;

  const game = {
    mode: 'Menu', // 'Menu' | 'Waiting' | 'Playing' | 'Paused' | 'Accident' | 'GameOver'
    roadScroll: 0,
    roadSpeed: CONSTANTS.INIT_ROADSPEED,
    enemySpeed: CONSTANTS.INIT_ENEMYSPEED,
    baseRoadSpeed: CONSTANTS.INIT_ROADSPEED,
    baseEnemySpeed: CONSTANTS.INIT_ENEMYSPEED,
    totalKm: 0,
    nextCoinKm: 1,
    nextPickupKm: 0.08,
    runCoinsEarned: 0,
    carsPassed: 0,

    playerLane: 1,
    playerPrevLane: 1,
    playerX: 0,
    playerY: H * 0.77,
    playerTilt: 0,
    laneLerpT: 1,
    laneStartX: 0,
    playerSpin: 0,
    playerScale: 1,
    invulnTimer: 0,

    flyOverCount: 0,
    flyOverTimer: 0,
    flyOverActive: false,

    spawnTimer: 0.9,
    spawnMinTime: 1.4,
    spawnMaxTime: 2.35,
    accidentTimer: 0,

    enemies: [],
    pickups: [],
    particles: []
  };

  function getLaneX(laneIdx) {
    return HIGHWAY_ROAD.lanes[laneIdx] * W;
  }

  function syncPowerHud() {
    const fBtn = $('flyOverBtn');
    $('flyOverCount').textContent = game.flyOverCount;
    fBtn.classList.toggle('empty', game.flyOverCount <= 0);

    $('flyOverTimerWrap').classList.toggle('active', game.flyOverActive);
    if (game.flyOverActive) {
      const pct = Math.max(0, (game.flyOverTimer / CONSTANTS.FLYOVER_DURATION) * 100);
      $('flyOverTimerFill').style.width = pct + '%';
      $('flyOverTimerTxt').textContent = Math.ceil(game.flyOverTimer);
    }
  }

  function enterGameScene(autoStart = false) {
    game.totalKm = 0;
    game.nextCoinKm = 1;
    game.nextPickupKm = 0.08;
    game.runCoinsEarned = 0;
    game.carsPassed = 0;

    game.baseRoadSpeed = CONSTANTS.INIT_ROADSPEED;
    game.baseEnemySpeed = CONSTANTS.INIT_ENEMYSPEED;
    game.roadSpeed = game.baseRoadSpeed;
    game.enemySpeed = game.baseEnemySpeed;

    game.playerLane = 1;
    game.playerPrevLane = 1;
    game.playerX = getLaneX(1);
    game.laneStartX = game.playerX;
    game.laneLerpT = 1;
    game.playerY = H * 0.77;
    game.playerTilt = 0;
    game.playerSpin = 0;
    game.playerScale = 1;
    game.invulnTimer = 0;

    game.flyOverCount = 0;
    game.flyOverTimer = 0;
    game.flyOverActive = false;

    game.enemies = [];
    game.pickups = [];
    game.particles = [];
    game.spawnTimer = 0.9;
    game.spawnMinTime = 1.4;
    game.spawnMaxTime = 2.35;

    closeModal('pauseModal');
    closeModal('gameOverModal');
    showScreen('hudScreen');

    $('hudKmText').textContent = '0.00 KM';
    $('hudCoinText').textContent = save.coins;
    $('hudRoadLabel').textContent = HIGHWAY_ROAD.fullName;
    $('hudSpeedLabel').textContent = 'SPD ' + game.roadSpeed.toFixed(1);
    syncPowerHud();

    if (autoStart) {
      startPlaying();
    } else {
      game.mode = 'Waiting';
      $('tapToStartOverlay').classList.add('active');
      $('touchSteerZones').classList.remove('active');
      AudioCtrl.setDriving(false);
    }
  }

  function startPlaying() {
    AudioCtrl.unlock();
    game.mode = 'Playing';
    $('tapToStartOverlay').classList.remove('active');
    $('touchSteerZones').classList.add('active');
    AudioCtrl.setDriving(true, 1.0);
  }

  function pauseGameplay() {
    if (game.mode !== 'Playing') return;
    game.mode = 'Paused';
    $('touchSteerZones').classList.remove('active');
    AudioCtrl.setDriving(false);
    updateToggleVisuals();
    openModal('pauseModal');
  }

  function resumeGameplay() {
    if (game.mode !== 'Paused') return;
    closeModal('pauseModal');
    game.mode = 'Playing';
    $('touchSteerZones').classList.add('active');
    AudioCtrl.setDriving(true, game.roadSpeed / CONSTANTS.INIT_ROADSPEED);
  }

  function returnToMenu() {
    game.mode = 'Menu';
    game.enemies = [];
    game.pickups = [];
    game.particles = [];
    game.flyOverActive = false;
    closeModal('pauseModal');
    closeModal('gameOverModal');
    AudioCtrl.setDriving(false);
    syncAllProfileUI();
    showScreen('menuScreen');
  }

  function steerPlayer(dir) {
    if (game.mode !== 'Playing') return;
    const target = game.playerLane + dir;
    if (target < 0 || target > 3) return;
    game.playerPrevLane = game.playerLane;
    game.playerLane = target;
    game.laneStartX = game.playerX;
    game.laneLerpT = 0;

    const zoneEl = $(dir < 0 ? 'steerLeftZone' : 'steerRightZone');
    zoneEl.classList.add('flash');
    setTimeout(() => zoneEl.classList.remove('flash'), 120);
  }

  function activateFlyOver() {
    if (game.mode !== 'Playing' || game.flyOverActive || game.flyOverCount <= 0) return;
    game.flyOverCount--;
    game.flyOverActive = true;
    game.flyOverTimer = CONSTANTS.FLYOVER_DURATION;
    AudioCtrl.playHorn(true);
    showToast('FLY OVER ENGAGED (5s)');
    syncPowerHud();
  }

  function updateDifficulty() {
    const km = game.totalKm;
    const stage = DIFFICULTY_STAGES.find(s => km < s.km);
    if (stage) {
      game.spawnMaxTime = stage.spawnMax;
      game.baseRoadSpeed = stage.roadSpeed;
      game.baseEnemySpeed = stage.enemySpeed;
    } else {
      game.spawnMinTime = CONSTANTS.MIN_SPAWN_TIME;
      game.spawnMaxTime = Math.max(1.35, 1.65 - (km - 8) * 0.04);
      game.baseRoadSpeed = Math.min(CONSTANTS.MAX_ROADSPEED, 12.0 + Math.floor((km - 8) / 1.5) * CONSTANTS.ROADSPEED_INC);
      game.baseEnemySpeed = Math.min(CONSTANTS.MAX_ENEMYSPEED, 9.6 + Math.floor((km - 8) / 1.5) * CONSTANTS.ENEMYSPEED_INC);
    }
  }

  function spawnEnemyWave() {
    const count = 1 + Math.floor(Math.random() * 3);
    const lanes = [0, 1, 2, 3];
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }
    const chosen = lanes.slice(0, count);

    chosen.forEach((laneIdx, idx) => {
      const yOffset = -110 - idx * (95 + Math.random() * 115);
      const tooClose = game.enemies.some(e => e.lane === laneIdx && Math.abs(e.y - yOffset) < 175);
      if (tooClose) return;

      const template = ENEMY_CARS[Math.floor(Math.random() * ENEMY_CARS.length)];
      game.enemies.push({
        lane: laneIdx,
        x: getLaneX(laneIdx),
        y: yOffset,
        vx: 0,
        vy: 0,
        rot: 0,
        vrot: 0,
        imgSrc: template.img,
        name: template.name,
        passed: false,
        crashed: false
      });
    });
  }

  function spawnPickup() {
    const laneIdx = Math.floor(Math.random() * 4);
    game.pickups.push({
      lane: laneIdx,
      x: getLaneX(laneIdx),
      y: -90,
      pulse: 0
    });
  }

  function triggerAccident(hitEnemy) {
    game.mode = 'Accident';
    game.accidentTimer = CONSTANTS.ACCIDENT_DURATION;
    $('touchSteerZones').classList.remove('active');
    AudioCtrl.playCrash();

    if (hitEnemy) {
      hitEnemy.crashed = true;
      hitEnemy.vy = -120;
      hitEnemy.vx = (hitEnemy.x >= game.playerX ? 1 : -1) * 75;
      hitEnemy.vrot = 6.5;
    }

    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 240;
      game.particles.push({
        x: game.playerX,
        y: game.playerY - 22,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.7 + Math.random() * 0.4,
        maxLife: 1.1,
        size: 4 + Math.random() * 5,
        color: i % 2 === 0 ? '#ff6a1a' : '#ffe14d'
      });
    }
  }

  function finishGameOver() {
    game.mode = 'GameOver';
    save.highKm = Math.max(save.highKm, game.totalKm);
    persistSave();
    syncAllProfileUI();

    $('goTotalKm').textContent = game.totalKm.toFixed(2) + ' KM';
    $('goHighKm').textContent = save.highKm.toFixed(2) + ' KM';
    $('goCoinsEarned').textContent = '+' + game.runCoinsEarned;
    $('goCarsPassed').textContent = game.carsPassed;
    openModal('gameOverModal');
  }

  // =========================================================
  // 7. MAIN UPDATE & RENDER LOOP
  // =========================================================
  let lastTs = performance.now();

  function update(dt) {
    if (game.mode === 'Menu') {
      game.roadScroll += 240 * dt;
      return;
    }

    if (game.mode === 'Waiting' || game.mode === 'Paused' || game.mode === 'GameOver') {
      return;
    }

    if (game.mode === 'Accident') {
      game.accidentTimer -= dt;
      const slowDt = dt * 0.35;
      game.roadScroll += game.roadSpeed * 44 * slowDt;
      game.playerSpin += 7.5 * slowDt;
      game.playerY += 120 * slowDt;
      game.enemies.forEach(e => {
        if (e.crashed) {
          e.x += e.vx * slowDt;
          e.y += e.vy * slowDt;
          e.rot += e.vrot * slowDt;
        }
      });
      updateParticles(dt);
      if (game.accidentTimer <= 0) {
        finishGameOver();
      }
      return;
    }

    // FlyOver timer
    if (game.flyOverActive) {
      game.flyOverTimer -= dt;
      if (game.flyOverTimer <= 0) {
        game.flyOverActive = false;
        game.flyOverTimer = 0;
        game.invulnTimer = 0.65;
      }
    }
    if (game.invulnTimer > 0) game.invulnTimer = Math.max(0, game.invulnTimer - dt);

    updateDifficulty();

    let effRoad = game.baseRoadSpeed;
    let effEnemy = game.baseEnemySpeed;
    if (game.flyOverActive) {
      effRoad += CONSTANTS.ON_FLYOVER_ROADSPEED;
      effEnemy += CONSTANTS.ON_FLYOVER_ENEMYSPEED;
    }
    game.roadSpeed = effRoad;
    game.enemySpeed = effEnemy;

    // Distance & Coins
    game.totalKm += game.roadSpeed * dt * CONSTANTS.KM_MULTIPLY;
    if (game.totalKm > save.highKm) {
      save.highKm = game.totalKm;
    }
    if (game.totalKm >= game.nextCoinKm) {
      save.coins += CONSTANTS.COIN_PER_KM;
      game.runCoinsEarned += CONSTANTS.COIN_PER_KM;
      game.nextCoinKm += 1;
      persistSave();
      $('hudCoinText').textContent = save.coins;
      showToast(`+${CONSTANTS.COIN_PER_KM} COINS (${Math.floor(game.totalKm)} KM)`);
    }

    // Spawn FlyOver pickups only
    if (game.totalKm >= game.nextPickupKm) {
      spawnPickup();
      game.nextPickupKm += 0.28;
    }

    // Scroll Road
    game.roadScroll += game.roadSpeed * 56 * dt;

    // Smooth Player Lane Tween (OutQuad 0.15s + ±15deg tilt)
    const targetX = getLaneX(game.playerLane);
    if (game.laneLerpT < 1) {
      game.laneLerpT = Math.min(1, game.laneLerpT + dt / 0.15);
      const ease = 1 - (1 - game.laneLerpT) * (1 - game.laneLerpT);
      game.playerX = game.laneStartX + (targetX - game.laneStartX) * ease;
      const dir = game.playerLane > game.playerPrevLane ? 1 : -1;
      game.playerTilt = Math.sin(game.laneLerpT * Math.PI) * (15 * Math.PI / 180) * dir;
    } else {
      game.playerX = targetX;
      game.playerTilt = 0;
    }

    const targetScale = game.flyOverActive ? 1.24 : 1.0;
    game.playerScale += (targetScale - game.playerScale) * Math.min(1, dt * 10);

    if (game.flyOverActive && Math.random() < 0.7) {
      game.particles.push({
        x: game.playerX + (Math.random() - 0.5) * 44,
        y: game.playerY + 46,
        vx: (Math.random() - 0.5) * 20,
        vy: 340,
        life: 0.35,
        maxLife: 0.35,
        size: 4,
        color: '#14e8ff'
      });
    }

    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnEnemyWave();
      game.spawnTimer = game.spawnMinTime + Math.random() * (game.spawnMaxTime - game.spawnMinTime);
    }

    const carW = W * HIGHWAY_ROAD.carScale;
    const carH = carW * 2.0;

    // Move Pickups & Check Collection
    for (let i = game.pickups.length - 1; i >= 0; i--) {
      const p = game.pickups[i];
      p.x = getLaneX(p.lane);
      p.y += game.roadSpeed * 56 * dt;
      p.pulse += dt * 5;

      const dx = Math.abs(p.x - game.playerX);
      const dy = Math.abs(p.y - game.playerY);
      if (dx < carW * 0.85 && dy < carH * 0.65) {
        game.flyOverCount++;
        showToast('COLLECTED FLY OVER!');
        AudioCtrl.playPass();
        game.pickups.splice(i, 1);
        continue;
      }
      if (p.y > H + 100) game.pickups.splice(i, 1);
    }

    // Move Enemies, Check Horn Trigger, Overtake Bonus, & Collision
    const hitW = carW * 0.66;
    const hitH = carH * 0.76;

    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const e = game.enemies[i];
      e.x = getLaneX(e.lane);
      e.y += game.enemySpeed * 56 * dt;

      if (e.lane === game.playerLane && e.y < game.playerY && (game.playerY - e.y) < carH * 2.1) {
        AudioCtrl.playHorn(false);
      }

      if (!e.passed && e.y > game.playerY + carH * 0.6) {
        e.passed = true;
        game.carsPassed++;
        save.coins += CONSTANTS.PASS_COIN_BONUS;
        game.runCoinsEarned += CONSTANTS.PASS_COIN_BONUS;
        $('hudCoinText').textContent = save.coins;
        AudioCtrl.playPass();
      }

      if (!game.flyOverActive && game.invulnTimer <= 0) {
        if (Math.abs(e.x - game.playerX) < hitW && Math.abs(e.y - game.playerY) < hitH) {
          triggerAccident(e);
          break;
        }
      }

      if (e.y > H + 140) game.enemies.splice(i, 1);
    }

    updateParticles(dt);

    $('hudKmText').textContent = game.totalKm.toFixed(2) + ' KM';
    $('hudSpeedLabel').textContent = 'SPD ' + game.roadSpeed.toFixed(1);
    syncPowerHud();
    AudioCtrl.setDriving(true, game.roadSpeed / CONSTANTS.INIT_ROADSPEED);
  }

  function updateParticles(dt) {
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) game.particles.splice(i, 1);
    }
  }

  function getCachedImg(src) {
    if (loadedImages.has(src)) return loadedImages.get(src);
    const im = new Image();
    im.src = src;
    loadedImages.set(src, im);
    return im;
  }

  function drawRoad() {
    const img = getCachedImg(HIGHWAY_ROAD.src);
    if (!img.complete || !img.naturalWidth) {
      ctx.fillStyle = '#252930';
      ctx.fillRect(0, 0, W, H);
      return;
    }
    const tileH = Math.round(W * (img.naturalHeight / img.naturalWidth));
    const offset = ((game.roadScroll % tileH) + tileH) % tileH;
    for (let y = offset - tileH; y < H; y += tileH - 1) {
      ctx.drawImage(img, 0, y, W, tileH);
    }
  }

  function drawPickup(p) {
    const spec = SPRITE_SHEETS.flyover_pickup;
    const img = getCachedImg(spec.src);
    if (!img.naturalWidth) return;
    const scale = 1 + Math.sin(p.pulse) * 0.08;
    const size = W * HIGHWAY_ROAD.carScale * 1.1 * scale;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.shadowColor = '#14e8ff';
    ctx.shadowBlur = 18;
    const aspect = spec.sw / spec.sh;
    const dw = size;
    const dh = size / aspect;
    ctx.drawImage(img, spec.sx, spec.sy, spec.sw, spec.sh, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  function drawCar(imgSrc, x, y, w, h, rot, opts = {}) {
    const img = getCachedImg(imgSrc);
    if (!img.naturalWidth) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;

    ctx.fillStyle = opts.shadowColor || 'rgba(0,0,0,0.42)';
    const shOffY = opts.elevated ? 26 : 8;
    ctx.beginPath();
    ctx.ellipse(0, shOffY, w * 0.42, h * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();

    if (opts.glow) {
      ctx.shadowColor = opts.glow;
      ctx.shadowBlur = 22;
    }
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawRoad();

    if (game.mode === 'Menu') {
      const car = getCarById(save.currentCarId);
      const cw = W * HIGHWAY_ROAD.carScale;
      const ch = cw * 2.0;
      drawCar(car.img, getLaneX(1), H * 0.67, cw, ch, 0);
      return;
    }

    const carW = W * HIGHWAY_ROAD.carScale;
    const carH = carW * 2.0;

    game.pickups.forEach(p => drawPickup(p));
    game.enemies.forEach(e => drawCar(e.imgSrc, e.x, e.y, carW, carH, e.rot));

    const playerCar = getCarById(save.currentCarId);
    const pw = carW * game.playerScale;
    const ph = carH * game.playerScale;
    const blinkAlpha = (game.invulnTimer > 0 && Math.floor(game.invulnTimer * 16) % 2 === 0) ? 0.45 : 1;
    drawCar(playerCar.img, game.playerX, game.playerY, pw, ph, game.playerTilt + game.playerSpin, {
      elevated: game.flyOverActive,
      alpha: blinkAlpha,
      glow: game.flyOverActive ? '#14e8ff' : null
    });

    game.particles.forEach(pt => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // =========================================================
  // 8. EVENT WIRING (Buttons, Touch, Keyboard)
  // =========================================================
  function bindUIEvents() {
    $('splashScreen').addEventListener('click', () => {
      AudioCtrl.unlock();
      showScreen('menuScreen');
    });

    $('menuPlayBtn').addEventListener('click', () => {
      AudioCtrl.unlock();
      enterGameScene(false);
    });

    $('menuGearBtn').addEventListener('click', () => {
      AudioCtrl.unlock();
      updateToggleVisuals();
      openModal('settingsModal');
    });

    $('tapToStartOverlay').addEventListener('click', startPlaying);
    $('hudPauseBtn').addEventListener('click', pauseGameplay);
    $('flyOverBtn').addEventListener('click', activateFlyOver);

    const bindSteerZone = (el, dir) => {
      el.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        steerPlayer(dir);
      });
    };
    bindSteerZone($('steerLeftZone'), -1);
    bindSteerZone($('steerRightZone'), 1);

    $('resumeGameBtn').addEventListener('click', resumeGameplay);
    $('pauseMenuBtn').addEventListener('click', returnToMenu);
    $('restartGameBtn').addEventListener('click', () => enterGameScene(true));
    $('gameOverMenuBtn').addEventListener('click', returnToMenu);

    const toggleSound = () => {
      save.soundOn = !save.soundOn;
      persistSave();
      updateToggleVisuals();
      showToast(save.soundOn ? 'SOUND FX ON' : 'SOUND FX OFF');
    };
    const toggleMusic = () => {
      save.musicOn = !save.musicOn;
      persistSave();
      AudioCtrl.syncMusic();
      updateToggleVisuals();
      showToast(save.musicOn ? 'MUSIC ON' : 'MUSIC OFF');
    };
    $('pauseSoundBtn').addEventListener('click', toggleSound);
    $('setSoundBtn').addEventListener('click', toggleSound);
    $('pauseMusicBtn').addEventListener('click', toggleMusic);
    $('setMusicBtn').addEventListener('click', toggleMusic);

    $('settingsCloseBtn').addEventListener('click', () => closeModal('settingsModal'));
    $('openLicenseBtn').addEventListener('click', () => {
      closeModal('settingsModal');
      openModal('licenseModal');
    });
    $('licenseCloseBtn').addEventListener('click', () => {
      closeModal('licenseModal');
      openModal('settingsModal');
    });
    $('shareGameBtn').addEventListener('click', () => {
      showToast('RACING LEGENDS — LINK COPIED!');
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(() => {});
    });
    $('rateGameBtn').addEventListener('click', () => showToast('THANK YOU FOR RATING 5 STARS!'));
    $('resetSaveBtn').addEventListener('click', () => {
      save = defaultSave();
      persistSave();
      syncAllProfileUI();
      showToast('PROFILE RESET TO DEFAULT');
    });

    window.addEventListener('keydown', e => {
      AudioCtrl.unlock();
      if (e.repeat) return;
      const k = e.key.toLowerCase();

      if (game.mode === 'Waiting' && (k === ' ' || k === 'enter' || k === 'a' || k === 'd' || k === 'arrowleft' || k === 'arrowright')) {
        e.preventDefault();
        startPlaying();
        return;
      }

      if (k === 'a' || k === 'arrowleft') {
        e.preventDefault();
        steerPlayer(-1);
      } else if (k === 'd' || k === 'arrowright') {
        e.preventDefault();
        steerPlayer(1);
      } else if (k === ' ' || k === 'f') {
        if (game.mode === 'Playing') {
          e.preventDefault();
          activateFlyOver();
        }
      } else if (k === 'h') {
        AudioCtrl.playHorn(true);
      } else if (k === 'p' || k === 'escape') {
        if (game.mode === 'Playing') pauseGameplay();
        else if (game.mode === 'Paused') resumeGameplay();
      }
    });
  }

  // =========================================================
  // 9. INITIALIZATION
  // =========================================================
  async function init() {
    syncAllProfileUI();
    bindUIEvents();
    requestAnimationFrame(loop);

    await preloadAllAssets(progress => {
      $('splashBar').style.width = Math.round(progress * 100) + '%';
      if (progress >= 1) $('splashStatus').textContent = 'READY TO RACE!';
    });

    refreshAllSpriteCanvases();

    setTimeout(() => {
      if ($('splashScreen').classList.contains('active')) {
        showScreen('menuScreen');
      }
    }, 250);
  }

  init();
})();
