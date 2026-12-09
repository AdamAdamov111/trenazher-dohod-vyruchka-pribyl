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
        'Кондитерская за месяц продала тортов и пирожных на 500 000 ₽. Каким словом точнее всего назвать эту сумму?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 1,
      answer: 'выручка',
      explanation:
        'Это деньги, полученные от продажи продукции, а именно их в русском языке называют выручкой: толковые словари определяют её как деньги, вырученные от продажи. То же значение закреплено в бухгалтерском учёте, где выручка — это доходы от обычных видов деятельности. Слово «доход» грубой ошибкой не будет, но оно менее точно, потому что обозначает любые поступления, а не только деньги от продаж. А прибылью эту сумму назвать нельзя: расходы из неё ещё не вычтены.'
    },
    {
      question:
        'Та же кондитерская получила ещё 20 000 ₽ процентов по банковскому вкладу и 30 000 ₽ за сдачу в аренду свободного помещения. Как назвать общую сумму 550 000 ₽ за месяц?',
      options: ['Доходы', 'Выручка', 'Прибыль'],
      correct: 0,
      answer: 'доходы',
      explanation:
        'Проценты по вкладу и арендная плата не связаны с продажей тортов и пирожных, поэтому в выручку они не входят. В бухгалтерском учёте такие поступления называют прочими доходами. Выручка в 500 000 ₽ и прочие доходы в 50 000 ₽ вместе составляют доходы кондитерской. Назвать все 550 000 ₽ выручкой нельзя: выручка здесь по-прежнему равна 500 000 ₽. Слово «прибыль» тоже не подходит, пока из этой суммы не вычтены расходы.'
    },
    {
      question:
        'Расходы кондитерской за тот же месяц составили 580 000 ₽ — на 30 000 ₽ больше, чем она получила. Как называется эта разница в 30 000 ₽?',
      options: ['Доход', 'Прибыль', 'Убыток'],
      correct: 2,
      answer: 'убыток',
      explanation:
        'Прибыль — это разница, на которую доходы превышают затраты: так это слово толкуют словари, и так же устроено определение в Налоговом кодексе. Здесь всё наоборот: 550 000 ₽ минус 580 000 ₽ дают минус 30 000 ₽. Отрицательный результат называется убытком. Слово «доход» в этом месте невозможно: оно обозначает поступления, а поступление не бывает отрицательным.'
    },
    {
      question:
        'Заголовок в популярном тексте: «Блогер заработал 3 млн ₽ за год». Каким словом точнее назвать эту сумму, если речь идёт обо всех поступлениях блогера за год без вычета затрат?',
      options: ['Доход', 'Выручка', 'Прибыль'],
      correct: 0,
      answer: 'доход',
      explanation:
        'Когда говорят обо всех поступлениях частного лица, закон использует слово «доход»: Налоговый кодекс определяет его как экономическую выгоду в денежной или натуральной форме. Отсюда и название налога — налог на доходы физических лиц. Глагол «заработал» неудобен тем, что скрывает, вычтены ли расходы. Если бы речь шла только о плате за рекламу, подошло бы слово «выручка», а если бы из суммы уже вычли расходы на съёмки и команду — «прибыль».'
    },
    {
      question:
        'Фраза из учебника микроэкономики: «Общий доход фирмы TR равен произведению цены на объём продаж». Можно ли заменить здесь слово «доход» словом «выручка»?',
      options: ['Да, в любом тексте', 'Да, но только в экономической теории', 'Нет, это всегда ошибка'],
      stack: true,
      correct: 1,
      answer: 'да, но только в экономической теории',
      explanation:
        'В экономической теории величину TR, от английского total revenue, называют и общим доходом, и валовой выручкой; учебники нередко дают оба слова рядом. В этой системе терминов они означают одно и то же, поэтому замена допустима. В бухгалтерской отчётности такая замена была бы ошибкой: там доходы организации шире выручки и включают ещё прочие доходы. Прежде чем менять одно слово на другое, нужно понять, в какой терминосистеме написан текст.'
    },
    {
      question:
        'В Налоговом кодексе РФ есть два налога: налог на … организаций и налог на … физических лиц. Какие слова пропущены?',
      options: ['Доходы и прибыль', 'Выручку и доходы', 'Прибыль и доходы'],
      stack: true,
      correct: 2,
      answer: 'прибыль и доходы',
      explanation:
        'Это закреплённые названия: налог на прибыль организаций и налог на доходы физических лиц. Организация платит налог с финансового результата, то есть с доходов, уменьшенных на расходы, а это и есть прибыль. Человек платит налог с полученной экономической выгоды, то есть с дохода. Переставить или заменить слова здесь нельзя: получатся названия налогов, которых в Налоговом кодексе нет.'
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

  // Иллюстрации к ситуациям: торт, проценты, падающий график, человек, учебник, здание.
  var ICONS = [
    '<path d="M4 20h16"/><path d="M5.5 20v-6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6"/><path d="M5.5 16h13"/><path d="M12 12V8.5"/><path d="M12 5.5v.5"/>',
    '<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    '<path d="M4 7l5.5 5.5 3.5-3.5L20 16"/><path d="M15 16h5v-5"/>',
    '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>',
    '<path d="M12 7C10.5 5.7 8.3 5.2 4.5 5.2v12c3.8 0 6 .5 7.5 1.8 1.5-1.3 3.7-1.8 7.5-1.8v-12C15.7 5.2 13.5 5.7 12 7z"/><path d="M12 7v12"/>',
    '<path d="M3 10l9-5.5 9 5.5"/><path d="M5.5 10v8M9.8 10v8M14.2 10v8M18.5 10v8"/><path d="M3 19h18"/>'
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

  // Мини-калькулятор: показывает, как при тех же доходах меняется финансовый результат.
  function buildLab() {
    var MAX = 1000;
    var lab = el('section', 'lab reveal reveal--late');
    lab.innerHTML =
      '<h2 class="lab__title">Попробуйте сами</h2>' +
      '<p class="lab__lead">Двигайте ползунки и\u00a0следите, как при одних и\u00a0тех\u00a0же доходах меняется результат.</p>' +
      '<div class="lab__controls">' +
      '<div class="lab__control"><label for="lab-revenue">Доходы <output id="lab-revenue-out"></output></label>' +
      '<input type="range" id="lab-revenue" min="50" max="' + MAX + '" step="10" value="550"></div>' +
      '<div class="lab__control"><label for="lab-costs">Расходы <output id="lab-costs-out"></output></label>' +
      '<input type="range" id="lab-costs" min="0" max="' + MAX + '" step="10" value="580"></div>' +
      '</div>' +
      '<div class="lab__bars" aria-hidden="true">' +
      '<div class="bar"><span>Доходы</span><div class="bar__track"><div class="bar__fill" data-bar="revenue"></div></div></div>' +
      '<div class="bar"><span>Расходы</span><div class="bar__track"><div class="bar__fill bar__fill--costs" data-bar="costs"></div></div></div>' +
      '<div class="bar"><span data-bar-label>Прибыль</span><div class="bar__track"><div class="bar__fill bar__fill--profit" data-bar="result"></div></div></div>' +
      '</div>' +
      '<p class="lab__summary" aria-live="polite"></p>' +
      '<p class="lab__note">Числа по\u00a0умолчанию взяты из\u00a0ситуации с\u00a0кондитерской. Выручка\u00a0— только часть доходов: это деньги от\u00a0продаж. Вместе с\u00a0процентами, арендной платой и\u00a0другими поступлениями она и\u00a0составляет доходы.</p>';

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
        tail = '<strong class="is-loss">убыток ' + money(-diff) + '</strong>. Поступления есть, а\u00a0прибыли нет.';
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
