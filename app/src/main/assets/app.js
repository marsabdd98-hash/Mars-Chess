(() => {
  'use strict';

  const $ = id => document.getElementById(id);

  const glyph = {
    w: {
      k: '♔',
      q: '♕',
      r: '♖',
      b: '♗',
      n: '♘',
      p: '♙'
    },
    b: {
      k: '♚',
      q: '♛',
      r: '♜',
      b: '♝',
      n: '♞',
      p: '♟'
    }
  };

  const starterPuzzles = [
    {
      id: 'MARS-001',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      moves: ['g8f6', 'h5f7'],
      rating: 850,
      themes: 'mate mateIn1'
    },
    {
      id: 'MARS-002',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq e6 0 2',
      moves: ['g2g4', 'd8h4'],
      rating: 650,
      themes: 'mate mateIn1'
    },
    {
      id: 'MARS-003',
      fen: 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
      moves: ['g4d1', 'c4f7', 'e8e7', 'c3d5'],
      rating: 1450,
      themes: 'mate mateIn2'
    },
    {
      id: 'MARS-004',
      fen: 'r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQK2R w KQkq - 0 6',
      moves: ['h1f1', 'g2e4', 'c4e2', 'd4f3'],
      rating: 1550,
      themes: 'mate mateIn2'
    }
  ];

  let puzzles = starterPuzzles.slice();
  let filtered = puzzles.slice();
  let current = null;
  let chess = null;
  let selected = null;
  let userColor = 'w';
  let solution = [];
  let step = 0;
  let index = 0;
  let level = 'all';
  let completed = false;
  let lang = 'ru';
  let lastMove = null;

  let solved = 0;
  let streak = 0;
  let attempts = 0;
  let correct = 0;

  try {
    solved = Number(localStorage.getItem('solved')) || 0;
    streak = Number(localStorage.getItem('streak')) || 0;
    attempts = Number(localStorage.getItem('attempts')) || 0;
    correct = Number(localStorage.getItem('correct')) || 0;
  } catch (e) {
    console.log('Storage unavailable');
  }

  const translations = {
    ru: {
      offline: 'ОФЛАЙН ШАХМАТНЫЙ ТРЕНАЖЁР',
      daily: 'ТВОЯ ШАХМАТНАЯ ТРЕНИРОВКА',
      title: 'Думай. Находи. Побеждай.',
      subtitle: 'Шахматные задачи без интернета.',
      database: 'ЗАДАЧ В БАЗЕ',
      solved: 'РЕШЕНО',
      streak: 'СЕРИЯ',
      difficulty: 'СЛОЖНОСТЬ',
      challenge: 'ЗАДАЧА',
      hint: 'Подсказка',
      next: 'Следующая задача',
      all: 'Все',
      easy: 'Легко',
      medium: 'Средне',
      hard: 'Сложно',
      master: 'Мастер',
      white: 'Ход белых',
      black: 'Ход чёрных',
      success: 'Задача решена! Отлично!',
      wrong: 'Неверный ход. Попробуй ещё раз.',
      good: 'Верно! Продолжай.',
      mate: 'Мат',
      fork: 'Вилка',
      pin: 'Связка',
      endgame: 'Эндшпиль',
      tactic: 'Тактика',
      accuracy: 'точность',
      progress: 'Твой прогресс',
      tactics: 'Тактика дня',
      tacticsSub: 'Развивай комбинационное зрение',
      footer: '100% офлайн · Без аккаунта',
      empty: 'Нет задач данного уровня',
      hintText: 'Подсвечена нужная фигура',
      allLevels: 'Все уровни'
    },

    en: {
      offline: 'OFFLINE CHESS TRAINER',
      daily: 'YOUR CHESS TRAINING',
      title: 'Think. Find. Win.',
      subtitle: 'Chess puzzles without internet.',
      database: 'PUZZLES',
      solved: 'SOLVED',
      streak: 'STREAK',
      difficulty: 'DIFFICULTY',
      challenge: 'PUZZLE',
      hint: 'Hint',
      next: 'Next puzzle',
      all: 'All',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
      master: 'Master',
      white: 'White to move',
      black: 'Black to move',
      success: 'Puzzle solved!',
      wrong: 'Wrong move. Try again.',
      good: 'Correct! Continue.',
      mate: 'Checkmate',
      fork: 'Fork',
      pin: 'Pin',
      endgame: 'Endgame',
      tactic: 'Tactics',
      accuracy: 'accuracy',
      progress: 'Your progress',
      tactics: 'Daily tactics',
      tacticsSub: 'Improve your chess skills',
      footer: '100% offline',
      empty: 'No puzzles for this level',
      hintText: 'The correct piece is highlighted',
      allLevels: 'All levels'
    },

    kz: {
      offline: 'ОФЛАЙН ШАХМАТ ЖАТТЫҚТЫРҒЫШЫ',
      daily: 'СЕНІҢ ШАХМАТ ЖАТТЫҒУЫҢ',
      title: 'Ойлан. Тап. Жең.',
      subtitle: 'Интернетсіз шахмат есептері.',
      database: 'ЕСЕПТЕР',
      solved: 'ШЕШІЛДІ',
      streak: 'ҚАТАРЫНАН',
      difficulty: 'ҚИЫНДЫҚ',
      challenge: 'ЕСЕП',
      hint: 'Кеңес',
      next: 'Келесі есеп',
      all: 'Барлығы',
      easy: 'Оңай',
      medium: 'Орташа',
      hard: 'Қиын',
      master: 'Шебер',
      white: 'Ақтардың жүрісі',
      black: 'Қаралардың жүрісі',
      success: 'Есеп шешілді! Жарайсың!',
      wrong: 'Қате жүріс. Қайталап көр.',
      good: 'Дұрыс! Жалғастыр.',
      mate: 'Мат',
      fork: 'Қос соққы',
      pin: 'Байлау',
      endgame: 'Эндшпиль',
      tactic: 'Тактика',
      accuracy: 'дәлдік',
      progress: 'Сенің жетістігің',
      tactics: 'Күн тактикасы',
      tacticsSub: 'Шахмат шеберлігіңді арттыр',
      footer: '100% офлайн',
      empty: 'Бұл деңгейде есеп жоқ',
      hintText: 'Қажетті фигура көрсетілді',
      allLevels: 'Барлық деңгейлер'
    }
  };

  function t(key) {
    return translations[lang][key] ||
      translations.ru[key] || key;
  }

  function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
  }

  function feedback(message, bad = false) {
    const element = $('feedback');

    if (!element) return;

    element.textContent = message;
    element.className = bad
      ? 'feedback bad'
      : 'feedback';

    element.style.color = bad
      ? '#ff7777'
      : '#c4f477';
  }

  function saveStats() {
    try {
      localStorage.setItem('solved', solved);
      localStorage.setItem('streak', streak);
      localStorage.setItem('attempts', attempts);
      localStorage.setItem('correct', correct);
    } catch (e) {
      console.log(e);
    }

    updateStats();
  }

  function updateStats() {
    setText(
      'totalCount',
      puzzles.length.toLocaleString('ru-RU')
    );

    setText('solvedCount', solved);
    setText('streak', streak);

    const accuracy = attempts
      ? Math.round(correct / attempts * 100)
      : 0;

    setText(
      'accuracy',
      accuracy + '% ' + t('accuracy')
    );
  }

  function getDifficulty(rating) {
    if (rating < 1200) return 'easy';
    if (rating < 1800) return 'medium';
    if (rating < 2300) return 'hard';
    return 'master';
  }

  function themeName(themes) {
    const value = themes || '';

    if (value.includes('mateIn1')) {
      return t('mate') + ' · 1';
    }

    if (value.includes('mateIn2')) {
      return t('mate') + ' · 2';
    }

    if (value.includes('mateIn3')) {
      return t('mate') + ' · 3';
    }

    if (value.includes('mate')) return t('mate');
    if (value.includes('fork')) return t('fork');
    if (value.includes('pin')) return t('pin');
    if (value.includes('endgame')) return t('endgame');

    return t('tactic');
  }

  function updateLanguage() {
    document.documentElement.lang =
      lang === 'kz' ? 'kk' : lang;

    document.querySelectorAll('[data-i]')
      .forEach(element => {
        element.textContent = t(element.dataset.i);
      });

    document.querySelectorAll('.chip')
      .forEach(element => {
        element.textContent = t(element.dataset.level);
      });

    setText('langBtn', lang.toUpperCase() + '⌄');

    setText(
      'ratingLabel',
      level === 'all' ? t('allLevels') : t(level)
    );

    updateStats();
    updatePuzzleInfo();
  }

  function updatePuzzleInfo() {
    if (!current) return;

    setText('rating', current.rating + ' ELO');

    setText('puzzleNumber', '#' + current.id);

    setText(
      'puzzleTitle',
      t('challenge') + ' · ' +
      t(getDifficulty(current.rating))
    );

    setText('theme', themeName(current.themes));

    setText(
      'turnText',
      completed
        ? t('success')
        : t(userColor === 'w' ? 'white' : 'black')
    );
  }

  function parseCSV(text) {
    if (!text) return [];

    const lines = text.trim().split(/\r?\n/);
    const result = [];

    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(',');

      if (row.length < 4) continue;
      if (!row[1] || !row[2]) continue;
      if (row[0].startsWith('sample')) continue;

      const moves = row[2].trim().split(/\s+/);

      if (moves.length < 2) continue;
      if (moves.length % 2 !== 0) continue;

      result.push({
        id: row[0],
        fen: row[1],
        moves: moves,
        rating: Number(row[3]) || 1000,
        themes: row[7] || 'tactics'
      });
    }

    return result;
  }

  function drawBoard() {
    const board = $('board');

    if (!board) return;

    board.innerHTML = '';

    board.style.display = 'grid';
    board.style.gridTemplateColumns = 'repeat(8, 1fr)';
    board.style.gridTemplateRows = 'repeat(8, 1fr)';
    board.style.width = '100%';
    board.style.aspectRatio = '1 / 1';
    board.style.overflow = 'hidden';
    board.style.borderRadius = '6px';
    board.style.touchAction = 'manipulation';

    const size = board.clientWidth;

    if (size > 0) {
      board.style.height = size + 'px';
    }

    const files = 'abcdefgh';

    let legalMoves = [];

    if (chess && selected) {
      try {
        legalMoves = chess.moves({
          square: selected,
          verbose: true
        }).map(move => move.to);
      } catch (e) {
        legalMoves = [];
      }
    }

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {

        const file = userColor === 'w'
          ? col
          : 7 - col;

        const rank = userColor === 'w'
          ? 8 - row
          : row + 1;

        const square = files[file] + rank;

        const cell = document.createElement('div');

        const light = (row + col) % 2 === 0;

        cell.className = 'sq ' +
          (light ? 'light' : 'dark');

        cell.dataset.square = square;

        Object.assign(cell.style, {
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: light
            ? '#eeeed2'
            : '#769656',
          cursor: 'pointer',
          userSelect: 'none',
          boxSizing: 'border-box',
          minWidth: '0',
          minHeight: '0'
        });

        if (
          lastMove &&
          (lastMove.from === square ||
           lastMove.to === square)
        ) {
          cell.style.backgroundColor = light
            ? '#f6f669'
            : '#baca44';
        }

        if (selected === square) {
          cell.style.backgroundColor = '#f7d84a';
        }

        const piece = chess
          ? chess.get(square)
          : null;

        if (piece) {
          const span = document.createElement('span');

          span.textContent = glyph[piece.color][piece.type];

          const pieceSize = size
            ? Math.floor(size / 8 * 0.84)
            : 32;

          Object.assign(span.style, {
            fontFamily: '"DejaVu Sans", "Noto Sans Symbols 2", serif',
            fontSize: pieceSize + 'px',
            lineHeight: '1',
            color: piece.color === 'w'
              ? '#ffffff'
              : '#171717',
            textShadow: piece.color === 'w'
              ? '0 1px 2px #111, 1px 0 #333, -1px 0 #333'
              : '0 1px 1px #ffffff40',
            zIndex: '2',
            pointerEvents: 'none'
          });

          cell.appendChild(span);
        }

        if (legalMoves.includes(square)) {
          const dot = document.createElement('div');

          Object.assign(dot.style, {
            position: 'absolute',
            width: piece ? '85%' : '25%',
            height: piece ? '85%' : '25%',
            borderRadius: '50%',
            background: piece
              ? 'transparent'
              : 'rgba(0,0,0,0.25)',
            border: piece
              ? '4px solid rgba(0,0,0,0.25)'
              : 'none',
            pointerEvents: 'none',
            boxSizing: 'border-box'
          });

          cell.appendChild(dot);
        }

        if (col === 0) {
          const number = document.createElement('small');

          number.textContent = rank;

          Object.assign(number.style, {
            position: 'absolute',
            left: '2px',
            top: '2px',
            fontSize: '9px',
            fontWeight: 'bold',
            color: light ? '#769656' : '#eeeed2',
            pointerEvents: 'none'
          });

          cell.appendChild(number);
        }

        if (row === 7) {
          const letter = document.createElement('small');

          letter.textContent = files[file];

          Object.assign(letter.style, {
            position: 'absolute',
            right: '3px',
            bottom: '2px',
            fontSize: '9px',
            fontWeight: 'bold',
            color: light ? '#769656' : '#eeeed2',
            pointerEvents: 'none'
          });

          cell.appendChild(letter);
        }

        cell.onclick = () => tap(square);

        board.appendChild(cell);
      }
    }
  }

  function playMove(uci) {
    if (!chess || !uci) return false;

    try {
      const move = chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4] || 'q'
      });

      if (!move) return false;

      lastMove = {
        from: move.from,
        to: move.to
      };

      return true;
    } catch (e) {
      return false;
    }
  }

  function loadPuzzle() {
    if (typeof Chess !== 'function') {
      drawBoard();

      feedback(
        'Ошибка загрузки chess.min.js',
        true
      );

      return;
    }

    if (!filtered.length) {
      feedback(t('empty'), true);
      return;
    }

    for (
      let attempt = 0;
      attempt < Math.min(filtered.length, 100);
      attempt++
    ) {
      const puzzle = filtered[index % filtered.length];

      index++;

      try {
        const game = new Chess();

        if (!game.load(puzzle.fen)) continue;

        chess = game;
        current = puzzle;

        solution = puzzle.moves.slice();

        selected = null;
        completed = false;
        lastMove = null;
        step = 0;

        if (!playMove(solution[0])) continue;

        step = 1;
        userColor = chess.turn();

        drawBoard();
        updatePuzzleInfo();
        updateStats();
        feedback('');

        return;

      } catch (error) {
        console.error(error);
      }
    }

    feedback('Ошибка чтения позиции', true);
  }

  function finishPuzzle() {
    if (completed) return;

    completed = true;
    selected = null;

    solved++;
    streak++;

    saveStats();
    updatePuzzleInfo();

    feedback(t('success'));
  }

  function tap(square) {
    if (!chess || !current || completed) return;
    if (step >= solution.length) return;

    const piece = chess.get(square);

    if (!selected) {
      if (piece && piece.color === userColor) {
        selected = square;
        drawBoard();
      }

      return;
    }

    if (selected === square) {
      selected = null;
      drawBoard();
      return;
    }

    if (piece && piece.color === userColor) {
      selected = square;
      drawBoard();
      return;
    }

    const expected = solution[step];
    const played = selected + square;

    selected = null;

    attempts++;

    if (played !== expected.slice(0, 4)) {
      streak = 0;

      feedback(t('wrong'), true);

      saveStats();
      drawBoard();

      return;
    }

    if (!playMove(expected)) {
      feedback('Ошибка хода', true);
      drawBoard();
      return;
    }

    correct++;
    step++;

    feedback(t('good'));

    if (step < solution.length) {
      const reply = solution[step];

      if (!playMove(reply)) {
        feedback('Ошибка ответа соперника', true);
        drawBoard();
        return;
      }

      step++;
    }

    drawBoard();
    saveStats();

    if (step >= solution.length) {
      finishPuzzle();
    }
  }

  function showHint() {
    if (!current || completed) return;

    const expected = solution[step];

    if (!expected) return;

    selected = expected.slice(0, 2);

    drawBoard();

    const target = document.querySelector(
      '[data-square="' + expected.slice(2, 4) + '"]'
    );

    if (target) {
      target.style.boxShadow =
        'inset 0 0 0 4px #ffbd00';
    }

    feedback(t('hintText'));
  }

  function filterPuzzles() {
    const result = puzzles.filter(puzzle => {
      if (level === 'all') return true;

      return getDifficulty(puzzle.rating) === level;
    });

    if (!result.length) {
      feedback(t('empty'), true);
      return;
    }

    filtered = result;
    index = 0;

    setText(
      'ratingLabel',
      level === 'all'
        ? t('allLevels')
        : t(level)
    );

    loadPuzzle();
  }

  function installDatabase(text) {
    try {
      const extra = parseCSV(text);

      if (!extra.length) {
        console.warn('Empty puzzle database');
        return;
      }

      puzzles = starterPuzzles.concat(extra);

      if (level === 'all') {
        filtered = puzzles;
      } else {
        filterPuzzles();
      }

      updateStats();

      console.log(
        'Loaded puzzles:',
        puzzles.length
      );

    } catch (error) {
      console.error(error);
    }
  }

  function loadDatabase() {
    if (typeof window.puzzleData === 'string') {
      installDatabase(window.puzzleData);
      return;
    }

    if (Array.isArray(window.marsDatabase)) {
      const extra = window.marsDatabase.map(row => ({
        id: row[0],
        fen: row[1],
        moves: row[2].split(' '),
        rating: Number(row[3]),
        themes: row[4] || 'tactics'
      }));

      puzzles = starterPuzzles.concat(extra);
      filtered = puzzles;
      updateStats();

      return;
    }

    const script = document.createElement('script');

    script.src = 'database.js';

    script.onload = () => {
      if (
        typeof window.puzzleData === 'string' ||
        Array.isArray(window.marsDatabase)
      ) {
        loadDatabase();
      } else {
        loadCSV();
      }
    };

    script.onerror = loadCSV;

    document.head.appendChild(script);
  }

  function loadCSV() {
    try {
      const request = new XMLHttpRequest();

      request.open('GET', 'puzzles.csv', true);

      request.onload = () => {
        if (
          request.status === 200 ||
          request.status === 0
        ) {
          installDatabase(request.responseText);
        }
      };

      request.onerror = () => {
        console.warn(
          'CSV unavailable. Starter puzzles active.'
        );
      };

      request.send();

    } catch (error) {
      console.error(error);
    }
  }

  function setupControls() {
    if ($('nextBtn')) {
      $('nextBtn').onclick = loadPuzzle;
    }

    if ($('hintBtn')) {
      $('hintBtn').onclick = showHint;
    }

    if ($('langBtn')) {
      $('langBtn').onclick = () => {
        const languages = ['ru', 'en', 'kz'];

        lang = languages[
          (languages.indexOf(lang) + 1) %
          languages.length
        ];

        updateLanguage();

        feedback('');
      };
    }

    document.querySelectorAll('.chip')
      .forEach(button => {
        button.onclick = () => {
          document.querySelectorAll('.chip')
            .forEach(item => {
              item.classList.remove('active');
            });

          button.classList.add('active');

          level = button.dataset.level || 'all';

          filterPuzzles();
        };
      });

    window.addEventListener('resize', drawBoard);
  }

  function start() {
    try {
      drawBoard();

      setupControls();

      updateLanguage();

      updateStats();

      loadPuzzle();

      setTimeout(loadDatabase, 100);

    } catch (error) {
      console.error(error);

      feedback(
        'Ошибка запуска: ' + error.message,
        true
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

})();
