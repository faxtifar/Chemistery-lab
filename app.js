    /*
      Виртуальная химическая лаборатория
      ----------------------------------
      Всё приложение находится в одном файле. Чтобы добавить вещество,
      достаточно дописать новую запись в объект inventory. Реакции также
      описываются отдельными строками в reactionTable — без сложных классов.
    */

    // ---------- Данные инвентаря: цвета, факты и короткие подсказки ----------
    const inventory = {
      water: {
        name: 'Вода', icon: '💧', formula: 'H₂O · растворитель', color: '#58c8f2', accent: '#8de5ff', amount: 24, volume: 24,
        intro: 'Главный «универсальный помощник» лаборатории: вода умеет растворять множество веществ и переносить тепло.',
        where: 'В реках, океанах, облаках, льду и в каждой живой клетке.',
        interesting: 'Молекула воды состоит всего из двух атомов водорода и одного атома кислорода.',
        uses: 'Для питья, выращивания растений, охлаждения приборов и приготовления растворов.'
      },
      salt: {
        name: 'Соль', icon: '🧂', formula: 'NaCl · кристаллы', color: '#e9f7ff', accent: '#c8eeff', amount: 14, volume: 4,
        intro: 'Белые кристаллы поваренной соли — знакомый пример вещества, которое легко растворяется в воде.',
        where: 'В морской воде, соляных озёрах и подземных залежах минерала галита.',
        interesting: 'Кристаллы соли образуют строгую кубическую решётку из ионов натрия и хлора.',
        uses: 'В пище, для сохранения продуктов, в химической промышленности и зимой на дорогах.'
      },
      sugar: {
        name: 'Сахар', icon: '🍬', formula: 'C₁₂H₂₂O₁₁ · кристаллы', color: '#f5d7ef', accent: '#ffb8e7', amount: 14, volume: 4,
        intro: 'Сахар — органическое вещество, которое легко растворяется и придаёт раствору сладкий вкус.',
        where: 'В сахарной свёкле, сахарном тростнике, фруктах и мёде.',
        interesting: 'Растения собирают энергию Солнца и запасают её в сахаре, который образуется при фотосинтезе.',
        uses: 'Как источник энергии для организма, в выпечке, напитках и производстве биотоплива.'
      },
      soda: {
        name: 'Сода', icon: '🫧', formula: 'NaHCO₃ · порошок', color: '#dbe9ef', accent: '#9ed8eb', amount: 12, volume: 4,
        intro: 'Пищевая сода — мягкое щелочное вещество. Встречаясь с кислотой, она выпускает углекислый газ.',
        where: 'В минералах природы, а на кухне — в привычной пачке пищевой соды.',
        interesting: 'Именно пузырьки CO₂ делают тесто пышным и создают нашу эффектную пену с уксусом.',
        uses: 'В выпечке, уборке, нейтрализации кислот и простых научных опытах.'
      },
      vinegar: {
        name: 'Уксус', icon: '🧴', formula: 'CH₃COOH · кислота', color: '#e8bf72', accent: '#ffd989', amount: 18, volume: 18,
        intro: 'Уксус — водный раствор уксусной кислоты с характерным запахом и кислым вкусом.',
        where: 'Получается при брожении фруктовых соков и других продуктов с сахаром.',
        interesting: 'Кислота уксуса реагирует с содой, мгновенно образуя пену из углекислого газа.',
        uses: 'В кулинарии, мариновании, уборке и изучении кислотно-щелочных реакций.'
      },
      alcohol: {
        name: 'Спирт', icon: '🧪', formula: 'C₂H₅OH · горючая жидкость', color: '#80c9ef', accent: '#a7e5ff', amount: 16, volume: 16,
        intro: 'Этиловый спирт — летучая горючая жидкость. В лаборатории он становится топливом для спиртовки.',
        where: 'В небольших количествах образуется при брожении фруктов и зерна.',
        interesting: 'Спирт горит почти невидимым синим пламенем, а с оранжевым свечением оно заметнее.',
        uses: 'Для дезинфекции, экстракции веществ, термометров и безопасного лабораторного нагрева.'
      },
      copper: {
        name: 'Медь', icon: '🟠', formula: 'Cu · металл', color: '#c77d5c', accent: '#f1aa79', amount: 9, volume: 2,
        intro: 'Медь — тёплый красновато-золотой металл, который хорошо проводит электричество и тепло.',
        where: 'В медных рудах, а также в старых монетах, проводах и водопроводных трубах.',
        interesting: 'Соли меди окрашивают пламя в зелёно-бирюзовый цвет — это очень красивый тест.',
        uses: 'В электрических кабелях, электронике, сплавах, посуде и архитектурных деталях.'
      },
      iron: {
        name: 'Железо', icon: '🔩', formula: 'Fe · металл', color: '#7b8798', accent: '#c1ccd8', amount: 9, volume: 2,
        intro: 'Железо — прочный металл, который на влажном воздухе постепенно превращается в рыжую ржавчину.',
        where: 'В железных рудах, метеоритах, инструментах и каркасе зданий.',
        interesting: 'Ржавчина — это не просто грязь, а новый рыхлый материал, который образуется при реакции с водой и кислородом.',
        uses: 'В строительстве, машинах, инструментах, магнитах и производстве стали.'
      },
      sulfuricAcid: {
        name: 'Серная кислота', icon: '⚗️', formula: 'H₂SO₄ · сильная кислота', color: '#d8c56d', accent: '#ffe39a', amount: 18, volume: 18,
        intro: 'Серная кислота — очень сильная и едкая кислота. В лаборатории с ней работают только в защитных очках и перчатках.',
        where: 'В промышленности её получают из серосодержащих руд; в природе она встречается в вулканических газах.',
        interesting: 'При смешивании с водой выделяется много тепла, поэтому кислоту добавляют в воду медленно, а не наоборот.',
        uses: 'В аккумуляторах, производстве удобрений, красителей и очистке руд. В опытах используем только безопасную виртуальную модель.'
      },
      zinc: {
        name: 'Цинк', icon: '⬡', formula: 'Zn · металл', color: '#aebfc4', accent: '#d9f4f4', amount: 9, volume: 2,
        intro: 'Цинк — серебристый металл, который защищает железо от ржавчины и активно реагирует с кислотами.',
        where: 'В минералах сфалерите и смитсоните, а также в оцинкованных деталях и батарейках.',
        interesting: 'В серной кислоте цинк постепенно растворяется, а пузырьки водорода поднимаются вверх.',
        uses: 'Для оцинковки стали, изготовления сплавов, батареек и некоторых микроэлементов в организме.'
      }
    };

    // ---------- Таблица реакций: расширяйте объект новыми ключами ----------
    const reactionTable = {
      'сода+уксус': { id: 'soda-vinegar', ingredients: ['soda', 'vinegar'], result: 'Бурная пена! Выделяется CO₂', effect: 'bubbles', color: '#f4f7fb', message: 'Пузырьки углекислого газа быстро подняли белую пену.' },
      'вода+соль': { id: 'salt-water', ingredients: ['water', 'salt'], result: 'Растворение: соль исчезает в воде', effect: 'dissolve', color: '#92dbef', message: 'Кристаллы соли растворились — получился прозрачный раствор.' },
      'вода+сахар': { id: 'sugar-water', ingredients: ['water', 'sugar'], result: 'Сироп: раствор стал сладким', effect: 'dissolve', color: '#eebbd8', message: 'Сахарные кристаллы растворились, и жидкость стала гуще.' },
      'медь+нагрев': { id: 'copper-heat', ingredients: ['copper'], needsHeat: true, result: 'Зелёное пламя! Тест меди пройден', effect: 'green-flame', color: '#55efb5', message: 'При нагреве соединения меди окрасили пламя в зелёный оттенок.' },
      'железо+вода': { id: 'iron-water', ingredients: ['iron', 'water'], needsTime: true, result: 'Ржавчина: железо окисляется', effect: 'rust', color: '#a65e3b', message: 'Влага запустила медленное окисление железа. Наблюдение продолжается…' },
      'нагрев+спирт': { id: 'alcohol-heat', ingredients: ['alcohol'], needsHeat: true, result: 'Горение спирта: синее и оранжевое пламя', effect: 'fuel-flame', color: '#ff9c55', message: 'Спирт стал топливом: пламя выросло и засияло двумя цветами.' },
      'уксус+вода': { id: 'vinegar-water', ingredients: ['water', 'vinegar'], result: 'Разбавление: кислота стала мягче', effect: 'mix', color: '#77cde2', message: 'Уксус смешался с водой — раствор стал более разбавленным.' },
      'сернаякислота+цинк': { id: 'sulfuric-acid-zinc', ingredients: ['sulfuricAcid', 'zinc'], result: 'Водород! Цинк растворяется в кислоте', effect: 'bubbles', color: '#e9f7ff', message: 'Цинк реагирует с серной кислотой: выделяются пузырьки водорода и образуется раствор сульфата цинка.' },
      'вода+сернаякислота': { id: 'sulfuric-acid-water', ingredients: ['water', 'sulfuricAcid'], result: 'Разбавление кислоты: раствор нагрелся', effect: 'acid-heat', color: '#f0c36c', heatBoost: 12, message: 'Разбавление серной кислоты экзотермично: виртуальная смесь заметно нагрелась.' }
    };

    // ---------- Состояние эксперимента ----------
    const state = {
      contents: [],
      volumes: {},
      saltDissolved: false,
      saltCrystallized: false,
      discovered: new Set(),
      seenSubstances: new Set(),
      targetLevel: 8,
      level: 8,
      currentColor: '#4ea6c9',
      targetColor: '#4ea6c9',
      temperature: 21,
      isHeating: false,
      isClearing: false,
      activeReaction: null,
      reactionTimer: 0,
      lastReactionSignature: '',
      pointerDrag: null,
      modalSubstance: null,
      lastFrame: 0,
      temperatureElapsed: 0,
      lastTemperatureSample: 0,
      temperatureHistory: [{ at: 0, value: 21, event: 'Старт' }]
    };

    const $ = (selector) => document.querySelector(selector);
    const els = {
      inventory: $('#inventory'), labStage: $('#labStage'), flaskZone: $('#flaskZone'), flaskBody: $('#flaskBody'), liquid: $('#liquid'),
      canvas: $('#labCanvas'), burner: $('#burner'), heatButton: $('#heatButton'), clearButton: $('#clearButton'), statusText: $('#statusText'),
      experimentState: $('#experimentState'), flaskVolume: $('#flaskVolume'), temperatureValue: $('#temperatureValue'), temperatureFill: $('#temperatureFill'), temperatureState: $('#temperatureState'), journal: $('#journal'), journalCount: $('#journalCount'), reactionCount: $('#reactionCount'),
      seenLabel: $('#seenLabel'), factModal: $('#factModal'), factModalCard: $('#factModalCard'), factHero: $('#factHero'), factIcon: $('#factIcon'), factTitle: $('#factTitle'), factFormula: $('#factFormula'),
      factIntro: $('#factIntro'), factWhere: $('#factWhere'), factInteresting: $('#factInteresting'), factUses: $('#factUses'), modalAddButton: $('#modalAddButton'), closeModal: $('#closeModal'), toastStack: $('#toastStack'), temperatureChart: $('#temperatureChart'), temperatureChartTooltip: $('#temperatureChartTooltip')
    };

    // ---------- Canvas и частицы: простая физика с гравитацией, drag и плавучестью ----------
    const ctx = els.canvas.getContext('2d');
    let particles = [];
    let canvasWidth = 0;
    let canvasHeight = 0;
    const chartCtx = els.temperatureChart.getContext('2d');
    let chartWidth = 0;
    let chartHeight = 0;
    let chartHoverIndex = -1;

    function resizeTemperatureChart() {
      const rect = els.temperatureChart.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      chartWidth = rect.width;
      chartHeight = rect.height;
      els.temperatureChart.width = Math.max(1, Math.floor(chartWidth * ratio));
      els.temperatureChart.height = Math.max(1, Math.floor(chartHeight * ratio));
      chartCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawTemperatureChart();
    }

    function recordTemperatureSample(event = '') {
      const last = state.temperatureHistory[state.temperatureHistory.length - 1];
      if (!event && last && state.temperatureElapsed - last.at < .22) {
        last.value = state.temperature;
      } else {
        state.temperatureHistory.push({ at: state.temperatureElapsed, value: state.temperature, event });
        if (state.temperatureHistory.length > 240) state.temperatureHistory.shift();
      }
      drawTemperatureChart();
    }

    function resetTemperatureHistory() {
      state.temperatureElapsed = 0;
      state.lastTemperatureSample = 0;
      state.temperatureHistory = [{ at: 0, value: state.temperature, event: 'Новый опыт' }];
      chartHoverIndex = -1;
      els.temperatureChartTooltip.style.display = 'none';
      drawTemperatureChart();
    }

    function drawTemperatureChart() {
      if (!chartWidth || !chartHeight) return;
      const pad = { left: 29, right: 7, top: 8, bottom: 17 };
      const width = Math.max(20, chartWidth - pad.left - pad.right);
      const height = Math.max(20, chartHeight - pad.top - pad.bottom);
      const points = state.temperatureHistory;
      const minTemp = Math.floor(Math.min(20, ...points.map((point) => point.value)) / 5) * 5;
      const maxTemp = Math.ceil(Math.max(minTemp + 10, ...points.map((point) => point.value)) / 5) * 5;
      const maxTime = Math.max(10, points[points.length - 1]?.at || 0);
      const x = (at) => pad.left + (at / maxTime) * width;
      const y = (value) => pad.top + (1 - (value - minTemp) / Math.max(1, maxTemp - minTemp)) * height;
      chartCtx.clearRect(0, 0, chartWidth, chartHeight);
      chartCtx.font = '8px system-ui, sans-serif';
      chartCtx.textBaseline = 'middle';
      for (let i = 0; i <= 2; i++) {
        const value = minTemp + ((maxTemp - minTemp) * i) / 2;
        const lineY = y(value);
        chartCtx.strokeStyle = 'rgba(154,197,224,.13)';
        chartCtx.lineWidth = 1;
        chartCtx.beginPath(); chartCtx.moveTo(pad.left, lineY); chartCtx.lineTo(chartWidth - pad.right, lineY); chartCtx.stroke();
        chartCtx.fillStyle = 'rgba(201,220,229,.62)';
        chartCtx.fillText(`${Math.round(value)}°`, 1, lineY);
      }
      chartCtx.textBaseline = 'alphabetic';
      chartCtx.fillStyle = 'rgba(154,181,200,.68)';
      chartCtx.fillText('0с', pad.left, chartHeight - 3);
      chartCtx.fillText(`${Math.round(maxTime)}с`, Math.max(pad.left, chartWidth - 23), chartHeight - 3);
      points.forEach((point, index) => {
        if (!point.event || index === 0) return;
        const pointX = x(point.at);
        chartCtx.strokeStyle = 'rgba(255,189,105,.42)';
        chartCtx.setLineDash([2, 2]);
        chartCtx.beginPath(); chartCtx.moveTo(pointX, pad.top); chartCtx.lineTo(pointX, pad.top + height); chartCtx.stroke();
        chartCtx.setLineDash([]);
      });
      if (points.length) {
        const gradient = chartCtx.createLinearGradient(0, pad.top, 0, pad.top + height);
        gradient.addColorStop(0, '#ffbd69'); gradient.addColorStop(1, '#62ddff');
        chartCtx.strokeStyle = gradient; chartCtx.lineWidth = 2; chartCtx.lineJoin = 'round'; chartCtx.lineCap = 'round';
        if (points.length > 1) {
          chartCtx.beginPath();
          points.forEach((point, index) => { const pointX = x(point.at), pointY = y(point.value); if (!index) chartCtx.moveTo(pointX, pointY); else chartCtx.lineTo(pointX, pointY); });
          chartCtx.stroke();
        }
        points.forEach((point, index) => { const pointX = x(point.at), pointY = y(point.value); chartCtx.fillStyle = point.event ? '#ffbd69' : '#dff8ff'; chartCtx.beginPath(); chartCtx.arc(pointX, pointY, index === chartHoverIndex ? 4 : (point.event ? 3 : 1.5), 0, Math.PI * 2); chartCtx.fill(); });
      }
      if (chartHoverIndex >= 0 && points[chartHoverIndex]) {
        const point = points[chartHoverIndex];
        const pointX = x(point.at), pointY = y(point.value);
        chartCtx.strokeStyle = 'rgba(255,255,255,.4)'; chartCtx.setLineDash([2, 2]); chartCtx.beginPath(); chartCtx.moveTo(pointX, pad.top); chartCtx.lineTo(pointX, pad.top + height); chartCtx.stroke(); chartCtx.setLineDash([]);
        els.temperatureChartTooltip.textContent = `${point.value.toFixed(1)} °C · ${Math.round(point.at)} с${point.event ? ` · ${point.event}` : ''}`;
        els.temperatureChartTooltip.style.display = 'block';
        els.temperatureChartTooltip.style.left = `${Math.min(Math.max(0, pointX - 55), Math.max(0, chartWidth - 155))}px`;
      }
    }

    function updateTemperatureChartHover(event) {
      const rect = els.temperatureChart.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const points = state.temperatureHistory;
      if (!points.length) return;
      const time = ratio * Math.max(10, points[points.length - 1].at);
      chartHoverIndex = points.reduce((best, point, index) => Math.abs(point.at - time) < Math.abs(points[best].at - time) ? index : best, 0);
      drawTemperatureChart();
    }

    function hideTemperatureChartHover() {
      chartHoverIndex = -1;
      els.temperatureChartTooltip.style.display = 'none';
      drawTemperatureChart();
    }

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = els.labStage.clientWidth;
      canvasHeight = els.labStage.clientHeight;
      els.canvas.width = Math.floor(canvasWidth * ratio);
      els.canvas.height = Math.floor(canvasHeight * ratio);
      els.canvas.style.width = `${canvasWidth}px`;
      els.canvas.style.height = `${canvasHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function getFlaskMetrics() {
      const stage = els.labStage.getBoundingClientRect();
      const flask = els.flaskBody.getBoundingClientRect();
      const neck = document.querySelector('.flask-neck').getBoundingClientRect();
      const liquidRatio = Math.max(.05, Math.min(.82, state.level / 100));
      return {
        x: flask.left - stage.left,
        y: flask.top - stage.top,
        width: flask.width,
        height: flask.height,
        centerX: flask.left - stage.left + flask.width / 2,
        bottomY: flask.bottom - stage.top - 5,
        surfaceY: flask.bottom - stage.top - (flask.height * liquidRatio),
        mouthY: neck.top - stage.top + 8,
        liquidRatio
      };
    }

    function addParticle(type, options = {}) {
      const life = options.life || (type === 'flame' ? 450 + Math.random() * 500 : 900 + Math.random() * 1400);
      particles.push({
        type, x: options.x ?? canvasWidth / 2, y: options.y ?? canvasHeight / 2,
        vx: options.vx ?? (Math.random() - .5) * .45, vy: options.vy ?? -(.3 + Math.random() * .8),
        size: options.size ?? (type === 'bubble' ? 2 + Math.random() * 4 : 3 + Math.random() * 7),
        alpha: options.alpha ?? 1, life, maxLife: life, color: options.color || '#bcefff',
        wobble: Math.random() * Math.PI * 2, buoyancy: options.buoyancy ?? 0, mass: options.mass ?? 1,
        rotation: Math.random() * Math.PI * 2, spin: (Math.random() - .5) * .002
      });
    }

    function spawnBubbles(amount = 12) {
      const f = getFlaskMetrics();
      for (let i = 0; i < amount; i++) addParticle('bubble', {
        x: f.x + 18 + Math.random() * Math.max(25, f.width - 36),
        y: f.bottomY - 10 - Math.random() * Math.max(18, f.height * .18),
        vy: -.03 - Math.random() * .12, vx: (Math.random() - .5) * .06,
        size: 1.7 + Math.random() * 4, color: i % 3 ? '#f6ffff' : '#a9efff',
        life: 1250 + Math.random() * 1500, buoyancy: .00032
      });
    }

    // Маленькая струя капель появляется там, где образец входит в колбу.
    function spawnPour() {
      const f = getFlaskMetrics();
      for (let i = 0; i < 9; i++) addParticle('droplet', {
        x: f.centerX + (Math.random() - .5) * 28, y: f.y + 2,
        vx: (Math.random() - .5) * .35, vy: .12 + Math.random() * .2,
        size: 1.3 + Math.random() * 2.4, color: state.targetColor, life: 650 + Math.random() * 500,
        buoyancy: -.00005
      });
    }

    function spawnSteam(amount = 3) {
      const f = getFlaskMetrics();
      for (let i = 0; i < amount; i++) addParticle('steam', {
        x: f.centerX + (Math.random() - .5) * 22, y: f.mouthY - 2,
        vx: (Math.random() - .5) * .035, vy: -.08 - Math.random() * .07,
        size: 8 + Math.random() * 12, color: '#d9f8ff', alpha: .3,
        life: 1700 + Math.random() * 1300
      });
    }

    function spawnFlame(amount = 4) {
      const f = getFlaskMetrics();
      const fuel = state.contents.includes('alcohol');
      for (let i = 0; i < amount; i++) addParticle('flame', {
        x: f.centerX + (Math.random() - .5) * (fuel ? 33 : 22), y: f.bottomY + 57,
        vx: (Math.random() - .5) * .16, vy: -(0.16 + Math.random() * .16),
        size: fuel ? 3 + Math.random() * 5 : 2 + Math.random() * 3,
        color: i % 3 === 0 ? '#66dfff' : (i % 2 ? '#ff863d' : '#ffd46a'),
        life: 400 + Math.random() * 500, buoyancy: .00018
      });
    }

    // ---------- Материальный слой Canvas: стекло, металл, тени и свет ----------
    function roundedRectPath(x, y, width, height, radius) {
      const r = Math.min(radius, width / 2, height / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + width, y, x + width, y + height, r);
      ctx.arcTo(x + width, y + height, x, y + height, r);
      ctx.arcTo(x, y + height, x, y, r);
      ctx.arcTo(x, y, x + width, y, r);
      ctx.closePath();
    }

    function drawCanvasBurner(time) {
      const f = getFlaskMetrics();
      const baseY = canvasHeight - 26;
      const tankY = baseY - 42;
      const hot = state.isHeating;

      // Мягкая тень на столе и отражённое от пламени пятно света.
      ctx.save();
      const shadow = ctx.createRadialGradient(f.centerX, baseY + 2, 4, f.centerX, baseY + 2, 65);
      shadow.addColorStop(0, hot ? 'rgba(255,151,68,.28)' : 'rgba(0,0,0,.45)');
      shadow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shadow;
      ctx.beginPath(); ctx.ellipse(f.centerX, baseY + 5, 64, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Металлический резервуар спиртовки рисуется поверх CSS-формы мягкими бликами.
      ctx.save();
      roundedRectPath(f.centerX - 29, tankY, 58, 42, 13);
      const tank = ctx.createLinearGradient(f.centerX - 29, tankY, f.centerX + 29, tankY + 20);
      tank.addColorStop(0, 'rgba(19,39,50,.86)'); tank.addColorStop(.27, 'rgba(211,231,235,.52)');
      tank.addColorStop(.48, 'rgba(84,112,123,.7)'); tank.addColorStop(1, 'rgba(8,17,24,.92)');
      ctx.fillStyle = tank; ctx.fill();
      ctx.strokeStyle = 'rgba(218,246,255,.36)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(f.centerX - 18, tankY + 8, 36, 2);
      for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(1,10,16,.78)'; ctx.beginPath(); ctx.arc(f.centerX + 20, tankY + 15 + i * 7, 2, 0, Math.PI * 2); ctx.fill(); }
      // Нижняя ножка и эллиптический отражатель.
      const base = ctx.createLinearGradient(f.centerX - 40, baseY - 19, f.centerX + 40, baseY);
      base.addColorStop(0, '#1a2b36'); base.addColorStop(.45, '#a1b8bf'); base.addColorStop(.65, '#3c535f'); base.addColorStop(1, '#0b131a');
      ctx.fillStyle = base; ctx.beginPath(); ctx.ellipse(f.centerX, baseY, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(224,244,250,.4)'; ctx.stroke();
      ctx.restore();

      if (hot) {
        ctx.save();
        const flicker = Math.sin(time / 120) * 3;
        const glow = ctx.createRadialGradient(f.centerX, f.bottomY + 22, 2, f.centerX, f.bottomY + 22, state.contents.includes('alcohol') ? 58 : 43);
        glow.addColorStop(0, state.contents.includes('copper') ? 'rgba(80,255,185,.45)' : 'rgba(255,142,59,.38)');
        glow.addColorStop(1, 'rgba(255,105,38,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(f.centerX, f.bottomY + 22 + flicker, 60, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    function drawCanvasGlass(time) {
      const f = getFlaskMetrics();
      const stage = els.labStage.getBoundingClientRect();
      const neck = document.querySelector('.flask-neck').getBoundingClientRect();
      const neckX = neck.left - stage.left;
      const neckY = neck.top - stage.top;

      ctx.save();
      // Полупрозрачная внутренняя тень повторяет форму колбы и усиливает ощущение толщины стекла.
      roundedRectPath(f.x + 3, f.y + 2, f.width - 6, f.height - 5, 28);
      ctx.clip();
      const glassShade = ctx.createLinearGradient(f.x, f.y, f.x + f.width, f.y + f.height);
      glassShade.addColorStop(0, 'rgba(124,220,247,.08)');
      glassShade.addColorStop(.42, 'rgba(255,255,255,.08)');
      glassShade.addColorStop(.68, 'rgba(10,55,78,.04)');
      glassShade.addColorStop(1, 'rgba(2,19,32,.32)');
      ctx.fillStyle = glassShade; ctx.fillRect(f.x, f.y, f.width, f.height);
      const edgeShade = ctx.createLinearGradient(f.x, 0, f.x + f.width, 0);
      edgeShade.addColorStop(0, 'rgba(5,38,58,.34)'); edgeShade.addColorStop(.16, 'rgba(255,255,255,.2)');
      edgeShade.addColorStop(.5, 'rgba(255,255,255,0)'); edgeShade.addColorStop(.88, 'rgba(0,35,53,.2)');
      ctx.fillStyle = edgeShade; ctx.fillRect(f.x, f.y, f.width, f.height);
      // Длинный белый блик и маленькая точка отражения.
      ctx.strokeStyle = 'rgba(239,253,255,.38)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(f.x + 24, f.y + 23); ctx.lineTo(f.x + 18, f.y + f.height * .55); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(f.x + 29, f.y + 30 + Math.sin(time / 900) * 4, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Толстый нижний ободок стекла и блик на горлышке.
      ctx.save();
      ctx.strokeStyle = 'rgba(203,245,255,.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(f.centerX, f.bottomY - 4, f.width * .34, 10, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(241,254,255,.44)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(neckX + 11, neckY + 22); ctx.lineTo(neckX + 11, neckY + 72); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(neckX + neck.width / 2, neckY + 10, neck.width / 2 + 4, 4, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    function drawCrystallization(time) {
      if (!state.saltCrystallized || !hasMaterial('salt')) return;
      const f = getFlaskMetrics();
      const y = f.bottomY - 8;
      const crystalColor = state.temperature > 110 ? 'rgba(255,244,216,.92)' : 'rgba(222,247,255,.9)';
      ctx.save();
      // Плотный слой осадка повторяет дно колбы и слегка мерцает.
      const sediment = ctx.createLinearGradient(f.x, y - 13, f.x, y + 5);
      sediment.addColorStop(0, 'rgba(247,252,255,.06)');
      sediment.addColorStop(.35, 'rgba(214,235,239,.42)');
      sediment.addColorStop(1, 'rgba(98,132,145,.7)');
      ctx.fillStyle = sediment;
      ctx.beginPath(); ctx.ellipse(f.centerX, y, f.width * .31, 13, 0, 0, Math.PI * 2); ctx.fill();
      // Небольшие кристаллы с разной высотой и бликом.
      const crystals = [[-.25, 10, 7], [-.16, 16, 10], [-.06, 9, 5], [.03, 19, 12], [.14, 12, 8], [.24, 8, 5], [.32, 14, 7]];
      crystals.forEach(([offset, height, width], index) => {
        const x = f.centerX + f.width * offset;
        const baseY = y + 3;
        ctx.beginPath(); ctx.moveTo(x - width / 2, baseY); ctx.lineTo(x, baseY - height); ctx.lineTo(x + width / 2, baseY); ctx.closePath();
        const crystal = ctx.createLinearGradient(x - width / 2, baseY, x + width / 2, baseY - height);
        crystal.addColorStop(0, 'rgba(132,179,191,.55)'); crystal.addColorStop(.45, crystalColor); crystal.addColorStop(1, 'rgba(255,255,255,.98)');
        ctx.fillStyle = crystal; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.stroke();
        if ((index + Math.floor(time / 900)) % 3 === 0) { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(x, baseY - height + 2, 1.5, 0, Math.PI * 2); ctx.fill(); }
      });
      ctx.restore();
    }

    function drawWave(time) {
      if (state.level < 9) return;
      const f = getFlaskMetrics();
      const y = f.surfaceY;
      const amplitude = 2 + Math.sin(time / 700) * 1.4;
      ctx.save();
      ctx.beginPath();
      for (let x = f.x + 6; x <= f.x + f.width - 6; x += 4) {
        const offset = Math.sin(x / 25 + time / 580) * amplitude + Math.sin(x / 47 + time / 900) * 1.1;
        if (x === f.x + 6) ctx.moveTo(x, y + offset); else ctx.lineTo(x, y + offset);
      }
      ctx.strokeStyle = `${state.currentColor}b8`;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = state.currentColor;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.restore();
    }

    function updateAndDrawParticles(delta, time) {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      drawCanvasBurner(time);
      drawCanvasGlass(time);
      drawCrystallization(time);
      drawWave(time);
      if (state.isHeating) {
        spawnFlame(state.contents.includes('alcohol') ? 2 : 1);
        const hasWater = hasMaterial('water');
        const hasAlcohol = hasMaterial('alcohol');
        const waterBoiling = hasWater && state.temperature >= 100;
        const alcoholBoiling = !hasWater && hasAlcohol && state.temperature >= 78;
        const waterVaporIntensity = waterBoiling ? Math.min(.82, .08 + Math.max(0, state.temperature - 100) * .012) : 0;
        const alcoholVaporIntensity = alcoholBoiling ? Math.min(.82, .12 + Math.max(0, state.temperature - 78) * .014) : 0;
        const vaporIntensity = Math.max(waterVaporIntensity, alcoholVaporIntensity);
        if (vaporIntensity && Math.random() < vaporIntensity) spawnSteam(Math.max(1, Math.ceil(vaporIntensity * 3)));
      }
      if (state.activeReaction?.effect === 'bubbles' && Math.random() < .45) spawnBubbles(2);
      const flask = getFlaskMetrics();
      const dt = Math.min(delta, 34);

      particles = particles.filter((p) => {
        p.life -= dt;
        if (p.life <= 0) return false;
        const previousY = p.y;
        const isInLiquid = p.y > flask.surfaceY && p.y < flask.bottomY;
        // Вязкость тормозит движение внутри жидкости; пузырьки, наоборот, всплывают.
        const drag = isInLiquid ? (p.type === 'bubble' ? .968 : .91) : (p.type === 'flame' ? .985 : .995);
        const gravity = p.type === 'flame' ? -.0004 : (p.type === 'steam' ? -.0002 : .00022);
        const buoyancy = p.type === 'bubble' && isInLiquid ? -.00054 : p.buoyancy;
        p.vy += (gravity + buoyancy) * dt;
        p.vx += Math.sin(p.wobble + time / 700) * .000025 * dt;
        p.vx *= drag; p.vy *= drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.wobble += dt * .004;
        p.rotation += p.spin * dt;

        // Пузырёк достигает поверхности, лопается и создаёт короткий всплеск.
        if (p.type === 'bubble' && previousY < flask.surfaceY && p.y <= flask.surfaceY) {
          p.life = Math.min(p.life, 120);
          p.size *= 1.7;
        }
        // Капля отскакивает от поверхности, чтобы вход в раствор не выглядел плоско.
        if (p.type === 'droplet' && p.y >= flask.surfaceY && previousY < flask.surfaceY) {
          p.y = flask.surfaceY; p.vy *= -.42; p.vx *= .78;
        }
        // Огонь остаётся под дном: он не проходит через стекло колбы.
        if (p.type === 'flame' && p.y <= flask.bottomY + 2) {
          p.y = flask.bottomY + 2; p.vy = Math.min(0, p.vy); p.life = Math.min(p.life, 80);
        }
        // Пар появляется из горлышка и не может «родиться» внутри раствора.
        if (p.type === 'steam' && p.y >= flask.mouthY) {
          p.y = flask.mouthY; p.vy = -Math.abs(p.vy);
        }
        // Не даём частицам проходить сквозь стекло колбы.
        if (isInLiquid && (p.x < flask.x + 8 || p.x > flask.x + flask.width - 8)) p.vx *= -.72;

        const progress = p.life / p.maxLife;
        p.alpha = p.type === 'bubble' ? Math.min(1, (1 - progress) * 5, progress * 5) : progress;
        ctx.save();
        ctx.globalAlpha = p.alpha * (p.type === 'steam' ? .55 : 1);
        if (p.type === 'bubble') {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.strokeStyle = p.color; ctx.lineWidth = 1.15; ctx.shadowColor = p.color; ctx.shadowBlur = 8; ctx.stroke();
          ctx.beginPath(); ctx.arc(p.x - p.size * .3, p.y - p.size * .35, Math.max(.5, p.size * .18), 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
          if (progress < .12) { ctx.globalAlpha = p.alpha * 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 1.8, 0, Math.PI * 2); ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
        } else if (p.type === 'droplet') {
          ctx.beginPath(); ctx.ellipse(p.x, p.y, p.size * .7, p.size * 1.35, p.rotation, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = 8; ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(p.x + Math.sin(p.wobble) * 2, p.y, p.size * (p.type === 'steam' ? 1.15 : 1), 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = p.type === 'flame' ? 13 : 12; ctx.fill();
        }
        ctx.restore();
        return p.y > -35 && p.y < canvasHeight + 70;
      });
    }

    // ---------- Отрисовка полки и состояние интерфейса ----------
    function renderInventory() {
      els.inventory.innerHTML = Object.entries(inventory).map(([key, item]) => `
        <button class="substance-card ${state.seenSubstances.has(key) ? 'is-seen' : ''}" style="--substance-color:${item.color}" data-substance="${key}" draggable="true" type="button" aria-label="Открыть факты: ${item.name}">
          <span class="substance-icon" aria-hidden="true">${item.icon}</span>
          <span class="substance-name">${item.name}</span>
          <span class="substance-meta">${item.formula.split('·')[0].trim()}</span>
        </button>`).join('');

      els.inventory.querySelectorAll('.substance-card').forEach((card) => {
        const key = card.dataset.substance;
        card.addEventListener('click', () => openFacts(key));
        card.addEventListener('dragstart', (event) => {
          event.dataTransfer.setData('text/plain', key);
          event.dataTransfer.effectAllowed = 'copy';
          card.classList.add('is-dragging');
        });
        card.addEventListener('dragend', () => card.classList.remove('is-dragging'));
        card.addEventListener('pointerdown', startPointerDrag);
      });
      els.seenLabel.textContent = `${state.seenSubstances.size} / ${Object.keys(inventory).length} изучено`;
    }

    function renderTemperatureReadout() {
      const temperature = Math.round(state.temperature);
      const hasWater = hasMaterial('water');
      const hasAlcohol = hasMaterial('alcohol');
      els.temperatureValue.textContent = `${temperature} °C`;
      els.temperatureFill.style.width = `${Math.max(2, Math.min(100, ((temperature - 20) / 80) * 100))}%`;
      if (hasWater && temperature >= 100) {
        const intensity = Math.max(1, Math.round(1 + (temperature - 100) / 25));
        els.temperatureState.textContent = `кипение воды · интенсивность ×${intensity}`;
      } else if (!hasWater && hasAlcohol && temperature >= 78) {
        els.temperatureState.textContent = 'кипение спирта · испарение';
      }
      else if (state.isHeating) els.temperatureState.textContent = 'спиртовка включена · температура растёт';
      else if (temperature > 24) els.temperatureState.textContent = 'смесь постепенно остывает';
      else els.temperatureState.textContent = 'комнатная температура';
    }

    function renderState() {
      const volume = Math.round(totalVolume() * 10) / 10;
      els.liquid.style.height = `${Math.max(4, Math.min(82, state.level))}%`;
      els.liquid.style.setProperty('--liquid-color', state.currentColor);
      els.flaskVolume.textContent = `${volume} мл · ${state.contents.length ? `${state.contents.length} образца` : 'пусто'}`;
      renderTemperatureReadout();
      els.burner.classList.toggle('is-on', state.isHeating);
      els.burner.classList.toggle('is-fuel', state.isHeating && state.contents.includes('alcohol'));
      els.heatButton.classList.toggle('is-on', state.isHeating);
      els.heatButton.setAttribute('aria-pressed', String(state.isHeating));
      els.heatButton.textContent = state.isHeating ? '⏹ Выключить нагрев' : '🔥 Включить нагрев';
      els.statusText.textContent = state.isHeating ? 'Нагрев включён' : (state.activeReaction ? 'Реакция наблюдается' : 'Система готова');
      els.experimentState.textContent = state.isHeating ? 'идёт нагрев' : (state.contents.length ? 'образцы в колбе' : 'ожидание образца');
      els.reactionCount.textContent = `${state.discovered.size} / ${Object.keys(reactionTable).length}`;
      els.journalCount.textContent = els.journal.querySelectorAll('.journal-entry').length;
      updateAchievements();
    }

    function updateAchievements() {
      $('#achievementFirst').classList.toggle('unlocked', state.discovered.size >= 1);
      $('#achievementFive').classList.toggle('unlocked', state.discovered.size >= 5);
      $('#achievementAll').classList.toggle('unlocked', state.seenSubstances.size >= Object.keys(inventory).length);
    }

    // ---------- Журнал и уведомления ----------
    function addJournal(text, reaction = false) {
      const empty = els.journal.querySelector('.journal-empty');
      if (empty) empty.remove();
      const entry = document.createElement('div');
      entry.className = `journal-entry ${reaction ? 'reaction' : ''}`;
      entry.innerHTML = `<div class="journal-time">${new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div><p class="journal-text">${text}</p>`;
      els.journal.prepend(entry);
      while (els.journal.children.length > 20) els.journal.lastElementChild.remove();
      renderState();
    }

    function showToast(title, message) {
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<strong>${title}</strong><br>${message}`;
      els.toastStack.appendChild(toast);
      setTimeout(() => toast.remove(), 3600);
    }

    // ---------- Факты о веществе ----------
    function openFacts(key) {
      const item = inventory[key];
      state.modalSubstance = key;
      state.seenSubstances.add(key);
      els.factHero.style.setProperty('--modal-color', item.accent);
      els.factIcon.textContent = item.icon;
      els.factTitle.textContent = item.name;
      els.factFormula.textContent = item.formula;
      els.factIntro.textContent = item.intro;
      els.factWhere.textContent = item.where;
      els.factInteresting.textContent = item.interesting;
      els.factUses.textContent = item.uses;
      els.factModal.classList.add('is-open');
      renderInventory();
      renderState();
      setTimeout(() => els.closeModal.focus(), 40);
    }

    function closeFacts() {
      els.factModal.classList.remove('is-open');
      state.modalSubstance = null;
    }

    // ---------- Реакции ----------
    function getSignature(keys) { return [...new Set(keys)].sort().join('+'); }

    function totalVolume() {
      return Object.values(state.volumes).reduce((sum, value) => sum + Math.max(0, value), 0);
    }

    function volumeToLevel(volume) {
      return Math.min(78, 8 + volume * 1.45);
    }

    function hasMaterial(key) {
      return state.contents.includes(key) && (state.volumes[key] ?? 0) > 0.05;
    }

    function evaporateAtBoiling(delta) {
      if (!state.isHeating) return;
      const waterBoiling = hasMaterial('water') && state.temperature >= 100;
      const alcoholBoiling = hasMaterial('alcohol') && !hasMaterial('water') && state.temperature >= 78;
      const waterSuperheat = Math.max(0, state.temperature - 100);
      const alcoholSuperheat = Math.max(0, state.temperature - 78);
      // Чем выше температура над точкой кипения, тем быстрее уходит объём.
      const waterRate = 0.00008 * Math.pow(1 + waterSuperheat / 35, 1.35);
      const alcoholRate = 0.00018 * Math.pow(1 + alcoholSuperheat / 28, 1.25);
      const waterBefore = state.volumes.water || 0;
      if (waterBoiling) state.volumes.water = Math.max(0, state.volumes.water - delta * waterRate);
      if (alcoholBoiling) state.volumes.alcohol = Math.max(0, state.volumes.alcohol - delta * alcoholRate);
      if (waterBoiling && waterBefore > 0.05 && state.volumes.water <= 0.05 && state.saltDissolved && hasMaterial('salt')) {
        state.saltCrystallized = true;
        state.saltDissolved = false;
        addJournal('❄ Вода полностью испарилась: соль кристаллизовалась и осела на дне колбы.', true);
        showToast('Кристаллизация', 'На дне образовался соляной осадок.');
      }
      if (waterBoiling || alcoholBoiling) state.targetLevel = volumeToLevel(totalVolume());
    }

    function findReaction() {
      for (const reaction of Object.values(reactionTable)) {
        const hasIngredients = reaction.ingredients.every((key) => hasMaterial(key));
        const conditionOk = (!reaction.needsHeat || state.isHeating) && (!reaction.needsTime || state.reactionTimer >= 4500);
        if (hasIngredients && conditionOk) return reaction;
      }
      return null;
    }

    function blendColors(keys) {
      const rgb = keys.map((key) => {
        const hex = inventory[key].color.replace('#', '');
        return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
      });
      if (!rgb.length) return '#4ea6c9';
      const average = rgb.reduce((acc, color) => acc.map((value, index) => value + color[index]), [0, 0, 0]).map((value) => Math.round(value / rgb.length));
      return `#${average.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
    }

    function applyReaction(reaction) {
      const signature = reaction.id;
      state.activeReaction = reaction;
      if (reaction.id === 'salt-water') state.saltDissolved = true;
      if (reaction.heatBoost) {
        state.temperature += reaction.heatBoost;
        recordTemperatureSample('H₂SO₄ + вода');
      }
      state.targetColor = reaction.color;
      if (state.lastReactionSignature !== signature) {
        state.lastReactionSignature = signature;
        state.discovered.add(signature);
        addJournal(`Реакция: <strong>${reaction.result}</strong>`, true);
        showToast('Реакция открыта', reaction.message);
        if (state.discovered.size === 1) showToast('Ачивка получена', 'Первая реакция — отличный старт!');
        if (state.discovered.size === 5) showToast('Ачивка получена', 'Пять реакций открыто. Лаборатория оживает!');
      }
      if (reaction.effect === 'bubbles') spawnBubbles(25);
      if (reaction.effect === 'dissolve') spawnBubbles(8);
      if (reaction.effect === 'rust') spawnSteam(6);
      if (reaction.effect === 'green-flame') spawnFlame(24);
      if (reaction.effect === 'fuel-flame') spawnFlame(30);
      renderState();
    }

    function maybeReact() {
      const reaction = findReaction();
      if (reaction) applyReaction(reaction);
      else {
        state.activeReaction = null;
        state.lastReactionSignature = '';
        state.targetColor = blendColors(state.contents);
      }
    }

    function addSubstance(key, source = 'Кнопка') {
      if (state.isClearing || !inventory[key]) return;
      const item = inventory[key];
      state.seenSubstances.add(key);
      state.contents.push(key);
      state.volumes[key] = (state.volumes[key] || 0) + item.volume;
      if (key === 'water' && hasMaterial('salt') && state.saltCrystallized) {
        state.saltCrystallized = false;
        state.saltDissolved = true;
        addJournal('💧 Вода снова растворяет соляные кристаллы.');
      }
      if (key === 'water' && hasMaterial('salt')) state.saltDissolved = true;
      spawnPour();
      state.targetLevel = volumeToLevel(totalVolume());
      state.targetColor = blendColors(state.contents);
      state.reactionTimer = 0;
      addJournal(`${item.icon} Добавлено вещество: <strong>${item.name}</strong> <span style="color:var(--muted)">(${source})</span>`);
      if (key === 'vinegar' || key === 'soda') spawnBubbles(5);
      maybeReact();
      renderInventory();
      renderState();
    }

    // ---------- Drag-and-drop: мышь и палец ----------
    function isInsideFlask(clientX, clientY) {
      const rect = els.flaskZone.getBoundingClientRect();
      return clientX >= rect.left - 18 && clientX <= rect.right + 18 && clientY >= rect.top - 18 && clientY <= rect.bottom + 18;
    }

    function startPointerDrag(event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const card = event.currentTarget;
      state.pointerDrag = { key: card.dataset.substance, startX: event.clientX, startY: event.clientY, moved: false, card };
      card.setPointerCapture?.(event.pointerId);
    }

    function movePointerDrag(event) {
      if (!state.pointerDrag) return;
      const drag = state.pointerDrag;
      const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
      if (distance > 8) {
        drag.moved = true;
        drag.card.classList.add('is-dragging');
        els.flaskZone.classList.toggle('is-over', isInsideFlask(event.clientX, event.clientY));
        event.preventDefault();
      }
    }

    function endPointerDrag(event) {
      if (!state.pointerDrag) return;
      const drag = state.pointerDrag;
      drag.card.classList.remove('is-dragging');
      els.flaskZone.classList.remove('is-over');
      if (drag.moved && isInsideFlask(event.clientX, event.clientY)) addSubstance(drag.key, 'Перетаскивание');
      else if (!drag.moved) openFacts(drag.key);
      state.pointerDrag = null;
    }

    // ---------- Кнопки и управление ----------
    function toggleHeat() {
      state.isHeating = !state.isHeating;
      if (state.isHeating) {
        addJournal('🔥 Спиртовка включена: температура повышается.');
        if (state.contents.includes('copper') || state.contents.includes('alcohol')) maybeReact();
        showToast('Нагрев включён', state.contents.includes('alcohol') ? 'Спирт готов к горению.' : 'Проверь, изменится ли реакция.');
      } else {
        addJournal('⏹ Спиртовка выключена.');
        state.activeReaction = findReaction();
      }
      renderState();
    }

    function clearFlask() {
      if (!state.contents.length || state.isClearing) return;
      state.isClearing = true;
      els.flaskBody.classList.add('is-draining');
      state.targetLevel = 0;
      addJournal('↺ Колба опустошена. Можно начинать новый опыт.');
      setTimeout(() => {
        state.contents = [];
        state.volumes = {};
        state.saltDissolved = false;
        state.saltCrystallized = false;
        state.targetLevel = 8;
        state.targetColor = '#4ea6c9';
        state.activeReaction = null;
        state.lastReactionSignature = '';
        state.reactionTimer = 0;
        resetTemperatureHistory();
        state.isClearing = false;
        els.flaskBody.classList.remove('is-draining');
        renderState();
      }, 760);
    }

    els.temperatureChart.addEventListener('pointermove', updateTemperatureChartHover);
    els.temperatureChart.addEventListener('pointerleave', hideTemperatureChartHover);
    els.temperatureChart.addEventListener('pointercancel', hideTemperatureChartHover);
    els.heatButton.addEventListener('click', toggleHeat);
    els.clearButton.addEventListener('click', clearFlask);
    els.closeModal.addEventListener('click', closeFacts);
    els.factModal.addEventListener('click', (event) => { if (event.target === els.factModal) closeFacts(); });
    els.modalAddButton.addEventListener('click', () => { if (state.modalSubstance) { addSubstance(state.modalSubstance, 'Карточка фактов'); closeFacts(); } });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeFacts(); });
    document.addEventListener('pointermove', movePointerDrag, { passive: false });
    document.addEventListener('pointerup', endPointerDrag);
    els.flaskZone.addEventListener('dragover', (event) => { event.preventDefault(); els.flaskZone.classList.add('is-over'); });
    els.flaskZone.addEventListener('dragleave', () => els.flaskZone.classList.remove('is-over'));
    els.flaskZone.addEventListener('drop', (event) => { event.preventDefault(); els.flaskZone.classList.remove('is-over'); const key = event.dataTransfer.getData('text/plain'); if (key) addSubstance(key, 'Drag-and-drop'); });

    // ---------- Главный цикл: плавно меняет уровень, цвет и рисует частицы ----------
    function hexToRgb(hex) {
      const value = hex.replace('#', '');
      return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
    }
    function mixHex(from, to, amount) {
      const a = hexToRgb(from), b = hexToRgb(to);
      const result = a.map((value, index) => Math.round(value + (b[index] - value) * amount));
      return `#${result.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
    }

    function animate(time = 0) {
      const delta = Math.min(40, time - (state.lastFrame || time));
      state.lastFrame = time;
      state.level += (state.targetLevel - state.level) * Math.min(1, delta * .006);
      state.currentColor = mixHex(state.currentColor, state.targetColor, Math.min(1, delta * .0032));
      if (state.isHeating) {
        const thermalMass = hasMaterial('water') ? .78 : 1;
        const fuelBoost = hasMaterial('alcohol') ? 1.18 : 1;
        // Нагрев начинается медленно, но при высокой температуре становится мощнее.
        const heatRate = (.00062 + Math.max(0, state.temperature) * .000009) * fuelBoost * thermalMass;
        state.temperature += heatRate * delta;
      } else {
        // После выключения температура плавно возвращается к комнатной.
        state.temperature += (21 - state.temperature) * Math.min(1, delta * .0009);
      }
      evaporateAtBoiling(delta);
      state.temperatureElapsed += delta / 1000;
      if (state.temperatureElapsed - state.lastTemperatureSample >= .25) {
        state.lastTemperatureSample = state.temperatureElapsed;
        recordTemperatureSample();
      }
      renderTemperatureReadout();
      if (state.contents.length) state.reactionTimer += delta;
      if (state.activeReaction?.needsTime && state.reactionTimer > 4500) maybeReact();
      els.liquid.style.height = `${Math.max(4, Math.min(82, state.level))}%`;
      els.liquid.style.setProperty('--liquid-color', state.currentColor);
      updateAndDrawParticles(delta || 16, time);
      requestAnimationFrame(animate);
    }

    // ---------- Старт ----------
    window.addEventListener('resize', () => { resizeCanvas(); resizeTemperatureChart(); });
    resizeCanvas();
    resizeTemperatureChart();
    renderInventory();
    renderState();
    addJournal('Система запущена. Выбери вещество на полке, чтобы узнать о нём больше.');
    requestAnimationFrame(animate);
