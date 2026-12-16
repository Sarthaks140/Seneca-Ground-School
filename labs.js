// These models deliberately expose their assumptions. They do not encode flight-test data.
const line = (x, y, u, v, c = 'currentColor', w = 2) =>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" fill="none"/>`
const box = (x, y, w, h, c = '#c6e4f9') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="4" stroke="currentColor"/>`
const txt = (x, y, t) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="currentColor">${t}</text>`
const arrow = (x, y, u, v, c = '#147cae') =>
  line(x, y, u, v, c, 3) +
  `<path d="M-10-5L0 0-10 5Z" transform="translate(${u} ${v}) rotate(${(Math.atan2(v - y, u - x) * 180) / Math.PI})" fill="${c}"/>`
const f = (v, d = 1) => v.toFixed(d)
const labs = {
  governor: {
    name: 'Propeller governor',
    ids: [8, 17, 37, 53, 74],
    intro:
      'Change selected or sensed RPM. Watch the initial pilot-valve response on an oil-to-fine propeller. The model freezes the instant before the engine responds.',
    controls: [
      ['Selected RPM', 1800, 2700, 2500, 25],
      ['Sensed RPM', 1700, 2750, 2600, 25],
    ],
    calc: (r, s) => {
      const d = Math.sign(s - r),
        h = d * 12,
        w = 35 + d * 14
      return [
        [
          s > 2700 ? 'Above engine limit' : d > 0 ? 'Overspeed' : d < 0 ? 'Underspeed' : 'On speed',
          d > 0 ? 'Oil leaves hub' : d < 0 ? 'Oil enters hub' : 'Ports neutral',
        ],
        txt(103, 24, 'Flyweights') +
          txt(258, 24, 'Pilot valve') +
          txt(420, 24, 'Blade pitch') +
          line(50, 128, 156, 128) +
          line(103, 40, 103, 150) +
          [1, -1]
            .map(
              (z) =>
                line(103 + z * 22, 128, 103 + w * z, 62, '#185c99', 5) +
                box(94 + w * z, 52, 18, 24, '#73bbda'),
            )
            .join('') +
          line(80, 99 - h, 245, 99 - h) +
          box(238, 45, 40, 110, '#fff') +
          box(243, 85 - h, 30, 28, '#699ec9') +
          line(258, 43, 258, 159) +
          (d ? arrow(d > 0 ? 370 : 285, 99, d > 0 ? 285 : 370, 99) : '') +
          `<g transform="rotate(${d * 22 + 28} 423 99)">${box(418, 43, 10, 112, '#77bfe1')}</g>` +
          txt(102, 179, d > 0 ? 'Outward' : d < 0 ? 'Inward' : 'Balanced') +
          txt(258, 179, d > 0 ? 'Up' : d < 0 ? 'Down' : 'Centered') +
          txt(422, 179, d > 0 ? 'Coarser' : d < 0 ? 'Finer' : 'Steady'),
        'Flyweight force scales approximately with RPM². ' +
          (d > 0
            ? 'Greater flyweight force lifts the valve. Less oil permits dome pressure to increase blade angle and absorbed torque, tending to slow the shaft.'
            : d < 0
              ? 'The spring pushes the valve down. Oil drives finer pitch, reducing absorbed torque so the engine can accelerate.'
              : 'Spring load balances the flyweights and the blades hold their angle.') +
          ' This requires oil supply, normal dome charge and travel remaining. Compare the installed tachometer restrictions.',
      ]
    },
  },
  servo: {
    name: 'RSA-5 pressure balance',
    ids: [4, 22, 23, 24, 25, 26, 27, 33],
    intro:
      'Explore a steady high-flow approximation. Compare air velocity with fuel metering area. All ratios refer to a fictional reference operating point.',
    controls: [
      ['Air velocity (%)', 40, 160, 120, 5],
      ['Effective jet area (%)', 40, 100, 100, 5],
    ],
    calc: (v, a) => {
      const d = (v / 100) ** 2,
        q = a * Math.sqrt(d)
      return [
        [f(d, 2) + ' × pressure drop', f(q, 0) + '% fuel flow'],
        txt(104, 24, 'Air differential') +
          txt(398, 24, 'Fuel differential') +
          box(20, 52, 174, 88) +
          box(305, 52, 174, 88, '#ffe6bd') +
          line(107, 53, 107, 140, '#1d658c', 5) +
          line(391, 53, 391, 140, '#a2602e', 5) +
          line(106, 96, 392, 96, '#536877', 4) +
          arrow(100 - d * 28, 96, 100, 96) +
          arrow(399 + d * 28, 96, 399, 96, '#b86819') +
          txt(62, 75, 'Impact') +
          txt(151, 75, 'Throat') +
          txt(346, 75, 'Inlet') +
          txt(434, 75, 'Metered') +
          txt(251, 86, 'Stem') +
          txt(250, 178, 'Air force ≈ opposing fuel force'),
        'For fixed geometry ΔP varies with velocity squared. An opposing diaphragm converts the air signal into a proportional fuel pressure difference. With constant density, Q ∝ A√ΔP. At this setting the pressure ratio is ' +
          f(d, 2) +
          ' and the flow ratio is ' +
          f(q / 100, 2) +
          '. Spring bias, compressibility and idle scheduling are omitted.',
      ]
    },
  },
  hydraulics: {
    name: 'Gear actuator',
    ids: [9, 35, 36],
    intro:
      'Compare pressure and volume flow in an ideal cylinder. Set flow to zero with pressure retained, then release pressure. Values describe a bench model, not Seneca system pressures.',
    controls: [
      ['Differential pressure (psi)', 0, 600, 300, 10],
      ['Piston area (in²)', 1, 5, 2, 0.25],
      ['Flow (in³/s)', 0, 10, 4, 0.5],
    ],
    calc: (p, a, q) => {
      const y = 27 + 7 * a
      return [
        [f(p * a, 0) + ' lbf', f(q / a, 2) + ' in/s'],
        txt(70, 30, 'Inlet') +
          txt(245, 24, 'Cylinder') +
          txt(432, 30, 'Rod force') +
          box(112, 99 - y, 248, 2 * y, '#fff') +
          box(114, 101 - y, 125, 2 * y - 4, `rgba(41,150,217,${p / 650})`) +
          box(238, 99 - y, 12, 2 * y, '#4282aa') +
          box(250, 91, 142, 16, '#adc2d3') +
          (q ? arrow(24, 99, 110, 99) : '') +
          (p ? arrow(398, 99, 410 + (p * a) / 42, 99) : '') +
          txt(175, 105, p + ' psi') +
          txt(251, 183, 'F = ΔP × A     •     v = Q ÷ A'),
        'Pressure times effective area gives ideal force. A stroke of one inch displaces ' +
          f(a, 2) +
          ' cubic inches, so at fixed flow a larger piston moves more slowly. ' +
          (!q
            ? 'With zero flow the piston is stationary even if pressure remains.'
            : !p
              ? 'With no differential pressure, prescribed flow implies motion without a resisting load or with external assistance.'
              : 'Rod-side area, friction, leakage, aerodynamic loads and the locking mechanism are omitted.'),
      ]
    },
  },
  electric: {
    name: 'Electrical load sharing',
    ids: [10, 38, 39, 52],
    intro:
      'Change total demand and the number of operating alternators. Each original alternator is rated at 60 A. The single-source AFM limit is 50 A. The diagram assumes equal sharing and no battery recharge.',
    controls: [
      ['Online alternators', 0, 2, 1, 1],
      ['Bus demand (A)', 0, 150, 72, 1],
    ],
    calc: (n, q) => {
      const out = n ? Math.min(60, q / n) : 0,
        short = q - n * out
      return [
        [f(out) + ' A per source', short ? f(short) + ' A deficit' : f(q * 14, 0) + ' W at 14 V'],
        [0, 1, 2]
          .map((i) => {
            const x = i * 162 + 87,
              active = i < 2 ? i < n : short > 0
            return (
              box(x - 62, 18, 124, 57, active ? (i === 2 || out > 50 ? '#ffdb9d' : '#bce9e2') : '#e6edf3') +
              txt(x, 40, ['Left ALT', 'Right ALT', 'Battery'][i]) +
              txt(x, 61, i === 2 ? short + ' A' : i < n ? f(out) + ' A' : 'Offline') +
              (active ? arrow(x, 77, x, 115) : line(x, 76, x, 97))
            )
          })
          .join('') +
          line(26, 117, 473, 117, '#23537b', 5) +
          arrow(250, 120, 250, 155) +
          txt(250, 179, q + ' A requested'),
        (n === 0
          ? 'No generation. Nameplate capacity cannot establish usable endurance.'
          : q > 50 * n
            ? 'Demand exceeds the 50 A per-source study target by ' +
              (q - 50 * n) +
              ' A. A source rating does not authorize that loading.'
            : 'Demand is within the 50 A per-source target under ideal sharing.') +
          ' A deficit is required battery contribution if the bus can be sustained. Voltage sag, temperature and battery condition are not modeled.',
      ]
    },
  },
  oei: {
    name: 'Engine-out climb margin',
    ids: [16, 18, 28, 29, 30, 31, 32, 45, 75],
    intro:
      'Useful propulsive power after propeller losses must cover drag power before the airplane can climb at constant speed. Change the power budget of this hypothetical twin.',
    controls: [
      ['Available useful hp', 60, 200, 135, 5],
      ['Required hp', 50, 200, 105, 5],
      ['Extra drag power (hp)', 0, 60, 15, 1],
      ['Weight (lb)', 2700, 4200, 4000, 50],
    ],
    calc: (p, r, d, w) => {
      const surplus = p - r - d
      return [
        [surplus + ' hp surplus', f((surplus * 33000) / w, 0) + ' ft/min'],
        txt(92, 29, 'Available') +
          box(32, 39, p * 1.65, 29, '#9de2da') +
          txt(88, 99, 'Required') +
          box(32, 110, r * 1.65, 29) +
          box(32 + r * 1.65, 110, d * 1.65, 29, '#ffcc85') +
          line(32 + p * 1.65, 38, 32 + p * 1.65, 150) +
          txt(250, 177, 'Blue = base drag     •     Amber = added drag'),
        'One horsepower is 33,000 ft·lb/min. Divide net useful power times 33,000 by weight to obtain steady vertical speed. ' +
          (surplus <= 0
            ? 'There is no positive steady climb margin in this example.'
            : 'The excess is available for gaining height if speed is held.') +
          ' This calculation says nothing about directional control or obstacle clearance. It cannot replace an OEI chart.',
      ]
    },
  },
  bank: {
    name: 'Bank and stall speed',
    ids: [1, 19, 50, 65, 67, 72],
    intro:
      'Tilt the lift vector in a steady, coordinated level turn. Keep its vertical component equal to weight.',
    controls: [
      ['Bank angle (°)', 0, 70, 45, 1],
      ['One-g stall speed (MPH)', 40, 120, 76, 1],
    ],
    calc: (b, v) => {
      const t = (b * Math.PI) / 180,
        n = 1 / Math.cos(t),
        x = 210 + 55 * Math.tan(t)
      return [
        [f(n, 2) + ' g', f(v * Math.sqrt(n)) + ' MPH'],
        line(30, 119, 470, 119, '#90aec9') +
          `<g transform="rotate(${b} 210 119)">${line(124, 119, 296, 119, '#194e78', 6)}</g>` +
          arrow(210, 119, x, 64) +
          arrow(210, 119, 210, 177, '#ba652c') +
          txt(151, 176, 'Weight') +
          txt(x, 50, 'Lift') +
          txt(402, 148, b + '° bank'),
        'L cos φ = W, so n = L/W = 1/cos φ. At the same maximum lift coefficient, lift varies as speed squared. The speed multiplier is √n = ' +
          f(Math.sqrt(n), 3) +
          '. An uncoordinated, descending or accelerating turn can have a different load.',
      ]
    },
  },
  cg: {
    name: 'CG shift',
    ids: [14, 55],
    intro:
      'Moving a mass between approved stations changes moment without changing gross weight. This calculation gives magnitude only.',
    controls: [
      ['Total weight (lb)', 2700, 4200, 3800, 10],
      ['Desired shift (in)', 0, 4, 0.45, 0.05],
      ['Distance moved (in)', 1, 180, 57, 1],
    ],
    calc: (w, s, d) => [
      [f((w * s) / d, 2) + ' lb to move', f(w * s, 0) + ' lb·in'],
      line(32, 128, 469, 128, '#305e81', 5) +
        box(50, 81, 60, 46) +
        box(50 + 2 * d, 81, 60, 46, '#9de2da') +
        arrow(80, 63, 80 + 2 * d, 63) +
        txt(250, 31, 'Station separation ' + d + ' in') +
        txt(250, 169, 'Moment change = moved weight × distance'),
      'With fixed gross weight, the desired moment change is W × ΔCG. Setting this equal to moved weight × distance gives moved weight = ' +
        w +
        ' × ' +
        f(s, 2) +
        ' / ' +
        d +
        '. A mathematical result may be physically impossible. Check station capacity, floor limits and the entire flight envelope.',
    ],
  },
  climb: {
    name: 'Climb gradient',
    ids: [15, 56, 61, 66, 68, 78],
    intro:
      'Compare height per minute with height per nautical mile. For a fixed vertical speed, a tailwind reduces the gradient over the ground.',
    controls: [
      ['Vertical speed (ft/min)', -500, 1800, 240, 10],
      ['Groundspeed (kt)', 40, 220, 96, 1],
    ],
    calc: (r, g) => {
      const v = (60 * r) / g,
        y = 110 - Math.max(-55, Math.min(82, v * 0.4))
      return [
        [f(v) + ' ft/NM', f(v / 60.761, 2) + '%'],
        line(45, 110, 444, 110) +
          line(440, 110, 440, y) +
          arrow(45, 110, 440, y) +
          txt(242, 22, 'One nautical mile') +
          txt(193, 177, 'Geometry exaggerated'),
        'Groundspeed in NM/min is ' +
          f(g / 60, 2) +
          '. Divide ' +
          r +
          ' ft/min by that rate. One nautical mile spans approximately 6,076.1 feet, so divide feet per NM by 60.761 to get percent. Use approved data for the actual climb profile.',
      ]
    },
  },
  trim: {
    name: 'Anti-servo tab',
    ids: [11, 51],
    intro:
      'Move the stabilator and observe the tab relative to it. The motion is exaggerated and the angles are illustrative.',
    controls: [['Stabilator deflection (°)', -14, 14, 8, 1]],
    calc: (d) => [
      [d + '° stabilator', f(1.6 * d) + '° tab to datum'],
      line(22, 95, 480, 95, '#8ab1cc') +
        `<g transform="rotate(${d} 162 95)"><path d="M35 95Q65 70 344 90V100Q65 120 35 95" fill="#b6dcef" stroke="currentColor"/><g transform="rotate(${0.6 * d} 344 95)">${box(344, 90, 85, 10, '#ffce82')}</g><circle cx="162" cy="95" r="6" fill="currentColor"/></g>` +
        txt(165, 28, 'Pivot') +
        txt(378, 179, 'Anti-servo tab'),
      'The tab moves farther in the same sense as the trailing edge, developing an aerodynamic hinge moment that increases control feel. The demonstration uses 0.6 times stabilator deflection as extra tab movement, not an aircraft rigging specification.',
    ],
  },
}
const labMap = {}
Object.values(labs).forEach((l) => l.ids.forEach((i) => (labMap[i] = l)))
function labMarkup(l) {
  return `<div class="model"><p>${l.intro}</p><div class="diagram"></div><div class="settings">${l.controls.map(([name, min, max, val, step], i) => `<label>${name}<output>${val}</output><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${name}"></label>`).join('')}</div><div class="calc" aria-live="polite"></div><p class="physics"></p><div class="row"><small>Illustrative only · no flight planning</small><button class="reset">Reset</button></div></div>`
}
function wireLab(l) {
  const inputs = $$('.model input')
  function update() {
    const v = inputs.map((x) => +x.value)
    inputs.forEach((x) => (x.previousElementSibling.value = x.value))
    const [numbers, svg, text] = l.calc(...v)
    $('.diagram').innerHTML =
      `<svg viewBox="0 0 500 195" role="img" aria-label="${l.name}, ${E(numbers.join(', '))}">${svg}</svg>`
    $('.calc').innerHTML = numbers.map((x) => '<b>' + x + '</b>').join('')
    $('.physics').textContent = text
  }
  inputs.forEach((x) => (x.oninput = update))
  $('.reset').onclick = () => {
    inputs.forEach((x) => (x.value = x.defaultValue))
    update()
  }
  update()
}
function goLab(href, name, p) {
  return `<a class="goLab" href="${href}">${ic('lab', 24)}<span><b>${name}</b><small>${p}</small></span>${ic('next', 20)}</a>`
}
function renderLabs(k) {
  const l = labs[k]
  $('#content').innerHTML =
    intro(
      'Systems and calculations',
      'Interactive labs',
      'Move the controls to test a prediction, then trace the equations and assumptions.',
    ) +
    `<div class="labLinks">${Object.entries(labs)
      .map(([key, x]) => go('labs/' + key, x.name, k === key ? 'primary' : 'secondary'))
      .join('')}</div><h2>${l.name}</h2>` +
    labMarkup(l) +
    goLab('rsa-lab.html', 'RSA-5 engineering lab', 'Servo operating states and flow distribution') +
    goLab('maneuvers.html', 'Maneuver trainer', 'School maneuvers and oral practice')
  wireLab(l)
}
