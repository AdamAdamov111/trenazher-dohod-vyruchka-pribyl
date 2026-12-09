(function () {
  'use strict';

  /*
   * Шесть учебных ситуаций.
   * options — три варианта ответа, correct — индекс правильного (с нуля),
   * answer — правильное слово для фразы «Правильный ответ — …»,
   * explanation — пояснение, которое показывается после выбора.
   * Чтобы заменить ситуацию, достаточно поправить текст в этом массиве.
   */
  var QUESTIONS = [
    {
      question:
        'Кофейня за день продала напитков и выпечки на 80 000 ₽. Расходы на зерно, аренду и зарплату пока никто не считал. Каким словом точнее всего назвать эту сумму?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Выручка — это все деньги, полученные от продажи товаров и услуг, ещё до вычета каких-либо расходов. Кофейня продала на 80 000 ₽ — ровно столько и составляет её дневная выручка. Прибылью эту сумму назвать нельзя: пока расходы не вычтены, неизвестно, осталось ли у кофейни хоть что-нибудь. Слово «доход» здесь слишком общее: оно охватывает любые поступления, а не только деньги от продаж.'
    },
    {
      question:
        'За месяц магазин продал товаров на 1 200 000 ₽. На закупку, аренду и зарплату ушло 950 000 ₽. Как называются оставшиеся 250 000 ₽?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 2,
      answer: 'прибыль',
      explanation:
        'Прибыль — это то, что остаётся, когда из полученного вычли потраченное. В этой ситуации 1 200 000 ₽ — выручка магазина, 950 000 ₽ — его расходы, а разница в 250 000 ₽ и есть прибыль. Поэтому большая выручка сама по себе ещё не говорит об успехе: окажись расходы выше, магазин при тех же продажах получил бы не прибыль, а убыток.'
    },
    {
      question:
        'Анна работает экономистом, сдаёт квартиру и получает проценты по вкладу. Каким словом назвать все эти поступления вместе?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 0,
      answer: 'доход',
      explanation:
        'Доход — самое широкое из трёх слов: так называют любые поступления, которые получает человек, организация или государство. Зарплата, арендная плата и проценты по вкладу вместе составляют доход Анны. Выручкой их не назовёшь, потому что выручка — это деньги от продажи товаров или услуг, а зарплата и проценты к продажам не относятся. О прибыли же говорят тогда, когда из доходов вычитают расходы. Не случайно и налог, который платят граждане, называется налогом на доходы физических лиц.'
    },
    {
      question:
        'Журналист пишет: «Компания заработала за год 5 млрд рублей». Из отчётности видно, что на 5 млрд компания продала продукции, а её расходы составили 5,2 млрд. Каким словом следует назвать эти 5 млрд, чтобы не ввести читателя в заблуждение?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Глагол «заработала» читатель почти наверняка поймёт как «получила прибыль», хотя на деле компания закончила год с убытком в 200 млн рублей. Пять миллиардов — это выручка, то есть сумма продаж до вычета расходов. Точная фраза звучала бы так: «Выручка компании за год составила 5 млрд рублей». Назвать эту сумму прибылью — значит изменить смысл на противоположный, а слово «доход» оставило бы ту же двусмысленность, что и «заработала».'
    },
    {
      question:
        'Налоги, пошлины и другие поступления в казну образуют … федерального бюджета. Какое слово здесь пропущено?',
      options: ['Доходы', 'Выручку', 'Прибыль'],
      correct: 0,
      answer: 'доходы',
      explanation:
        'В бюджетной сфере закреплён термин «доходы бюджета» — именно так он записан в Бюджетном кодексе Российской Федерации. Собирая налоги, государство ничего не продаёт, поэтому о выручке речи быть не может. Не подходит и «прибыль»: бюджет не коммерческое предприятие, и превышение его доходов над расходами называется профицитом, а не прибылью.'
    },
    {
      question:
        'У двух пекарен одинаковые продажи — по 3 млн ₽ в месяц. Первая тратит на работу 2,9 млн ₽, вторая — 2,4 млн ₽. Какой показатель у второй пекарни выше?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 2,
      answer: 'прибыль',
      explanation:
        'Выручка у пекарен одинаковая — по 3 млн ₽, ведь продают они на одну и ту же сумму. Различается то, что остаётся после вычета расходов: у первой пекарни это 100 тысяч рублей, у второй — 600 тысяч. Эта разница и называется прибылью. Ситуация наглядно показывает, почему три слова нельзя подменять друг другом: при равной выручке результат работы может отличаться в шесть раз.'
    }
  ];

  var TOTAL = QUESTIONS.length;

  // Неразрывные пробелы, чтобы короткие слова и суммы не отрывались при переносе строк.
  function typo(text) {
    return text
      .replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
      .replace(/(\d) (₽|млн|млрд|тысяч)/g, '$1 $2')
      .replace(/(млн|млрд) (₽|рублей)/g, '$1 $2')
      .replace(/(^|[\s(«])(в|во|к|ко|с|со|о|об|у|и|а|но|на|по|за|из|от|до|не|ни|её|их|В|К|С|О|У|И|А|На|По|За|Из|От|До|Не) (?=\S)/g, '$1$2 ')
      .replace(/ (же|бы|ли)(?=[\s,.:;!?»]|$)/g, ' $1')
      .replace(/ —/g, ' —');
  }

  var MARK_SVG =
    '<span class="option__mark" aria-hidden="true">' +
    '<svg class="mark-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.6 3.6 7.4-8"/></svg>' +
    '<svg class="mark-cross" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>' +
    '</span>';

  // Иллюстрации к ситуациям: кофейня, магазин, человек, газета, государство, пекарня.
  var ICONS = [
    '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z"/><path d="M16 10.5h1.5a2.25 2.25 0 0 1 0 4.5H16"/><path d="M8.5 3v3M12.5 3v3"/>',
    '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>',
    '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9.5h8M8 13h8M8 16h5"/>',
    '<path d="M3 10l9-5.5 9 5.5"/><path d="M5.5 10v8M9.8 10v8M14.2 10v8M18.5 10v8"/><path d="M3 19h18"/>',
    '<path d="M5 11a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4c0 1-.6 1.8-1.5 2.2V18a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-4.8C5.6 12.8 5 12 5 11z"/><path d="M10 10.5v2M14 10.5v2"/>'
  ];

  function icon(index) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      ICONS[index] +
      '</svg>'
    );
  }

  var quiz = document.getElementById('quiz');
  var stepsNav = document.getElementById('steps');
  var steps = [];

  // Состояние текущей попытки: индекс выбранного варианта или null.
  var answers = new Array(TOTAL).fill(null);
  var cards = [];
  var resultCard = null;
  var finaleNode = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildCard(data, index) {
    var card = el('article', 'card');
    card.id = 'question-' + (index + 1);

    var head = el('div', 'card__head');
    var number = el('p', 'card__number', 'Вопрос ' + (index + 1) + ' из ' + TOTAL);
    var picture = el('span', 'card__icon');
    picture.setAttribute('aria-hidden', 'true');
    picture.innerHTML = icon(index);
    head.appendChild(number);
    head.appendChild(picture);
    var question = el('h2', 'card__question', typo(data.question));
    question.id = 'question-title-' + (index + 1);

    var options = el('div', 'options');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-labelledby', question.id);

    var buttons = data.options.map(function (label, optionIndex) {
      var button = el('button', 'option');
      button.type = 'button';
      button.innerHTML = '<span class="option__label"></span>' + MARK_SVG;
      button.firstChild.textContent = label;
      button.addEventListener('click', function () {
        choose(index, optionIndex);
      });
      options.appendChild(button);
      return button;
    });

    var feedback = el('div', 'feedback');
    feedback.setAttribute('aria-live', 'polite');
    var inner = el('div', 'feedback__inner');
    var content = el('div', 'feedback__content');
    var verdict = el('p', 'feedback__verdict');
    var text = el('p', 'feedback__text');
    content.appendChild(verdict);
    content.appendChild(text);
    inner.appendChild(content);
    feedback.appendChild(inner);

    card.appendChild(head);
    card.appendChild(question);
    card.appendChild(options);
    card.appendChild(feedback);

    return { root: card, buttons: buttons, verdict: verdict, text: text };
  }

  function choose(index, optionIndex) {
    // Ответ фиксируется: выбрать другой вариант в этой попытке нельзя.
    if (answers[index] !== null) return;
    answers[index] = optionIndex;

    var data = QUESTIONS[index];
    var card = cards[index];
    var isCorrect = optionIndex === data.correct;

    card.buttons.forEach(function (button, i) {
      button.setAttribute('aria-disabled', 'true');
      if (i === data.correct) button.classList.add('is-correct');
      if (i === optionIndex) {
        button.classList.add('is-picked');
        button.setAttribute('aria-pressed', 'true');
        if (!isCorrect) button.classList.add('is-wrong');
      }
    });

    card.verdict.textContent = isCorrect
      ? 'Верно.'
      : 'Неверно. Правильный ответ — «' + data.answer + '».';
    card.text.textContent = typo(data.explanation);

    card.root.classList.add('is-answered', isCorrect ? 'is-correct' : 'is-wrong');

    updateProgress();

    if (answers.every(function (a) { return a !== null; })) {
      showResult();
    }
  }

  function countCorrect() {
    return answers.reduce(function (sum, answer, i) {
      return sum + (answer === QUESTIONS[i].correct ? 1 : 0);
    }, 0);
  }

  // Точки вверху страницы: показывают, на какие вопросы уже дан ответ и верно ли.
  function updateProgress() {
    steps.forEach(function (step, i) {
      var answer = answers[i];
      step.classList.toggle('is-correct', answer !== null && answer === QUESTIONS[i].correct);
      step.classList.toggle('is-wrong', answer !== null && answer !== QUESTIONS[i].correct);
      var state = answer === null ? 'нет ответа' : answer === QUESTIONS[i].correct ? 'верно' : 'неверно';
      step.setAttribute('aria-label', 'Вопрос ' + (i + 1) + ': ' + state);
    });
  }

  function updateCurrentStep() {
    var middle = window.innerHeight / 2;
    var current = 0;
    var best = Infinity;
    cards.forEach(function (card, i) {
      var rect = card.root.getBoundingClientRect();
      var distance = Math.abs((rect.top + rect.bottom) / 2 - middle);
      if (distance < best) {
        best = distance;
        current = i;
      }
    });
    steps.forEach(function (step, i) {
      step.classList.toggle('is-current', i === current);
    });
  }

  function money(thousands) {
    return (thousands * 1000).toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
  }

  // Мини-калькулятор: показывает, как при той же выручке меняется прибыль.
  function buildLab() {
    var MAX = 2000;
    var lab = el('section', 'lab reveal reveal--late');
    lab.innerHTML =
      '<h2 class="lab__title">Попробуйте сами</h2>' +
      '<p class="lab__lead">Двигайте ползунки и\u00a0следите, как при одной и\u00a0той\u00a0же выручке меняется прибыль.</p>' +
      '<div class="lab__controls">' +
      '<div class="lab__control"><label for="lab-revenue">Выручка <output id="lab-revenue-out"></output></label>' +
      '<input type="range" id="lab-revenue" min="100" max="' + MAX + '" step="50" value="1200"></div>' +
      '<div class="lab__control"><label for="lab-costs">Расходы <output id="lab-costs-out"></output></label>' +
      '<input type="range" id="lab-costs" min="0" max="' + MAX + '" step="50" value="950"></div>' +
      '</div>' +
      '<div class="lab__bars" aria-hidden="true">' +
      '<div class="bar"><span>Выручка</span><div class="bar__track"><div class="bar__fill" data-bar="revenue"></div></div></div>' +
      '<div class="bar"><span>Расходы</span><div class="bar__track"><div class="bar__fill bar__fill--costs" data-bar="costs"></div></div></div>' +
      '<div class="bar"><span data-bar-label>Прибыль</span><div class="bar__track"><div class="bar__fill bar__fill--profit" data-bar="result"></div></div></div>' +
      '</div>' +
      '<p class="lab__summary" aria-live="polite"></p>' +
      '<p class="lab__note">А\u00a0доход шире выручки: к\u00a0деньгам от\u00a0продаж в\u00a0нём добавляются проценты по\u00a0вкладам, арендная плата и\u00a0другие поступления.</p>';

    var revenue = lab.querySelector('#lab-revenue');
    var costs = lab.querySelector('#lab-costs');
    var revenueOut = lab.querySelector('#lab-revenue-out');
    var costsOut = lab.querySelector('#lab-costs-out');
    var revenueBar = lab.querySelector('[data-bar="revenue"]');
    var costsBar = lab.querySelector('[data-bar="costs"]');
    var resultBar = lab.querySelector('[data-bar="result"]');
    var resultLabel = lab.querySelector('[data-bar-label]');
    var summary = lab.querySelector('.lab__summary');

    function render() {
      var r = Number(revenue.value);
      var c = Number(costs.value);
      var diff = r - c;
      var loss = diff < 0;

      revenueOut.textContent = money(r);
      costsOut.textContent = money(c);
      revenueBar.style.width = (r / MAX) * 100 + '%';
      costsBar.style.width = (c / MAX) * 100 + '%';
      resultBar.style.width = (Math.abs(diff) / MAX) * 100 + '%';
      resultBar.classList.toggle('bar__fill--loss', loss);
      resultBar.classList.toggle('bar__fill--profit', !loss);
      resultLabel.textContent = loss ? 'Убыток' : 'Прибыль';

      var tail;
      if (diff === 0) {
        tail = '<strong>прибыли нет</strong>: всё заработанное ушло на\u00a0расходы.';
      } else if (loss) {
        tail = '<strong class="is-loss">убыток ' + money(-diff) + '</strong>. Продажи есть, а\u00a0прибыли нет.';
      } else {
        tail = '<strong class="is-profit">прибыль ' + money(diff) + '</strong>.';
      }
      summary.innerHTML = 'Выручка ' + money(r) + ' минус расходы ' + money(c) + '\u00a0— это ' + tail;
    }

    revenue.addEventListener('input', render);
    costs.addEventListener('input', render);
    render();
    return lab;
  }

  function resultNote(score) {
    if (score === TOTAL) return 'Все ответы правильные: вы уверенно различаете эти три слова.';
    if (score >= 4) return 'Хороший результат. Перечитайте пояснения к ошибкам — и различия станут очевидными.';
    if (score >= 2) return 'Слова пока путаются. Пояснения под вопросами помогут разобраться, чем они отличаются.';
    return 'Не страшно: прочитайте пояснения под вопросами и попробуйте ещё раз.';
  }

  function showResult() {
    if (resultCard) return;
    var score = countCorrect();

    var CIRCLE = 2 * Math.PI * 42;
    var finale = el('div', 'finale');
    resultCard = el('section', 'result reveal');
    resultCard.id = 'result';
    resultCard.setAttribute('aria-live', 'polite');

    var ring = el('div', 'ring');
    ring.setAttribute('aria-hidden', 'true');
    ring.innerHTML =
      '<svg viewBox="0 0 96 96" fill="none" stroke-width="6">' +
      '<circle class="ring__track" cx="48" cy="48" r="42"/>' +
      '<circle class="ring__value" cx="48" cy="48" r="42" stroke-linecap="round" stroke-dasharray="' + CIRCLE + '" stroke-dashoffset="' + CIRCLE + '"/>' +
      '</svg><span class="ring__text">' + score + '/' + TOTAL + '</span>';
    var ringValue = ring.querySelector('.ring__value');
    resultCard.appendChild(ring);

    var label = el('h2', 'result__label', 'Результат теста');
    var scoreLine = el(
      'p',
      'result__score',
      'Вы ответили правильно на ' + score + ' из ' + TOTAL + ' вопросов'
    );
    var note = el('p', 'result__note', typo(resultNote(score)));
    var button = el('button', 'result__button', 'Решить ещё раз');
    button.type = 'button';
    button.addEventListener('click', restart);

    resultCard.appendChild(label);
    resultCard.appendChild(scoreLine);
    resultCard.appendChild(note);
    resultCard.appendChild(button);
    var lab = buildLab();
    finale.appendChild(resultCard);
    finale.appendChild(lab);
    quiz.appendChild(finale);
    finaleNode = finale;

    // Даём браузеру отрисовать исходное состояние, затем запускаем появление.
    var node = resultCard;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        node.classList.add('is-visible');
        lab.classList.add('is-visible');
        ringValue.style.strokeDashoffset = String(CIRCLE * (1 - score / TOTAL));
        node.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
      });
    });
  }

  function scrollBehavior() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return reduce ? 'auto' : 'smooth';
  }

  function restart() {
    answers = new Array(TOTAL).fill(null);

    cards.forEach(function (card) {
      card.root.classList.remove('is-answered', 'is-correct', 'is-wrong');
      card.buttons.forEach(function (button) {
        button.classList.remove('is-correct', 'is-wrong', 'is-picked');
        button.removeAttribute('aria-disabled');
        button.removeAttribute('aria-pressed');
      });
    });

    if (finaleNode) {
      finaleNode.remove();
      finaleNode = null;
      resultCard = null;
    }

    updateProgress();
    cards[0].root.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    cards[0].buttons[0].focus({ preventScroll: true });
  }

  QUESTIONS.forEach(function (data, index) {
    var card = buildCard(data, index);
    cards.push(card);
    quiz.appendChild(card.root);
  });

  QUESTIONS.forEach(function (data, index) {
    var step = el('button', 'step');
    step.type = 'button';
    step.addEventListener('click', function () {
      cards[index].root.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    });
    stepsNav.appendChild(step);
    steps.push(step);
  });

  var ticking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        updateCurrentStep();
      });
    },
    { passive: true }
  );
  window.addEventListener('resize', updateCurrentStep);

  updateProgress();
  updateCurrentStep();
})();
