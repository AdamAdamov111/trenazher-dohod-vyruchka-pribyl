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
        'Пекарня за день продала хлеба и булочек на 40 000 рублей. Как точнее всего назвать эти деньги?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Слово «выручка» образовано от глагола «выручить», а в нём спрятана рука. Сначала этот глагол значил «освободить, вызволить», и только в XVII веке так стали говорить о деньгах. Продавец вложил деньги в товар, отдал товар покупателю и вызволил свои деньги обратно. Поэтому выручкой называют только то, что получено за проданное. Расходы на муку и аренду здесь ещё не вычтены, так что о прибыли говорить рано. В учёте определение то же: выручка это поступления от продажи товаров, работ и услуг.'
    },
    {
      question:
        'В тот же день банк начислил пекарне 5 000 рублей процентов по вкладу. Каким словом назвать все 45 000 рублей, которые поступили за день?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 0,
      answer: 'доход',
      explanation:
        'В слове «доход» приставка до- и корень ход. Владимир Даль объяснял его так: это то, что доходит до рук, приходит в руки. Слово называет сам факт поступления и не спрашивает, откуда деньги пришли. Проценты по вкладу пекарня не выручала за товар, поэтому выручкой их назвать нельзя, а вот до рук они дошли. Доход шире выручки: в него входят и деньги за проданное, и всё остальное, что поступило.'
    },
    {
      question:
        'За этот день пекарня потратила 38 000 рублей на муку, зарплату и аренду. От 45 000 рублей осталось 7 000. Что это?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 2,
      answer: 'прибыль',
      explanation:
        '«Прибыль» происходит от глагола «прибыть» в старом значении «увеличиться, прибавиться». Так до сих пор говорят о реке: вода прибыла. Прибылью называют не то, что пришло, а то, насколько стало больше. Чтобы её узнать, нужно сравнить, сколько пришло и сколько ушло. Пришло 45 000 рублей, ушло 38 000, приросло 7 000. В экономике то же самое записано формулой: прибыль равна доходам минус расходы.'
    },
    {
      question:
        'В словаре Даля записана пословица: «День на убыль, ночь на …». Какое из трёх слов здесь стоит?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 2,
      answer: 'прибыль',
      explanation:
        'Пословица говорит не о деньгах, а о времени: день становится короче, ночь длиннее. В этом и состоит исходный смысл слова. «Прибыль» и «убыль» образованы от глагола «быть» с приставками при- и у- и значат «стало больше» и «стало меньше». В XVI–XVII веках прибылью называли и прибавку, и половодье, и денежный доход. У слов «доход» и «выручка» такой зеркальной пары нет, а у прибыли есть: убыль и убыток.'
    },
    {
      question:
        'Какое из трёх слов до сих пор значит ещё и «помощь в трудную минуту»?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Только у этого слова сохранилось второе, неденежное значение: прийти на выручку. Оно и есть самое старое. В Ипатьевской летописи в записи под 1154 годом глагол «выручить» значит «освободить». Денежный смысл появился позже и вырос из того же образа: купец выручает, то есть вызволяет, свои деньги из товара. Если помнить о спасении, легко запомнить и границу слова: выручкой называют только то, что вернулось за отданный товар.'
    },
    {
      question:
        'Магазин за месяц продал товаров на 2 млн рублей, а потратил 2,3 млн. В новости написали: «Магазин получил 2 млн рублей прибыли». Какое слово здесь точное?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Прибыли здесь нет: в магазине ничего не прибыло, наоборот, убыло 300 тысяч рублей. Для такого случая у языка есть зеркальное слово с приставкой у-: убыток. Слово «доход» ошибкой не будет, но оно слишком общее: дойти до рук могут любые деньги. А эти 2 млн рублей получены именно за проданный товар, то есть выручены. Точное слово здесь «выручка».'
    }
  ];

  var TOTAL = QUESTIONS.length;

  // Неразрывные пробелы, чтобы короткие слова и суммы не отрывались при переносе строк.
  function typo(text) {
    return text
      .replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
      .replace(/(\d) (₽|млн|млрд|тысяч|рублей)/g, '$1 $2')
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

  // Иллюстрации к ситуациям: хлеб, проценты, рост, день и ночь, помощь, газета.
  var ICONS = [
    '<path d="M5 11a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4c0 1-.6 1.8-1.5 2.2V18a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-4.8C5.6 12.8 5 12 5 11z"/><path d="M10 10.5v2M14 10.5v2"/>',
    '<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    '<path d="M4 17l5.5-5.5 3.5 3.5L20 8"/><path d="M15 8h5v5"/>',
    '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M6.3 6.3l3.4 3.4M14.3 14.3l3.4 3.4M17.7 6.3l-3.4 3.4M9.7 14.3l-3.4 3.4"/>',
    '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9.5h8M8 13h8M8 16h5"/>'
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

    var options = el('div', data.stack ? 'options options--stack' : 'options');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-labelledby', question.id);

    var buttons = data.options.map(function (label, optionIndex) {
      var button = el('button', 'option');
      button.type = 'button';
      button.innerHTML = '<span class="option__label"></span>' + MARK_SVG;
      button.firstChild.textContent = typo(label);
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

    // Пояснение одно и то же; при ошибке перед ним называется правильный ответ.
    card.verdict.textContent = isCorrect ? '' : 'Правильный ответ: ' + data.answer + '.';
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
    return (thousands * 1000).toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0рублей';
  }

  // Мини-калькулятор: показывает, как при тех же доходах меняется финансовый результат.
  function buildLab() {
    var MAX = 100;
    var lab = el('section', 'lab reveal reveal--late');
    lab.innerHTML =
      '<h2 class="lab__title">Попробуйте сами</h2>' +
      '<p class="lab__lead">Двигайте ползунки и\u00a0следите, как прибыль прирастает или\u00a0превращается в\u00a0убыток.</p>' +
      '<div class="lab__controls">' +
      '<div class="lab__control"><label for="lab-revenue">Доходы <output id="lab-revenue-out"></output></label>' +
      '<input type="range" id="lab-revenue" min="1" max="' + MAX + '" step="1" value="45"></div>' +
      '<div class="lab__control"><label for="lab-costs">Расходы <output id="lab-costs-out"></output></label>' +
      '<input type="range" id="lab-costs" min="0" max="' + MAX + '" step="1" value="38"></div>' +
      '</div>' +
      '<div class="lab__bars" aria-hidden="true">' +
      '<div class="bar"><span>Доходы</span><div class="bar__track"><div class="bar__fill" data-bar="revenue"></div></div></div>' +
      '<div class="bar"><span>Расходы</span><div class="bar__track"><div class="bar__fill bar__fill--costs" data-bar="costs"></div></div></div>' +
      '<div class="bar"><span data-bar-label>Прибыль</span><div class="bar__track"><div class="bar__fill bar__fill--profit" data-bar="result"></div></div></div>' +
      '</div>' +
      '<p class="lab__summary" aria-live="polite"></p>' +
      '<p class="lab__note">Числа по\u00a0умолчанию взяты из\u00a0ситуации с\u00a0пекарней: пришло 45\u00a0000 рублей, ушло 38\u00a0000, приросло 7\u00a0000.</p>';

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
        tail = '<strong>нулевой результат</strong>: ни\u00a0прибыли, ни\u00a0убытка.';
      } else if (loss) {
        tail = '<strong class="is-loss">убыток ' + money(-diff) + '</strong>: ничего не\u00a0прибыло, наоборот, убыло.';
      } else {
        tail = '<strong class="is-profit">прибыль ' + money(diff) + '</strong>.';
      }
      summary.innerHTML = 'Доходы ' + money(r) + ' минус расходы ' + money(c) + '\u00a0— это ' + tail;
    }

    revenue.addEventListener('input', render);
    costs.addEventListener('input', render);
    render();
    return lab;
  }

  var RESULT_NOTE = 'Запомнить просто: доход дошёл до рук, выручку выручили за товар, прибыль приросла.';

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
    var note = el('p', 'result__note', typo(RESULT_NOTE));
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
