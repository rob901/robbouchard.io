// Cone Run: the car drives itself, one button swaps sides, one cone ends the run.
// Distances are in the artwork's units (the strip is 290 tall), so it plays the
// same at every screen size.
const HEIGHT = 290;
const LANES = [107, 183];
const ROAD = { top: 66, bottom: 224 };
const START_SPEED = 420;
const SPEED_UP = 18; // added every second
const MIN_SIGHT = 0.6; // speed stops rising when cones are visible for only this long
const SWERVE = 0.15; // seconds to change sides
const BEST_KEY = 'cone-run-best';

type Cone = { x: number; y: number; lane: number; passed: boolean; vx: number; vy: number; spin: number; angle: number };

export function setupConeRun(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const art = root.querySelector<HTMLElement>('.art')!;
  const play = root.querySelector<HTMLButtonElement>('.play')!;
  const quit = root.querySelector<HTMLButtonElement>('.quit')!;
  const status = root.querySelector('.status')!;
  const scoreText = root.querySelector('.score')!;
  const ctx = canvas.getContext('2d')!;
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();
  const [road, orange, cream, ink] = ['--line', '--cone', '--panel', '--ink'].map(color);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  const game = {
    state: 'idle' as 'idle' | 'playing' | 'over',
    lane: 1, y: LANES[1], tilt: 0, speed: START_SPEED,
    cones: [] as Cone[], nextCone: 0, row: 0, rowLane: 0, score: 0, time: 0, distance: 0,
    width: 0, carX: 0, endedAt: 0,
  };
  let scale = 1;
  let frame = 0;
  let last = 0;
  let artShift = 0;

  const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
  const saveBest = (n: number) => { try { localStorage.setItem(BEST_KEY, String(n)); } catch { /* private browsing */ } };

  function setState(state: typeof game.state) {
    game.state = state;
    root.dataset.state = state;
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    scale = (h * dpr) / HEIGHT;
    game.width = canvas.width / scale;
    game.carX = Math.min(200, game.width * 0.17);
  }

  function start() {
    const first = game.state === 'idle';
    setState('playing');
    resize();
    Object.assign(game, { lane: 1, y: LANES[1], tilt: 0, speed: START_SPEED, cones: [], nextCone: 500, row: 0, score: 0, time: 0, distance: 0 });
    // First run: the artwork slides off to the left as the road arrives.
    artShift = first && !calm.matches ? 0 : Infinity;
    if (artShift === Infinity) art.style.visibility = 'hidden';
    status.textContent = matchMedia('(pointer: coarse)').matches ? 'Tap to switch sides.' : 'Press space or click to switch sides.';
    scoreText.textContent = '0';
    play.blur();
    last = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  function finish() {
    setState('over');
    game.endedAt = performance.now();
    const best = readBest();
    const count = `${game.score} ${game.score === 1 ? 'cone' : 'cones'}`;
    if (game.score > best) saveBest(game.score);
    status.textContent = game.score > best ? `You cleared ${count}. That's your best yet!` : `You cleared ${count}. Your best is ${best}.`;
    play.textContent = 'Go again';
  }

  function reset() {
    cancelAnimationFrame(frame);
    setState('idle');
    art.style.transform = art.style.visibility = '';
    status.textContent = scoreText.textContent = '';
    play.textContent = 'Drive it';
  }

  function press() {
    if (game.state === 'playing') game.lane = 1 - game.lane;
    // Short pause so a late tap doesn't skip the result.
    else if (game.state === 'over' && performance.now() - game.endedAt > 500) start();
  }

  function update(dt: number) {
    const playing = game.state === 'playing';
    game.time += dt;
    if (playing) game.speed = Math.min((game.width - game.carX) / MIN_SIGHT, START_SPEED + game.time * SPEED_UP);
    else game.speed *= Math.exp(-dt * 6);
    const step = game.speed * dt;
    game.distance += step;

    const target = LANES[game.lane];
    const move = ((LANES[1] - LANES[0]) / SWERVE) * dt;
    const gap = target - game.y;
    game.y += Math.sign(gap) * Math.min(Math.abs(gap), move);
    game.tilt += ((Math.abs(gap) > 1 ? Math.sign(gap) * 0.3 : 0) - game.tilt) * Math.min(1, dt * 16);

    if (playing && (game.nextCone -= step) <= 0) {
      if (game.row === 0) {
        // Start a new obstacle: one cone, or a row of two or three on one side.
        game.row = Math.random() < 0.6 ? 1 : Math.random() < 0.6 ? 2 : 3;
        game.rowLane = Math.random() < 0.5 ? 0 : 1;
      }
      const lane = game.rowLane;
      game.cones.push({ x: game.width + 40, y: LANES[lane], lane, passed: false, vx: 0, vy: 0, spin: 0, angle: 0 });
      game.row--;
      // Gaps between obstacles are in seconds, so there is always time to swerve.
      const seconds = Math.max(0.38, 0.7 - game.time * 0.008) + Math.random() * 0.3;
      game.nextCone = game.row > 0 ? 52 : seconds * game.speed;
    }

    for (const cone of game.cones) {
      cone.x += cone.vx * dt - step;
      cone.y += cone.vy * dt;
      cone.angle += cone.spin * dt;
      if (!playing || cone.passed) continue;
      const dx = cone.x - game.carX;
      if (Math.abs(dx) < 44 && Math.abs(cone.y - game.y) < 30) {
        Object.assign(cone, { passed: true, vx: 560, vy: cone.lane ? 170 : -170, spin: 13 });
        finish();
        return;
      }
      if (dx < -50) {
        cone.passed = true;
        scoreText.textContent = String(++game.score);
      }
    }
    game.cones = game.cones.filter((c) => c.x > -60 && c.x < game.width + 400);
  }

  function box(x: number, y: number, w: number, h: number, r: number, fill: string) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }

  function drawCone({ x, y, angle }: Cone) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1.35, 1.35);
    ctx.fillStyle = orange;
    ctx.fill(new Path2D('M-3 -16h6l7 24h-20z'));
    ctx.fillStyle = cream;
    ctx.fill(new Path2D('M-5.3 -8h10.6l2 7h-14.6z'));
    box(-14, 8, 28, 4, 1, orange);
    ctx.restore();
  }

  // A black MX-5 from above, facing right.
  function drawCar() {
    ctx.save();
    ctx.translate(game.carX, game.y);
    ctx.rotate(game.tilt);
    for (const x of [-30, 16]) for (const y of [-22, 15]) box(x, y, 17, 7, 2, '#120c08');
    box(-42, -19, 86, 38, 13, ink);
    box(-14, -14, 27, 28, 6, '#8d7a63'); // glass
    box(-9, -13, 15, 26, 4, '#1d130d'); // roof
    box(21, -11, 11, 5, 1, '#120c08'); // hood vents
    box(21, 6, 11, 5, 1, '#120c08');
    box(39, -15, 4, 7, 2, cream); // headlights
    box(39, 8, 4, 7, 2, cream);
    box(-50, -23, 9, 46, 2, '#120c08'); // wing
    box(-51, -25, 12, 3, 1, orange);
    box(-51, 22, 12, 3, 1, orange);
    ctx.restore();
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);
    // The road widens out of the racing line at the end of the artwork.
    const artWidth = (art.firstElementChild!.getBoundingClientRect().width * canvas.height) / canvas.clientHeight / scale;
    const edge = artShift === Infinity ? -200 : artWidth - artShift - 1;
    ctx.fillStyle = road;
    ctx.beginPath();
    ctx.moveTo(edge, 133);
    ctx.bezierCurveTo(edge + 80, 133, edge + 80, ROAD.top, edge + 180, ROAD.top);
    ctx.lineTo(game.width + 200, ROAD.top);
    ctx.lineTo(game.width + 200, ROAD.bottom);
    ctx.lineTo(edge + 180, ROAD.bottom);
    ctx.bezierCurveTo(edge + 80, ROAD.bottom, edge + 80, 161, edge, 161);
    ctx.fill();
    ctx.fillStyle = cream;
    for (let x = -(game.distance % 90); x < game.width; x += 90) if (x > edge + 180) ctx.fillRect(x, 143, 38, 4);
    if (edge < game.carX - 60) drawCar();
    game.cones.forEach(drawCone);
  }

  function tick(now: number) {
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    if (artShift !== Infinity) {
      artShift += 1500 * dt;
      art.style.transform = `translateX(${(-artShift * canvas.clientHeight) / HEIGHT}px)`;
      const artWidth = (art.firstElementChild!.getBoundingClientRect().width * HEIGHT) / canvas.clientHeight;
      if (artShift > artWidth + 200) {
        artShift = Infinity;
        art.style.visibility = 'hidden';
      }
    } else {
      update(dt);
    }
    draw();
    if (game.state === 'playing' || game.speed > 2 || game.cones.some((c) => c.spin && c.x < game.width + 60 && c.y > -40 && c.y < HEIGHT + 40)) {
      frame = requestAnimationFrame(tick);
    }
  }

  play.addEventListener('click', start);
  quit.addEventListener('click', () => { reset(); play.focus(); });
  canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); press(); });
  addEventListener('keydown', (e) => {
    if (game.state === 'idle') return;
    if (e.key === 'Escape') return reset();
    if (![' ', 'ArrowUp', 'ArrowDown'].includes(e.key) || (e.target as Element).closest?.('a, button')) return;
    e.preventDefault();
    if (!e.repeat) press();
  });
  addEventListener('resize', () => { if (game.state !== 'idle') { resize(); draw(); } });
  if (import.meta.env.DEV) (window as any).coneRun = game;
}
