/* ============================================================
   ДВИЖОК АНИМАЦИИ ТЕХНИКИ

   Один шарнирный скелет на все упражнения. Для каждого
   упражнения заданы две позы (начало и конец движения),
   между ними идёт плавная интерполяция туда-обратно.

   Углы в градусах, отсчёт от вертикали вниз по часовой стрелке:
     0   — конечность смотрит строго вниз
     90  — вперёд (вправо на экране)
     180 — вверх
     -90 — назад (влево на экране)

   Поза:
     hip   [x, y]  положение таза в координатах холста 200×200
     torso угол корпуса (0 = вертикально вверх, + наклон вперёд)
     head  доворот головы относительно корпуса
     uArm  плечо (от плечевого сустава)
     fArm  предплечье (от локтя), абсолютный угол
     uLeg  бедро, fLeg голень
     gear  что рисуем в руках: bar | db | rope | handle | machine | none
   ============================================================ */

const RIG = {
  benchPress: {
    view: "Вид сбоку, лёжа на скамье",
    bench: "flat",
    a: { hip:[100,118], torso:92, head:-8, uArm:-85, fArm:-15, uLeg:35, fLeg:150, gear:"bar" },
    b: { hip:[100,118], torso:92, head:-8, uArm:-88, fArm:-88, uLeg:35, fLeg:150, gear:"bar" },
    hint: ["Внизу гриф у нижней части груди", "Вверху руки прямые над плечами"]
  },
  dbBench: {
    view: "Вид сбоку, лёжа на скамье",
    bench: "flat",
    a: { hip:[100,118], torso:92, head:-8, uArm:-80, fArm:-20, uLeg:35, fLeg:150, gear:"db" },
    b: { hip:[100,118], torso:92, head:-8, uArm:-88, fArm:-85, uLeg:35, fLeg:150, gear:"db" },
    hint: ["Внизу гантели у середины груди", "Вверху не стукай их друг о друга"]
  },
  inclineDb: {
    view: "Вид сбоку, наклонная скамья 25°",
    bench: "incline",
    a: { hip:[96,124], torso:68, head:-6, uArm:-70, fArm:-5, uLeg:40, fLeg:150, gear:"db" },
    b: { hip:[96,124], torso:68, head:-6, uArm:-66, fArm:-66, uLeg:40, fLeg:150, gear:"db" },
    hint: ["Внизу гантели у ключиц", "Наклон 20–30°, не выше"]
  },
  chestPress: {
    view: "Вид сбоку, сидя в тренажёре",
    bench: "seat",
    a: { hip:[104,128], torso:8, head:0, uArm:62, fArm:150, uLeg:95, fLeg:4, gear:"machine" },
    b: { hip:[104,128], torso:8, head:0, uArm:80, fArm:84, uLeg:95, fLeg:4, gear:"machine" },
    hint: ["Ручки на уровне середины груди", "Локти до конца не распрямляй"]
  },
  pecDeck: {
    view: "Вид сверху, сидя в тренажёре",
    bench: "seatTop",
    a: { hip:[100,130], torso:0, head:0, uArm:128, fArm:128, uLeg:0, fLeg:0, gear:"machine" },
    b: { hip:[100,130], torso:0, head:0, uArm:74, fArm:74, uLeg:0, fLeg:0, gear:"machine" },
    hint: ["Локти слегка согнуты и зафиксированы", "В центре пауза 1 секунда"]
  },
  crossover: {
    view: "Вид спереди, стоя",
    bench: "none",
    front: true,
    a: { hip:[100,118], torso:6, head:0, uArm:140, fArm:150, uLeg:6, fLeg:0, gear:"rope" },
    b: { hip:[100,118], torso:10, head:0, uArm:72, fArm:66, uLeg:6, fLeg:0, gear:"rope" },
    hint: ["Широкая дуга, как будто обнимаешь дерево", "Локти не разгибаются"]
  },
  pushdown: {
    view: "Вид сбоку, стоя у блока",
    bench: "cableTop",
    a: { hip:[100,116], torso:12, head:0, uArm:10, fArm:84, uLeg:4, fLeg:0, gear:"rope" },
    b: { hip:[100,116], torso:12, head:0, uArm:10, fArm:12, uLeg:4, fLeg:0, gear:"rope" },
    hint: ["Локти прижаты и неподвижны", "Внизу разведи канат"]
  },
  overheadTri: {
    view: "Вид сбоку, спиной к блоку",
    bench: "cableTop",
    a: { hip:[100,116], torso:22, head:0, uArm:155, fArm:92, uLeg:4, fLeg:0, gear:"rope" },
    b: { hip:[100,116], torso:22, head:0, uArm:155, fArm:158, uLeg:4, fLeg:0, gear:"rope" },
    hint: ["Локти смотрят вперёд и не разъезжаются", "Растяжение трицепса за головой"]
  },
  lateralRaise: {
    view: "Вид спереди, стоя",
    bench: "none",
    front: true,
    a: { hip:[100,116], torso:8, head:0, uArm:14, fArm:16, uLeg:5, fLeg:0, gear:"db" },
    b: { hip:[100,116], torso:8, head:0, uArm:88, fArm:92, uLeg:5, fLeg:0, gear:"db" },
    hint: ["Веди локтем, не кистью", "Выше плеч не поднимай"]
  },
  lateralCable: {
    view: "Вид спереди, у нижнего блока",
    bench: "cableBottom",
    front: true,
    a: { hip:[100,116], torso:6, head:0, uArm:10, fArm:12, uLeg:5, fLeg:0, gear:"handle" },
    b: { hip:[100,116], torso:6, head:0, uArm:88, fArm:90, uLeg:5, fLeg:0, gear:"handle" },
    hint: ["Трос перед телом", "Нагрузка держится и внизу"]
  },
  shoulderPress: {
    view: "Вид спереди, сидя",
    bench: "seatBack",
    front: true,
    a: { hip:[100,130], torso:2, head:0, uArm:112, fArm:168, uLeg:0, fLeg:0, gear:"db" },
    b: { hip:[100,130], torso:2, head:0, uArm:164, fArm:172, uLeg:0, fLeg:0, gear:"db" },
    hint: ["Внизу гантели на уровне ушей", "Поясницу не прогибай"]
  },
  facePull: {
    view: "Вид сверху, у верхнего блока",
    bench: "cableTopFront",
    front: true,
    a: { hip:[100,120], torso:0, head:0, uArm:108, fArm:104, uLeg:4, fLeg:0, gear:"rope" },
    b: { hip:[100,120], torso:0, head:0, uArm:72, fArm:132, uLeg:4, fLeg:0, gear:"rope" },
    hint: ["Локти идут в стороны, не вниз", "В конце разведи кисти"]
  },
  reverseFly: {
    view: "Вид сверху, сидя лицом к спинке",
    bench: "seatTopFace",
    a: { hip:[100,128], torso:0, head:0, uArm:66, fArm:66, uLeg:0, fLeg:0, gear:"machine" },
    b: { hip:[100,128], torso:0, head:0, uArm:120, fArm:120, uLeg:0, fLeg:0, gear:"machine" },
    hint: ["Разводи до линии плеч", "Лопатки сильно не своди"]
  },
  extRotation: {
    view: "Вид сверху, стоя боком к блоку",
    bench: "cableSide",
    a: { hip:[100,122], torso:0, head:0, uArm:88, fArm:150, uLeg:0, fLeg:0, gear:"handle" },
    b: { hip:[100,122], torso:0, head:0, uArm:88, fArm:96, uLeg:0, fLeg:0, gear:"handle" },
    hint: ["Локоть прижат к боку", "Вес минимальный"]
  },
  pullup: {
    view: "Вид сбоку, гравитрон",
    bench: "barTop",
    a: { hip:[100,132], torso:4, head:0, uArm:168, fArm:172, uLeg:30, fLeg:-40, gear:"bar" },
    b: { hip:[100,108], torso:6, head:0, uArm:140, fArm:196, uLeg:30, fLeg:-40, gear:"bar" },
    hint: ["Сначала опусти плечи, потом тяни локтями", "Вверху подбородок над перекладиной"]
  },
  barbellRow: {
    view: "Вид сбоку, наклон 45°",
    bench: "none",
    a: { hip:[104,118], torso:50, head:-16, uArm:6, fArm:6, uLeg:8, fLeg:-4, gear:"bar" },
    b: { hip:[104,118], torso:50, head:-16, uArm:-18, fArm:34, uLeg:8, fLeg:-4, gear:"bar" },
    hint: ["Гриф к низу живота", "Спина прямая всё время"]
  },
  latPulldown: {
    view: "Вид сбоку, сидя у блока",
    bench: "seatPulldown",
    a: { hip:[100,130], torso:-14, head:4, uArm:170, fArm:174, uLeg:92, fLeg:6, gear:"bar" },
    b: { hip:[100,130], torso:-16, head:4, uArm:132, fArm:196, uLeg:92, fLeg:6, gear:"bar" },
    hint: ["Тяни локтями вниз к бокам", "Отклон назад не больше 15°"]
  },
  seatedRow: {
    view: "Вид сбоку, сидя",
    bench: "seatRow",
    a: { hip:[88,130], torso:14, head:0, uArm:84, fArm:86, uLeg:84, fLeg:10, gear:"handle" },
    b: { hip:[88,130], torso:2, head:0, uArm:-10, fArm:50, uLeg:84, fLeg:10, gear:"handle" },
    hint: ["Локти назад вдоль корпуса", "Корпус неподвижен"]
  },
  pullover: {
    view: "Вид сбоку, стоя у блока",
    bench: "cableTop",
    a: { hip:[100,116], torso:22, head:-4, uArm:150, fArm:150, uLeg:5, fLeg:0, gear:"rope" },
    b: { hip:[100,116], torso:24, head:-4, uArm:24, fArm:24, uLeg:5, fLeg:0, gear:"rope" },
    hint: ["Локти почти прямые и не сгибаются", "Тяни широчайшими к бёдрам"]
  },
  barbellCurl: {
    view: "Вид сбоку, стоя",
    bench: "none",
    a: { hip:[100,116], torso:4, head:0, uArm:4, fArm:8, uLeg:4, fLeg:0, gear:"bar" },
    b: { hip:[100,116], torso:4, head:0, uArm:6, fArm:118, uLeg:4, fLeg:0, gear:"bar" },
    hint: ["Локти прижаты и неподвижны", "Корпусом не забрасывай"]
  },
  preacherCurl: {
    view: "Вид сбоку, скамья Скотта",
    bench: "preacher",
    a: { hip:[96,132], torso:26, head:-6, uArm:58, fArm:66, uLeg:90, fLeg:6, gear:"bar" },
    b: { hip:[96,132], torso:26, head:-6, uArm:58, fArm:150, uLeg:90, fLeg:6, gear:"bar" },
    hint: ["Плечи лежат на подушке", "Внизу руки полностью не распрямляй"]
  },
  hammerCurl: {
    view: "Вид сбоку, стоя",
    bench: "none",
    a: { hip:[100,116], torso:4, head:0, uArm:4, fArm:8, uLeg:4, fLeg:0, gear:"db" },
    b: { hip:[100,116], torso:4, head:0, uArm:6, fArm:118, uLeg:4, fLeg:0, gear:"db" },
    hint: ["Ладони смотрят друг на друга", "Кисть не разворачивается"]
  },
  backExt: {
    view: "Вид сбоку, гиперэкстензия",
    bench: "hyper",
    a: { hip:[100,120], torso:46, head:-20, uArm:30, fArm:30, uLeg:0, fLeg:0, gear:"none" },
    b: { hip:[100,120], torso:-4, head:0, uArm:30, fArm:30, uLeg:0, fLeg:0, gear:"none" },
    hint: ["Вниз до 45°, спина прямая", "Выше линии тела не прогибайся"]
  },
  kneeRaise: {
    view: "Вид сбоку, в висе",
    bench: "barTop",
    a: { hip:[100,124], torso:2, head:0, uArm:176, fArm:178, uLeg:4, fLeg:2, gear:"bar" },
    b: { hip:[100,124], torso:10, head:0, uArm:176, fArm:178, uLeg:96, fLeg:30, gear:"bar" },
    hint: ["Поднимай животом, подкручивая таз", "Колени выше уровня таза"]
  },
  cableCrunch: {
    view: "Вид сбоку, на коленях у блока",
    bench: "cableTopKneel",
    a: { hip:[100,142], torso:12, head:-6, uArm:150, fArm:120, uLeg:70, fLeg:-70, gear:"rope" },
    b: { hip:[100,142], torso:62, head:-24, uArm:150, fArm:120, uLeg:70, fLeg:-70, gear:"rope" },
    hint: ["Скругляй корпус животом", "Таз неподвижен"]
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

const L = { torso: 40, head: 11, uArm: 24, fArm: 23, uLeg: 26, fLeg: 25 };

function equipment(kind) {
  switch (kind) {
    case "flat":      return '<rect x="52" y="124" width="96" height="7" rx="3" class="eq"/><rect x="62" y="131" width="6" height="34" class="eq"/><rect x="132" y="131" width="6" height="34" class="eq"/>';
    case "incline":   return '<path d="M48 150 L140 100 L146 108 L54 158 Z" class="eq"/><rect x="52" y="152" width="6" height="26" class="eq"/><rect x="128" y="118" width="6" height="58" class="eq"/>';
    case "seat":      return '<rect x="86" y="146" width="56" height="7" rx="3" class="eq"/><rect x="128" y="104" width="7" height="44" rx="3" class="eq"/><rect x="104" y="153" width="6" height="26" class="eq"/>';
    case "seatBack":  return '<rect x="74" y="150" width="52" height="7" rx="3" class="eq"/><rect x="96" y="157" width="8" height="24" class="eq"/>';
    case "seatTop":   return '<rect x="84" y="140" width="34" height="30" rx="5" class="eq"/>';
    case "seatTopFace": return '<rect x="84" y="136" width="34" height="30" rx="5" class="eq"/>';
    case "seatPulldown": return '<rect x="76" y="152" width="54" height="7" rx="3" class="eq"/><rect x="98" y="159" width="7" height="22" class="eq"/><rect x="24" y="16" width="152" height="6" rx="3" class="eq"/><line x1="100" y1="22" x2="100" y2="58" class="cable"/>';
    case "seatRow":   return '<rect x="62" y="146" width="54" height="7" rx="3" class="eq"/><rect x="150" y="120" width="10" height="52" rx="4" class="eq"/>';
    case "cableTop":  return '<rect x="24" y="16" width="152" height="6" rx="3" class="eq"/><line x1="100" y1="22" x2="100" y2="62" class="cable"/>';
    case "cableTopFront": return '<rect x="24" y="16" width="152" height="6" rx="3" class="eq"/><line x1="100" y1="22" x2="100" y2="66" class="cable"/>';
    case "cableTopKneel": return '<rect x="24" y="16" width="152" height="6" rx="3" class="eq"/><line x1="100" y1="22" x2="100" y2="70" class="cable"/><rect x="60" y="176" width="80" height="5" rx="2" class="eq"/>';
    case "cableBottom": return '<rect x="20" y="168" width="22" height="14" rx="4" class="eq"/><line x1="31" y1="168" x2="78" y2="130" class="cable"/>';
    case "cableSide": return '<rect x="20" y="112" width="20" height="14" rx="4" class="eq"/><line x1="40" y1="119" x2="76" y2="119" class="cable"/>';
    case "barTop":    return '<rect x="40" y="18" width="120" height="7" rx="3" class="eq"/>';
    case "preacher":  return '<path d="M74 150 L126 112 L134 120 L84 158 Z" class="eq"/><rect x="92" y="156" width="40" height="6" rx="3" class="eq"/>';
    case "hyper":     return '<rect x="86" y="118" width="30" height="10" rx="4" class="eq"/><rect x="96" y="128" width="8" height="46" class="eq"/><rect x="74" y="172" width="54" height="6" rx="3" class="eq"/>';
    default: return "";
  }
}

function gearSvg(kind, hx, hy, front) {
  switch (kind) {
    case "bar":
      return '<line x1="' + (hx - 34) + '" y1="' + hy + '" x2="' + (hx + 34) + '" y2="' + hy + '" class="gear"/>' +
             '<circle cx="' + (hx - 30) + '" cy="' + hy + '" r="8" class="plate"/>' +
             '<circle cx="' + (hx + 30) + '" cy="' + hy + '" r="8" class="plate"/>';
    case "db":
      return '<rect x="' + (hx - 9) + '" y="' + (hy - 4) + '" width="18" height="8" rx="3" class="gear2"/>' +
             '<rect x="' + (hx - 13) + '" y="' + (hy - 8) + '" width="6" height="16" rx="2" class="plate"/>' +
             '<rect x="' + (hx + 7) + '" y="' + (hy - 8) + '" width="6" height="16" rx="2" class="plate"/>';
    case "rope":
      return '<circle cx="' + hx + '" cy="' + hy + '" r="5" class="plate"/>';
    case "handle":
      return '<rect x="' + (hx - 6) + '" y="' + (hy - 3) + '" width="12" height="6" rx="3" class="plate"/>';
    case "machine":
      return '<rect x="' + (hx - 5) + '" y="' + (hy - 7) + '" width="10" height="14" rx="4" class="plate"/>';
    default: return "";
  }
}

function drawPose(p, rig) {
  const [hx, hy] = p.hip;
  const [sx, sy] = pt(hx, hy, 180 - p.torso, L.torso);
  const [nx, ny] = pt(sx, sy, 180 - p.torso + p.head, L.head);
  const [ex, ey] = pt(sx, sy, p.uArm, L.uArm);
  const [wx, wy] = pt(ex, ey, p.fArm, L.fArm);
  const [kx, ky] = pt(hx, hy, p.uLeg, L.uLeg);
  const [ax, ay] = pt(kx, ky, p.fLeg, L.fLeg);

  let cable = "";
  if (rig.bench && rig.bench.indexOf("cable") === 0) {
    const top = rig.bench === "cableBottom" ? [31, 168] : rig.bench === "cableSide" ? [40, 119] : [100, 22];
    cable = '<line x1="' + top[0] + '" y1="' + top[1] + '" x2="' + wx + '" y2="' + wy + '" class="cable"/>';
  }
  if (rig.bench === "seatPulldown" || rig.bench === "barTop") {
    cable = '<line x1="' + wx + '" y1="' + wy + '" x2="' + wx + '" y2="24" class="cable"/>';
  }

  const mirror = rig.front
    ? '<line x1="' + sx + '" y1="' + sy + '" x2="' + (2 * sx - ex) + '" y2="' + ey + '" class="limb"/>' +
      '<line x1="' + (2 * sx - ex) + '" y1="' + ey + '" x2="' + (2 * sx - wx) + '" y2="' + wy + '" class="limb"/>' +
      '<circle cx="' + (2 * sx - ex) + '" cy="' + ey + '" r="3" class="joint"/>' +
      gearSvg(p.gear, 2 * sx - wx, wy, true)
    : "";

  return cable +
    '<line x1="' + hx + '" y1="' + hy + '" x2="' + sx + '" y2="' + sy + '" class="trunk"/>' +
    '<circle cx="' + nx + '" cy="' + ny + '" r="9" class="head"/>' +
    '<line x1="' + hx + '" y1="' + hy + '" x2="' + kx + '" y2="' + ky + '" class="limb"/>' +
    '<line x1="' + kx + '" y1="' + ky + '" x2="' + ax + '" y2="' + ay + '" class="limb"/>' +
    '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" class="limb"/>' +
    '<line x1="' + ex + '" y1="' + ey + '" x2="' + wx + '" y2="' + wy + '" class="limb"/>' +
    mirror +
    '<circle cx="' + hx + '" cy="' + hy + '" r="3.5" class="joint"/>' +
    '<circle cx="' + sx + '" cy="' + sy + '" r="3.5" class="joint"/>' +
    '<circle cx="' + ex + '" cy="' + ey + '" r="3" class="joint"/>' +
    '<circle cx="' + kx + '" cy="' + ky + '" r="3" class="joint"/>' +
    (rig.front ? "" : gearSvg(p.gear, wx, wy, false));
}

/* Создаёт анимированную схему. Возвращает элемент и функцию остановки. */
function makeAnim(rigKey) {
  const rig = RIG[rigKey];
  const wrap = document.createElement("div");
  wrap.className = "anim";
  if (!rig) { wrap.innerHTML = '<div class="anim-none">Схема пока не нарисована</div>'; return { el: wrap, stop: function(){} }; }

  wrap.innerHTML =
    '<svg viewBox="0 0 200 200" class="rigsvg" aria-hidden="true">' +
      '<g class="eqlayer">' + equipment(rig.bench) + '</g>' +
      '<g class="figlayer"></g>' +
    '</svg>' +
    '<div class="anim-view"></div>';

  const fig = wrap.querySelector(".figlayer");
  wrap.querySelector(".anim-view").textContent = rig.view;

  let raf = null, t0 = null, stopped = false;
  const PERIOD = 2600;
  function frame(ts) {
    if (stopped) return;
    if (t0 === null) t0 = ts;
    const phase = ((ts - t0) % PERIOD) / PERIOD;
    // плавное туда-обратно с паузами в крайних точках
    let t = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    t = t * t * (3 - 2 * t);
    fig.innerHTML = drawPose(lerpPose(rig.a, rig.b, t), rig);
    raf = requestAnimationFrame(frame);
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    fig.innerHTML = drawPose(lerpPose(rig.a, rig.b, 1), rig);
  } else {
    raf = requestAnimationFrame(frame);
  }

  return {
    el: wrap,
    hints: rig.hint || [],
    stop: function () { stopped = true; if (raf) cancelAnimationFrame(raf); }
  };
}
