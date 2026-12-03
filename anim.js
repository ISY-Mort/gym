/* ============================================================
   ДВИЖОК АНИМАЦИИ ТЕХНИКИ

   Один шарнирный скелет на все упражнения. Для каждого
   упражнения заданы две позы — начало и конец движения,
   между ними идёт плавная интерполяция туда-обратно.

   Углы в градусах, абсолютные:
      0  — вверх
     90  — вправо (человек смотрит вправо)
    180  — вниз
    -90  — влево

   Стоя по стойке смирно: torso 0, uArm 180, fArm 180,
   uLeg 180, fLeg 180.

   Поля позы:
     hip   [x, y]  таз в координатах холста 200×200
     torso наклон корпуса (0 — вертикально вверх)
     head  доворот головы относительно корпуса
     uArm  плечо, fArm предплечье — абсолютные углы
     uLeg  бедро, fLeg голень — абсолютные углы
     gear  что в руках: bar | db | rope | handle | machine | none
   ============================================================ */

const RIG = {
  /* ---------- Грудь ---------- */
  benchPress: {
    view: "Вид сбоку, лёжа на скамье",
    bench: "flat",
    a: { hip:[112,128], torso:-90, head:-6, uArm:117, fArm:-21, uLeg:150, fLeg:175, gear:"bar" },
    b: { hip:[112,128], torso:-90, head:-6, uArm:2,   fArm:0,   uLeg:150, fLeg:175, gear:"bar" },
    hint: ["Внизу гриф у нижней части груди, без отбива", "Вверху руки прямые над плечами"]
  },
  dbBench: {
    view: "Вид сбоку, лёжа на скамье",
    bench: "flat",
    a: { hip:[112,128], torso:-90, head:-6, uArm:122, fArm:-30, uLeg:150, fLeg:175, gear:"db" },
    b: { hip:[112,128], torso:-90, head:-6, uArm:2,   fArm:0,   uLeg:150, fLeg:175, gear:"db" },
    hint: ["Внизу гантели у середины груди", "Вверху не стукай их друг о друга"]
  },
  inclineDb: {
    view: "Вид сбоку, наклонная скамья 30°",
    bench: "incline",
    a: { hip:[110,140], torso:-60, head:-8, uArm:140, fArm:-10, uLeg:145, fLeg:178, gear:"db" },
    b: { hip:[110,140], torso:-60, head:-8, uArm:5,   fArm:5,   uLeg:145, fLeg:178, gear:"db" },
    hint: ["Внизу гантели у ключиц", "Наклон 20–30°, не выше"]
  },
  chestPress: {
    view: "Вид сбоку, сидя в тренажёре",
    bench: "seat",
    a: { hip:[86,140], torso:4, head:0, uArm:150, fArm:30, uLeg:92, fLeg:178, gear:"machine" },
    b: { hip:[86,140], torso:4, head:0, uArm:95,  fArm:90, uLeg:92, fLeg:178, gear:"machine" },
    hint: ["Ручки на уровне середины груди", "Локти до конца не распрямляй"]
  },
  pecDeck: {
    view: "Вид спереди, сидя в тренажёре",
    bench: "seatBack",
    front: true,
    a: { hip:[100,130], torso:0, head:0, uArm:95,  fArm:95,  uLeg:0, fLeg:0, gear:"machine" },
    b: { hip:[100,130], torso:0, head:0, uArm:125, fArm:-15, uLeg:0, fLeg:0, gear:"machine" },
    hint: ["Локти слегка согнуты и зафиксированы", "В центре пауза 1 секунда"]
  },
  crossover: {
    view: "Вид спереди, стоя",
    bench: "none",
    front: true,
    a: { hip:[100,128], torso:0, head:0, uArm:50,  fArm:65,  uLeg:177, fLeg:179, gear:"rope" },
    b: { hip:[100,128], torso:4, head:0, uArm:160, fArm:160, uLeg:177, fLeg:179, gear:"rope" },
    hint: ["Широкая дуга, как будто обнимаешь дерево", "Локти не разгибаются"]
  },

  /* ---------- Трицепс ---------- */
  pushdown: {
    view: "Вид сбоку, стоя у верхнего блока",
    bench: "cableTop",
    a: { hip:[100,120], torso:10, head:0, uArm:170, fArm:30,  uLeg:179, fLeg:180, gear:"rope" },
    b: { hip:[100,120], torso:10, head:0, uArm:170, fArm:175, uLeg:179, fLeg:180, gear:"rope" },
    hint: ["Локти прижаты и неподвижны", "Внизу разведи канат"]
  },
  overheadTri: {
    view: "Вид сбоку, спиной к блоку",
    bench: "cableTopBack",
    a: { hip:[100,122], torso:20, head:-6, uArm:20, fArm:-160, uLeg:179, fLeg:180, gear:"rope" },
    b: { hip:[100,122], torso:20, head:-6, uArm:20, fArm:30,   uLeg:179, fLeg:180, gear:"rope" },
    hint: ["Локти смотрят вперёд и не разъезжаются", "Растяжение трицепса за головой"]
  },

  /* ---------- Плечи ---------- */
  lateralRaise: {
    view: "Вид спереди, стоя",
    bench: "none",
    front: true,
    a: { hip:[100,120], torso:0, head:0, uArm:170, fArm:172, uLeg:178, fLeg:180, gear:"db" },
    b: { hip:[100,120], torso:0, head:0, uArm:95,  fArm:93,  uLeg:178, fLeg:180, gear:"db" },
    hint: ["Веди локтем, не кистью", "Выше уровня плеч не поднимай"]
  },
  lateralCable: {
    view: "Вид спереди, у нижнего блока",
    bench: "cableBottom",
    front: true,
    a: { hip:[100,120], torso:0, head:0, uArm:172, fArm:174, uLeg:178, fLeg:180, gear:"handle" },
    b: { hip:[100,120], torso:0, head:0, uArm:95,  fArm:93,  uLeg:178, fLeg:180, gear:"handle" },
    hint: ["Трос проходит перед телом", "Нагрузка держится и в нижней точке"]
  },
  shoulderPress: {
    view: "Вид спереди, сидя",
    bench: "seatBack",
    front: true,
    a: { hip:[100,132], torso:0, head:0, uArm:125, fArm:25, uLeg:0, fLeg:0, gear:"db" },
    b: { hip:[100,132], torso:0, head:0, uArm:10,  fArm:5,  uLeg:0, fLeg:0, gear:"db" },
    hint: ["Внизу гантели на уровне ушей", "Поясницу не прогибай"]
  },
  facePull: {
    view: "Вид спереди, у верхнего блока",
    bench: "cableTopFront",
    front: true,
    a: { hip:[100,124], torso:0, head:0, uArm:60, fArm:55,  uLeg:178, fLeg:180, gear:"rope" },
    b: { hip:[100,124], torso:0, head:0, uArm:95, fArm:-40, uLeg:178, fLeg:180, gear:"rope" },
    hint: ["Локти идут в стороны, а не вниз", "В конце разведи кисти"]
  },
  reverseFly: {
    view: "Вид со спины, сидя лицом к спинке",
    bench: "seatBack",
    front: true,
    a: { hip:[100,130], torso:0, head:0, uArm:140, fArm:50, uLeg:0, fLeg:0, gear:"machine" },
    b: { hip:[100,130], torso:0, head:0, uArm:95,  fArm:95, uLeg:0, fLeg:0, gear:"machine" },
    hint: ["Разводи до линии плеч, не дальше", "Лопатки сильно не своди"]
  },
  extRotation: {
    view: "Вид спереди, локоть прижат к боку",
    bench: "cableSide",
    front: true,
    a: { hip:[100,124], torso:0, head:0, uArm:175, fArm:-100, uLeg:178, fLeg:180, gear:"handle" },
    b: { hip:[100,124], torso:0, head:0, uArm:175, fArm:80,   uLeg:178, fLeg:180, gear:"handle" },
    hint: ["Локоть прижат к боку и не двигается", "Вес минимальный"]
  },

  /* ---------- Спина ---------- */
  pullup: {
    view: "Вид сбоку, гравитрон",
    bench: "barTop",
    a: { hip:[100,112], torso:0, head:0, uArm:0,  fArm:0,   uLeg:195, fLeg:215, gear:"bar" },
    b: { hip:[100,100], torso:5, head:0, uArm:39, fArm:-37, uLeg:195, fLeg:215, gear:"bar" },
    hint: ["Сначала опусти плечи, потом тяни локтями", "Вверху подбородок над перекладиной"]
  },
  barbellRow: {
    view: "Вид сбоку, наклон 45–50°",
    bench: "none",
    a: { hip:[108,122], torso:50, head:-14, uArm:180, fArm:180, uLeg:185, fLeg:180, gear:"bar" },
    b: { hip:[108,122], torso:50, head:-14, uArm:165, fArm:-67, uLeg:185, fLeg:180, gear:"bar" },
    hint: ["Гриф к низу живота, локти назад", "Спина прямая всё время"]
  },
  latPulldown: {
    view: "Вид сбоку, сидя у блока",
    bench: "seatPulldown",
    a: { hip:[96,136], torso:-12, head:4, uArm:5,  fArm:5,   uLeg:95, fLeg:178, gear:"bar" },
    b: { hip:[96,136], torso:-14, head:4, uArm:35, fArm:200, uLeg:95, fLeg:178, gear:"bar" },
    hint: ["Тяни локтями вниз к бокам", "Отклон назад не больше 15°"]
  },
  seatedRow: {
    view: "Вид сбоку, сидя",
    bench: "seatRow",
    a: { hip:[86,136], torso:8,  head:0, uArm:100, fArm:95, uLeg:93, fLeg:178, gear:"handle" },
    b: { hip:[86,136], torso:-2, head:0, uArm:190, fArm:85, uLeg:93, fLeg:178, gear:"handle" },
    hint: ["Локти назад вдоль корпуса", "Корпус неподвижен"]
  },
  pullover: {
    view: "Вид сбоку, стоя у верхнего блока",
    bench: "cableTop",
    a: { hip:[100,122], torso:20, head:-4, uArm:35,  fArm:35,  uLeg:179, fLeg:180, gear:"rope" },
    b: { hip:[100,122], torso:22, head:-4, uArm:165, fArm:165, uLeg:179, fLeg:180, gear:"rope" },
    hint: ["Локти почти прямые и не сгибаются", "Тяни широчайшими к бёдрам"]
  },
  backExt: {
    view: "Вид сбоку, гиперэкстензия",
    bench: "hyper",
    a: { hip:[112,116], torso:135, head:12, uArm:150, fArm:150, uLeg:255, fLeg:250, gear:"none" },
    b: { hip:[112,116], torso:95,  head:4,  uArm:150, fArm:150, uLeg:255, fLeg:250, gear:"none" },
    hint: ["Вниз до 45°, спина прямая", "Выше линии тела не прогибайся"]
  },

  /* ---------- Бицепс ---------- */
  barbellCurl: {
    view: "Вид сбоку, стоя",
    bench: "none",
    a: { hip:[100,122], torso:0, head:0, uArm:178, fArm:178, uLeg:179, fLeg:180, gear:"bar" },
    b: { hip:[100,122], torso:0, head:0, uArm:178, fArm:42,  uLeg:179, fLeg:180, gear:"bar" },
    hint: ["Локти прижаты и неподвижны", "Корпусом не забрасывай"]
  },
  hammerCurl: {
    view: "Вид сбоку, стоя",
    bench: "none",
    a: { hip:[100,122], torso:0, head:0, uArm:178, fArm:178, uLeg:179, fLeg:180, gear:"db" },
    b: { hip:[100,122], torso:0, head:0, uArm:178, fArm:42,  uLeg:179, fLeg:180, gear:"db" },
    hint: ["Ладони смотрят друг на друга", "Кисть не разворачивается"]
  },
  preacherCurl: {
    view: "Вид сбоку, скамья Скотта",
    bench: "preacher",
    a: { hip:[86,142], torso:25, head:-4, uArm:145, fArm:150, uLeg:95, fLeg:178, gear:"bar" },
    b: { hip:[86,142], torso:25, head:-4, uArm:145, fArm:60,  uLeg:95, fLeg:178, gear:"bar" },
    hint: ["Плечи лежат на подушке", "Внизу руки полностью не распрямляй"]
  },

  /* ---------- Пресс ---------- */
  kneeRaise: {
    view: "Вид сбоку, в висе",
    bench: "barTop",
    a: { hip:[100,120], torso:0,  head:0, uArm:0, fArm:0, uLeg:180, fLeg:180, gear:"bar" },
    b: { hip:[100,120], torso:6,  head:0, uArm:0, fArm:0, uLeg:75,  fLeg:135, gear:"bar" },
    hint: ["Поднимай животом, подкручивая таз", "Колени выше уровня таза"]
  },
  cableCrunch: {
    view: "Вид сбоку, на коленях у блока",
    bench: "cableTopKneel",
    a: { hip:[100,140], torso:10, head:-4,  uArm:0,  fArm:-15, uLeg:200, fLeg:270, gear:"rope" },
    b: { hip:[100,140], torso:65, head:-18, uArm:10, fArm:-5,  uLeg:200, fLeg:270, gear:"rope" },
    hint: ["Скругляй корпус животом", "Таз остаётся неподвижным"]
  }
};

/* ---------- Отрисовка ---------- */

function rad(d) { return (d - 90) * Math.PI / 180; }
function pt(x, y, ang, len) { const r = rad(ang); return [x + Math.cos(r) * len, y + Math.sin(r) * len]; }
function lerp(a, b, t) { return a + (b - a) * t; }
function lerpPose(a, b, t) {
  const o = {};
  for (const k of ["torso", "head", "uArm", "fArm", "uLeg", "fLeg"]) o[k] = lerp(a[k], b[k], t);
  o.hip = [lerp(a.hip[0], b.hip[0], t), lerp(a.hip[1], b.hip[1], t)];
  o.gear = a.gear;
  return o;
}

const L = { torso: 40, head: 12, uArm: 24, fArm: 23, uLeg: 26, fLeg: 25 };

function equipment(kind) {
  switch (kind) {
    case "flat":
      return '<rect x="50" y="132" width="104" height="7" rx="3" class="eq"/>' +
             '<rect x="62" y="139" width="6" height="36" class="eq"/><rect x="136" y="139" width="6" height="36" class="eq"/>';
    case "incline":
      return '<path d="M132 168 L58 112 L66 102 L140 158 Z" class="eq"/>' +
             '<rect x="126" y="162" width="6" height="22" class="eq"/><rect x="62" y="110" width="6" height="74" class="eq"/>';
    case "seat":
      return '<rect x="62" y="146" width="56" height="7" rx="3" class="eq"/>' +
             '<rect x="56" y="100" width="7" height="48" rx="3" class="eq"/><rect x="84" y="153" width="7" height="28" class="eq"/>';
    case "seatBack":
      return '<rect x="74" y="150" width="52" height="7" rx="3" class="eq"/><rect x="96" y="157" width="8" height="26" class="eq"/>';
    case "seatPulldown":
      return '<rect x="70" y="146" width="56" height="7" rx="3" class="eq"/><rect x="94" y="153" width="7" height="28" class="eq"/>' +
             '<rect x="24" y="14" width="152" height="6" rx="3" class="eq"/>';
    case "seatRow":
      return '<rect x="60" y="146" width="56" height="7" rx="3" class="eq"/><rect x="84" y="153" width="7" height="26" class="eq"/>' +
             '<rect x="150" y="116" width="11" height="56" rx="4" class="eq"/>';
    case "cableTop":
    case "cableTopBack":
    case "cableTopFront":
      return '<rect x="24" y="14" width="152" height="6" rx="3" class="eq"/>';
    case "cableTopKneel":
      return '<rect x="24" y="14" width="152" height="6" rx="3" class="eq"/><rect x="56" y="176" width="92" height="5" rx="2" class="eq"/>';
    case "cableBottom":
      return '<rect x="18" y="166" width="24" height="16" rx="4" class="eq"/>';
    case "cableSide":
      return '<rect x="18" y="104" width="22" height="16" rx="4" class="eq"/>';
    case "barTop":
      return '<rect x="40" y="22" width="120" height="7" rx="3" class="eq"/>';
    case "preacher":
      return '<path d="M78 158 L126 112 L136 120 L88 166 Z" class="eq"/><rect x="58" y="150" width="44" height="7" rx="3" class="eq"/>';
    case "hyper":
      return '<rect x="92" y="112" width="34" height="11" rx="5" class="eq"/><rect x="104" y="123" width="8" height="50" class="eq"/>' +
             '<rect x="60" y="150" width="11" height="16" rx="4" class="eq"/><rect x="64" y="172" width="70" height="6" rx="3" class="eq"/>';
    default: return "";
  }
}

function cableAnchor(kind) {
  switch (kind) {
    case "cableTop": case "cableTopFront": case "cableTopKneel": case "seatPulldown": return [100, 20];
    case "cableTopBack": return [60, 20];
    case "cableBottom": return [30, 166];
    case "cableSide": return [40, 112];
    case "barTop": return null;
    default: return null;
  }
}

function gearSvg(kind, hx, hy) {
  switch (kind) {
    case "bar":
      return '<line x1="' + (hx - 32) + '" y1="' + hy + '" x2="' + (hx + 32) + '" y2="' + hy + '" class="gear"/>' +
             '<circle cx="' + (hx - 28) + '" cy="' + hy + '" r="7.5" class="plate"/>' +
             '<circle cx="' + (hx + 28) + '" cy="' + hy + '" r="7.5" class="plate"/>';
    case "db":
      return '<rect x="' + (hx - 8) + '" y="' + (hy - 3.5) + '" width="16" height="7" rx="3" class="gear2"/>' +
             '<rect x="' + (hx - 12) + '" y="' + (hy - 8) + '" width="6" height="16" rx="2" class="plate"/>' +
             '<rect x="' + (hx + 6) + '" y="' + (hy - 8) + '" width="6" height="16" rx="2" class="plate"/>';
    case "rope":   return '<circle cx="' + hx + '" cy="' + hy + '" r="5" class="plate"/>';
    case "handle": return '<rect x="' + (hx - 6) + '" y="' + (hy - 3) + '" width="12" height="6" rx="3" class="plate"/>';
    case "machine":return '<rect x="' + (hx - 5) + '" y="' + (hy - 7) + '" width="10" height="14" rx="4" class="plate"/>';
    default: return "";
  }
}

function drawPose(p, rig) {
  const [hx, hy] = p.hip;
  const [sx, sy] = pt(hx, hy, p.torso, L.torso);
  const [nx, ny] = pt(sx, sy, p.torso + p.head, L.head);
  const [ex, ey] = pt(sx, sy, p.uArm, L.uArm);
  const [wx, wy] = pt(ex, ey, p.fArm, L.fArm);
  const [kx, ky] = pt(hx, hy, p.uLeg, L.uLeg);
  const [ax, ay] = pt(kx, ky, p.fLeg, L.fLeg);

  const anchor = cableAnchor(rig.bench);
  let cable = "";
  if (anchor) cable += '<line x1="' + anchor[0] + '" y1="' + anchor[1] + '" x2="' + wx + '" y2="' + wy + '" class="cable"/>';
  if (rig.bench === "barTop") cable += '<line x1="' + wx + '" y1="' + wy + '" x2="' + wx + '" y2="29" class="cable"/>';

  const legs = (p.uLeg === 0 && p.fLeg === 0) ? "" :
    '<line x1="' + hx + '" y1="' + hy + '" x2="' + kx + '" y2="' + ky + '" class="limb"/>' +
    '<line x1="' + kx + '" y1="' + ky + '" x2="' + ax + '" y2="' + ay + '" class="limb"/>' +
    '<circle cx="' + kx + '" cy="' + ky + '" r="3" class="joint"/>';

  const mx = 2 * sx;
  const mirror = rig.front
    ? '<line x1="' + sx + '" y1="' + sy + '" x2="' + (mx - ex) + '" y2="' + ey + '" class="limb"/>' +
      '<line x1="' + (mx - ex) + '" y1="' + ey + '" x2="' + (mx - wx) + '" y2="' + wy + '" class="limb"/>' +
      '<circle cx="' + (mx - ex) + '" cy="' + ey + '" r="3" class="joint"/>' +
      (anchor ? '<line x1="' + (2 * 100 - anchor[0]) + '" y1="' + anchor[1] + '" x2="' + (mx - wx) + '" y2="' + wy + '" class="cable"/>' : "") +
      gearSvg(p.gear, mx - wx, wy)
    : "";

  return cable +
    legs +
    '<line x1="' + hx + '" y1="' + hy + '" x2="' + sx + '" y2="' + sy + '" class="trunk"/>' +
    '<circle cx="' + nx + '" cy="' + ny + '" r="9.5" class="head"/>' +
    '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" class="limb"/>' +
    '<line x1="' + ex + '" y1="' + ey + '" x2="' + wx + '" y2="' + wy + '" class="limb"/>' +
    mirror +
    '<circle cx="' + hx + '" cy="' + hy + '" r="3.5" class="joint"/>' +
    '<circle cx="' + sx + '" cy="' + sy + '" r="3.5" class="joint"/>' +
    '<circle cx="' + ex + '" cy="' + ey + '" r="3" class="joint"/>' +
    gearSvg(p.gear, wx, wy);
}

/* Создаёт анимированную схему. Возвращает элемент и функцию остановки. */
function makeAnim(rigKey) {
  const rig = RIG[rigKey];
  const wrap = document.createElement("div");
  wrap.className = "anim";
  if (!rig) { wrap.innerHTML = '<div class="anim-none">Схема пока не нарисована</div>'; return { el: wrap, hints: [], stop: function(){} }; }

  wrap.innerHTML =
    '<svg viewBox="0 0 200 200" class="rigsvg" aria-hidden="true">' +
      '<g class="eqlayer">' + equipment(rig.bench) + '</g>' +
      '<g class="figlayer"></g>' +
    '</svg><div class="anim-view"></div>';

  const fig = wrap.querySelector(".figlayer");
  wrap.querySelector(".anim-view").textContent = rig.view;

  let raf = null, t0 = null, stopped = false;
  const PERIOD = 2800;
  function frame(ts) {
    if (stopped) return;
    if (t0 === null) t0 = ts;
    const phase = ((ts - t0) % PERIOD) / PERIOD;
    let t = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    t = t * t * (3 - 2 * t);
    fig.innerHTML = drawPose(lerpPose(rig.a, rig.b, t), rig);
    raf = requestAnimationFrame(frame);
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) fig.innerHTML = drawPose(lerpPose(rig.a, rig.b, 1), rig);
  else raf = requestAnimationFrame(frame);

  return {
    el: wrap,
    hints: rig.hint || [],
    stop: function () { stopped = true; if (raf) cancelAnimationFrame(raf); }
  };
}
