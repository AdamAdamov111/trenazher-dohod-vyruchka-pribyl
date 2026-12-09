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
      .replace(/(^|[\s(«])([А-Яа-яЁё]{1,2}) (?=\S)/g, '$1$2 ')
      .replace(/ —/g, ' —');
  }

  var MARK_SVG =
    '<span class="option__mark" aria-hidden="true">' +
    '<svg class="mark-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.6 3.6 7.4-8"/></svg>' +
    '<svg class="mark-cross" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>' +
    '</span>';

  var quiz = document.getElementById('quiz');
  var progressBar = document.getElementById('progress-bar');

  // Состояние текущей попытки: индекс выбранного варианта или null.
  var answers = new Array(TOTAL).fill(null);
  var cards = [];
  var resultCard = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildCard(data, index) {
    var card = el('article', 'card');
    card.id = 'question-' + (index + 1);

    var number = el('p', 'card__number', 'Вопрос ' + (index + 1) + ' из ' + TOTAL);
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

    card.appendChild(number);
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

  function updateProgress() {
    var done = answers.filter(function (a) { return a !== null; }).length;
    progressBar.style.transform = 'scaleX(' + done / TOTAL + ')';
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

    resultCard = el('section', 'result');
    resultCard.id = 'result';
    resultCard.setAttribute('aria-live', 'polite');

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
    quiz.appendChild(resultCard);

    // Даём браузеру отрисовать исходное состояние, затем запускаем появление.
    var node = resultCard;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        node.classList.add('is-visible');
        node.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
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

    if (resultCard) {
      resultCard.remove();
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

  updateProgress();
})();
