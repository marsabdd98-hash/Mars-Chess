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
  /* Compatibility slot for the original Mars + Tal workflow.
     Its generated legacy switcher stays here. This version reads talData directly.
     puzzles = starterPuzzles.concat(extra);
  */
  const dict={
    ru:'Тренировка|Выживание|Штурм 3:00|Повторение|Обычные|В стиле Таля|Все уровни|Легко|Средне|Сложно|Мастер|Дни подряд|Решено|Рейтинг|Рекорд|Подсказка|Дальше|Пропустить|Ход белых|Ход чёрных|Верно!|Попробуй другой ход|Ответ|Начать|Ещё раз|Завершить|Игра окончена|Время вышло|Ошибок пока нет|Нет задач этого уровня|Оформление|Доска|Фигуры|Классика|Графика|Точность|Серия|Без подсказок. Первая ошибка завершает игру.|Реши как можно больше за три минуты.|Здесь хранятся ошибки, пропуски и задачи с подсказкой.|Закрыть|Сохранить прогресс|Загрузить прогресс|Выбери фигуру|Заменить местный прогресс?|Не удалось открыть файл|Сохранение недоступно|База недоступна. Только стартовые задачи.|Позиций|Продолжить|Осталось|Повторение завершено|Личный рейтинг задач. Старт 1200. Подсказки и повторы не дают очков.|Задача|Мат!|Без очков|Копия прогресса|Скопировать|Вставь код прогресса|Готово|Код скопирован|Ошибка шахматного движка|Повтори эту задачу без подсказки|Назад|Найди лучший ход|Пропуск завершит игру. Продолжить?|День засчитывается за первую решённую задачу.|На сегодня|Показать ход|Режим|Осталось в очереди|Доступно',
    en:'Practice|Survival|Rush 3:00|Review|Standard|Tal style|All levels|Easy|Medium|Hard|Master|Day streak|Solved|Rating|Best|Hint|Next|Skip|White to move|Black to move|Correct!|Try a different move|Reply|Start|Play again|End|Game over|Time is up|Nothing to review|No puzzles at this level|Appearance|Board|Pieces|Classic|Graphic|Accuracy|Streak|No hints. One mistake ends the game.|Solve as many as you can in three minutes.|Mistakes, skips and hinted puzzles appear here.|Close|Save progress|Load progress|Choose a piece|Replace local progress?|Invalid data|Cannot save progress|Database unavailable. Starter puzzles only.|Positions|Continue|Time left|Review complete|Local puzzle rating starts at 1200. Hints and repeats earn no points.|Puzzle|Checkmate!|Unrated|Progress backup|Copy|Paste your progress code|Done|Code copied|Chess engine error|Try this puzzle again without a hint|Back|Find the best move|Skipping ends the game. Continue?|Solve one puzzle to count the day.|Today|Show move|Mode|Remaining|Available',
    kz:'Жаттығу|Бір қате|Шабуыл 3:00|Қайталау|Қалыпты|Таль стилі|Барлық деңгей|Оңай|Орташа|Қиын|Шебер|Күн қатарынан|Шешілді|Рейтинг|Рекорд|Кеңес|Келесі|Өткізу|Ақтардың жүрісі|Қаралардың жүрісі|Дұрыс!|Басқа жүріс жаса|Жауап|Бастау|Қайта ойнау|Аяқтау|Ойын аяқталды|Уақыт бітті|Қате жоқ|Бұл деңгейде есеп жоқ|Безендіру|Тақта|Фигуралар|Классика|Графика|Дәлдік|Қатарынан|Кеңес жоқ. Бір қате ойынды аяқтайды.|Үш минутта барынша көп есеп шеш.|Мұнда қате кеткен, өткізілген және кеңеспен шешілген есептер бар.|Жабу|Сақтау|Жүктеу|Фигураны таңда|Нәтижелер ауыстырылсын ба?|Қате деректер|Сақтау мүмкін емес|Қор ашылмады. Бастапқы есептер ғана.|Позициялар|Жалғастыру|Қалды|Қайталау аяқталды|Жеке рейтинг 1200-ден басталады. Кеңес пен қайталау үшін ұпай берілмейді.|Есеп|Мат!|Ұпайсыз|Нәтижелер көшірмесі|Көшіру|Кодты енгіз|Дайын|Код көшірілді|Шахмат қозғалтқышының қатесі|Кеңессіз қайтала|Артқа|Үздік жүрісті тап|Өткізсең, ойын аяқталады. Жалғастыру керек пе?|Күн есептелуі үшін бір есеп шеш.|Бүгін|Жүрісті көрсет|Режим|Қалғаны|Қолжетімді'
  };
  Object.keys(dict).forEach(k=>dict[k]=dict[k].split('|'));
  let s={lang:'ru',elo:1200,solved:0,attempts:0,correct:0,streak:0,day:0,days:0,theme:0,pieces:0,best:[0,0,0],queue:{},rated:{},pos:{},deck:0,level:0};
  let storage=true;
  try{
    for(const k of ['solved','attempts','correct','streak'])s[k]=+localStorage.getItem(k)||0;
    Object.assign(s,JSON.parse(localStorage.getItem('mars2')||'{}'));
  }catch(e){storage=false}
  function save(){
    try{localStorage.setItem('mars2',JSON.stringify(s))}catch(e){storage=false}
    $('warning').textContent=storage?'':t(46);
  }
  const t=n=>dict[s.lang][n];
  const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
  const num=n=>n.toLocaleString('ru-RU');
  const text=(id,value)=>$(id).textContent=value;
  const split=csv=>(csv||'').trim().split(/\r?\n/).slice(1).filter(Boolean);
  let decks=[starterPuzzles.concat(split(window.puzzleData)),split(window.talData)];
  window.puzzleData=window.talData=null;
  function unpack(x){
    if(typeof x!=='string')return x;
    let [id,fen,m,rating]=x.split(',',4);
    return {id,fen,moves:m.trim().split(/\s+/),rating:+rating};
  }
  function tier(x){
    let r=typeof x==='string'?+x.split(',',4)[3]:x.rating;
    return r<1200?1:r<1800?2:r<2300?3:4;
  }
  let mode=0,pool=[],i=0,cur,game,side,step,sel,last,help,dirty,done,playing=false,finished=false,score=0,deadline=0,timer,delta=0,notice='',busy=false,serial=0;
  const timed=()=>mode===2, challenge=()=>mode===1||timed(), qlen=()=>Object.keys(s.queue).length;
  const key=()=>s.deck+'-'+s.level;
  if(!decks[s.deck].length)s.deck=0;
  document.querySelectorAll('link[rel=stylesheet]').forEach(e=>e.disabled=true);
  const css=document.createElement('style');
  css.textContent=`
  *{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 75% 0%,#21352d,transparent 440px),#0c1311;color:#f4f7f1;font:15px system-ui,sans-serif;--lime:#c3f678;--muted:#b3c4ba;--panel:#1a2822;color-scheme:dark}
  main{width:min(100%,510px);margin:auto;padding: max(14px,env(safe-area-inset-top)) 14px 30px}button,select{font:inherit;border:0;border-radius:12px;padding:11px 9px;color:inherit;background:#213129;min-height:41px;cursor:pointer;touch-action:manipulation}button:disabled,select:disabled{opacity:.52;cursor:default}
  header,.row,.status,nav,.acts{display:flex;align-items:center;gap:7px}header,.row,.status{justify-content:space-between}header{margin-bottom:13px}header b{letter-spacing:1.6px;font-size:17px;display:flex;align-items:center;gap:6px}b i{font:27px Georgia;background:var(--lime);color:#142015;border-radius:11px;width:36px;height:36px;text-align:center;line-height:36px}em{color:var(--lime);font-style:normal}header button{font-size:14px;font-weight:700;min-width:42px}header div{display:flex;gap:7px}
  #stats{display:grid;grid-template-columns:repeat(3,1fr);padding:10px 0;margin-bottom:12px;background:#1c2b23;border:1px solid #34473c;border-radius:16px}#stats div{padding-left:13px;border-left:1px solid #38483f}#stats div:first-child{border:none}strong{font-size:21px;display:block;line-height:1.25;font-variant-numeric:tabular-nums}
  small,footer{font-size:12px;color:var(--muted)}nav{display:grid;grid-template-columns:1fr 1fr;gap:6px}nav button{display:flex;gap:7px;align-items:center;font-size:14px;font-weight:600;text-align:left}nav span{font-size:18px;width:21px;text-align:center;color:var(--lime)}button.on{background:var(--lime);color:#142015}button.on span{color:#142015}
  #filters{margin:9px 0 12px}select{width:50%;font-size:14px;background:#121d18;border:1px solid #354b3d;padding:8px}#tag{font-size:12px;color:var(--muted)}#turn{font-weight:700}#wrap{position:relative;margin:9px auto 0}#board{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);aspect-ratio:1;overflow:hidden;border-radius:10px;isolation:isolate}
  #board button{position:relative;background:var(--a);padding:0;min-width:0;min-height:0;border-radius:0;display:grid;place-items:center;color:var(--b);user-select:none;-webkit-tap-highlight-color:transparent}
  #board .dark{background:var(--b);color:var(--a)}#board .last:before,#board .sel:before{content:"";position:absolute;inset:0;background:#f4ec4260}#board .sel:before{background:#ffbf49bb;box-shadow:inset 0 0 0 3px #f5b034}
  #board .legal:after{content:"";position:absolute;width:24%;height:24%;border-radius:50%;background:#14201955}#board .capture:after{width:83%;height:83%;background:none;border:3px solid #14201961}#board .tip{box-shadow:inset 0 0 0 4px #f88437}
  #board svg{position:absolute;width:94%;height:94%;filter:drop-shadow(0px 1px 1px #0003)}#board small{position:absolute;font-size:9px;line-height:1;color:inherit;font-weight:800;left:2px;top:2px}#board .file{inset:auto 2px 2px auto}
  #cover{position:absolute;inset:0;background:#102019f7;border:1px solid #35493a;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:15px;gap:12px}#cover h2,#cover p{margin:0}#cover p{max-width:300px;color:#d2dfd6}#cover strong{font-size:36px;color:var(--lime)}
  .primary{background:var(--lime);color:#101b13;font-weight:750;padding:13px 18px}#message{font-weight:600;color:var(--lime);font-size:14px;padding:10px 0;min-height:40px}#message.bad,#warning{color:#ffab88}.acts button{flex:1}.acts .primary{flex:1.4}.status{font-size:13px;color:var(--muted);margin:12px 0 6px;flex-wrap:wrap}#clock{color:#ffcf70;font:bold 22px monospace}#clock:empty{display:none}
  footer{text-align:center;padding:8px}#sheet{position:fixed;inset:0;z-index:4;background:#060d0ae6;display:grid;place-items:center;padding:14px}article{background:var(--panel);border:1px solid #3b5145;padding:18px;border-radius:22px;width:min(430px,100%);max-height:92vh;overflow:auto}article p{color:var(--muted);font-size:14px}article button{background:#304238;flex:1}article h3{margin:5px 0 10px}.swatch{height:45px;border:3px solid #22322a}.swatch.on{border-color:var(--lime)}article .close{width:100%;margin-top:15px}article svg{width:32px;vertical-align:middle} [hidden]{display:none!important}
  @media(max-width:365px){nav button{font-size:12px;padding:7px 4px;gap:3px}main{padding:10px}#stats small{font-size:11px}}
  @media(max-height:735px){#stats{padding:5px 0;margin-bottom:6px}nav button{min-height:32px;padding:5px}header{margin-bottom:6px}}
  `;
  if(/Android/i.test(navigator.userAgent))css.textContent+='main{padding-top:max(34px,env(safe-area-inset-top));padding-bottom:max(48px,env(safe-area-inset-bottom))}';
  document.head.appendChild(css);
  document.body.innerHTML=`<main>
  <header><b><i>♞</i>MARS <em>CHESS</em></b><div><button id="lang"></button><button id="settings">⚙</button></div></header>
  <div id="stats"></div><nav id="modes"></nav>
  <div class="row" id="filters"><select id="deck"></select><select id="level"></select></div>
  <div class="row"><span id="turn"></span><b id="clock"></b><span id="tag"></span></div>
  <div id="wrap"><div id="board"></div><div id="cover" hidden></div></div>
  <div id="message" role="status"></div>
  <div class="acts"><button id="hint"></button><button id="stop"></button><button id="next" class="primary"></button></div>
  <div class="status" id="meta"></div><footer id="foot"></footer><div id="warning"></div></main>
  <div id="sheet" hidden><article role="dialog" aria-modal="true" id="panel"></article></div>`;
  const palettes=[['#ebeed9','#7b9b78'],['#f5debb','#b27851'],['#dfebf1','#648399'],['#eae3f4','#9180ae']];
  const shapes={
    p:'M15 34Q21 31 20 24C12 18 16 9 23 9S34 18 26 24Q25 31 31 34Z',
    k:'M12 34Q13 30 9 23Q4 12 15 14L23 18L31 14Q42 12 37 23Q33 30 34 34ZM21 17V11H16V7H21V3H25V7H30V11H25V17Z',
    q:'M12 34L6 13L16 22L15 9L23 20L31 9L30 22L40 13L34 34Z',
    r:'M12 34L15 29V20L10 16V7H16V12H20V7H26V12H30V7H36V16L31 20V29L34 34Z',
    b:'M12 34L19 29Q5 21 23 6L27 10L21 20L30 14Q37 24 27 29L34 34Z',
    n:'M10 34Q11 29 20 24L23 18L13 24L8 21L10 16L17 10L16 5L23 8L27 5Q39 14 36 34Z'
  };
  const graphic={p:'M13 34L20 24L14 17L23 8L32 17L26 24L33 34Z',n:'M10 34L25 17L13 23L7 18L21 6L31 10L38 34Z',b:'M12 34L18 28L12 20L23 5L28 12L21 22L31 16L34 21L28 28L34 34Z',k:'M12 34L8 16L23 22L38 16L34 34ZM23 4L30 11L23 18L16 11Z',q:'M12 34L5 10L17 21L23 5L29 21L41 10L34 34Z',r:'M10 34L16 22L9 16V8H17V14H29V8H37V16L30 22L36 34Z'};
  function icon(p,style=s.pieces){
    const w=p.color==='w',k=p.type,ink=w?'#20262a':'#101619',accent=w?ink:'#e1e5dc';
    return `<svg viewBox="0 0 46 46" aria-hidden="true"><g fill="${w?'#fffef5':'#20272b'}" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"><path d="${(style?graphic:shapes)[k]}"/><path d="M${k==='p'?'15 34H31L35 40H11':'11 34H35L39 40H7'}Z"/>${k==='q'&&!style?[[6,12],[15,8],[31,8],[40,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.1"/>`).join(''):''}</g><path stroke="${accent}" stroke-linecap="round" stroke-width="1.6" fill="none" d="${k==='n'?'M18 15h1M28 15Q35 21 31 30':k==='r'?'M16 20H30M16 29H30':k==='k'?'M15 28Q23 25 31 28':k==='q'?'M15 29H31':k==='b'?'M19 29H27':'M20 25H26'}"/></svg>`;
  }
  function draw(){
    const board=$('board'), colors=palettes[s.theme];
    board.style.setProperty('--a',colors[0]);board.style.setProperty('--b',colors[1]);
    if(!game){board.innerHTML='';return}
    const moves=sel?game.moves({square:sel,verbose:true}).map(m=>m.to):[];
    const tip=help>1&&!done&&cur.moves[step]?cur.moves[step].slice(2,4):'';
    let html='';
    for(let j=0;j<64;j++){
      const k=side==='w'?j:63-j,f='abcdefgh'[k%8],r=8-Math.floor(k/8),sq=f+r,p=game.get(sq);
      const cls=[(j%8+Math.floor(j/8))%2?'dark':'',sel===sq?'sel':'',last&&last.includes(sq)?'last':'',moves.includes(sq)?'legal'+(p?' capture':''):'',tip===sq?'tip':''].join(' ');
      html+='<button data-sq="'+sq+'" aria-label="'+sq+(p?' '+glyph[p.color][p.type]:'')+'" class="'+cls+'">'+
        (p?icon(p):'')+(j%8===0?'<small>'+r+'</small>':'')+(j>=56?'<small class="file">'+f+'</small>':'')+'</button>';
    }
    board.innerHTML=html;
  }
  function stats(){
    const run=day()-s.day<=1?s.days:0;
    $('stats').innerHTML=[[num(s.elo),t(13)],[run+(day()===s.day?' ✓':''),t(11)],[num(s.solved),t(12)]].map(([v,n])=>'<div><strong>'+v+'</strong><small>'+n+'</small></div>').join('');
    text('meta',t(35)+' '+(s.attempts?Math.round(100*s.correct/s.attempts):0)+'%   ·   '+t(36)+' '+s.streak+'   ·   '+t(48)+' '+num(mode===3?qlen():pool.length));
    text('foot',decks[0].length===4?t(47):'MARS CHESS   /   OFFLINE   •   LICHESS CC0');
  }
  function ui(){
    stats();
    document.documentElement.lang=s.lang==='kz'?'kk':s.lang;
    text('lang',s.lang.toUpperCase());$('settings').ariaLabel=t(30);
    $('modes').innerHTML=['♞','♜','⚡','↺'].map((g,n)=>'<button data-mode="'+n+'" class="'+(n===mode?'on':'')+'"><span>'+g+'</span>'+t(n)+(n===3?' · '+qlen():'')+'</button>').join('');
    for(const [id,values,start] of [['deck',[4,5],s.deck],['level',[6,7,8,9,10],s.level]]){
      $(id).innerHTML=values.map((v,j)=>'<option value="'+j+'" '+(id==='deck'&&!decks[j].length?'disabled':'')+'>'+t(v)+'</option>').join('');
      $(id).value=start;$(id).disabled=playing||mode===3;
    }
    $('filters').hidden=mode===3;
    text('turn',playing?t(mode)+' · '+score:cur?(done?t(20):t(side==='w'?18:19)):t(mode));
    text('tag',cur?(playing?(side==='w'?'♔ ':'♚ '):'')+cur.rating+'  ·  #'+cur.id:'');
    if(!playing||!timed())text('clock','');
    $('hint').hidden=challenge();
    $('hint').disabled=!!done||!cur;
    text('hint',help?t(68):t(15));
    $('stop').hidden=!playing;text('stop',t(25));
    $('next').hidden=!cur||mode===1; text('next',done?t(16)+' →':t(17)+' →');
    $('next').disabled=!!busy;
    $('message').className=notice===21?'bad':'';
    text('message',notice===''?'':t(notice)+((done||notice===21)&&delta?'  '+(delta>0?'+':'')+delta+' Elo':''));
    const overlay=challenge()&&!playing||!cur;
    $('cover').hidden=!overlay;
    if(overlay){
      let title=challenge()?(finished?t(timed()&&deadline&&Date.now()>=deadline?27:26):t(mode)):t(mode===3?(finished?51:28):29);
      $('cover').innerHTML='<h2>'+title+'</h2>'+(challenge()&&pool.length?
        (finished?'<strong>'+score+'</strong>':'<p>'+t(mode===1?37:38)+'</p>')+'<small>'+t(14)+' · '+s.best[mode]+'</small><button id="go" class="primary">'+t(finished?24:23)+'</button>':
        '<p>'+t(mode===3?39:29)+'</p><button id="back" class="primary">'+t(0)+'</button>');
      if($('go'))$('go').onclick=startRound;
      if($('back'))$('back').onclick=()=>enter(0);
    }
  }
  function enter(n){
    if(playing)return;
    mode=n;finished=false;score=0;deadline=0;serial++;busy=false;
    cur=game=null;done=false;help=0;notice='';
    pool=n===3?Object.values(s.queue):s.level?decks[s.deck].filter(x=>tier(x)===s.level):decks[s.deck];
    i=n===0?(s.pos[key()]||0)%Math.max(1,pool.length):0;
    if(challenge()||!pool.length){draw();ui()}else load();
  }
  function play(m){
    const move=game.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]||'q'});
    if(move)last=m.slice(0,4);
    return !!move;
  }
  function load(){
    serial++;busy=false;sel=last=null;help=delta=0;dirty=done=false;notice='';
    for(let trial=0;trial<Math.min(pool.length,60);trial++){
      if(i>=pool.length){
        if(challenge()){endRound();return}
        i=0;
      }
      try{
        cur=unpack(pool[i++]);game=new Chess();
        if(!cur||cur.moves.length<2||cur.moves.length%2||!game.load(cur.fen)||!play(cur.moves[0]))continue;
        side=game.turn();step=1;draw();ui();return;
      }catch(e){console.warn(e)}
    }
    game=cur=null;draw();ui();text('warning',t(61));
  }
  function next(){
    if(mode===0){s.pos[key()]=i%pool.length;save()}
    if(mode===3){
      pool=Object.values(s.queue);i=0;
      if(!pool.length){enter(3);finished=true;ui();return}
    }
    load();
  }
  function rate(win){
    if(mode!==0||s.rated[cur.id])return;
    s.rated[cur.id]=1;
    if(help)return;
    const expected=1/(1+Math.pow(10,(cur.rating-s.elo)/400));
    delta=Math.round(32*((win?1:0)-expected));
    s.elo=Math.max(100,s.elo+delta);
  }
  function remember(){
    delete s.queue[cur.id];s.queue[cur.id]=cur;
  }
  function fail(skip=false){
    if(!dirty){rate(false);dirty=true;s.streak=0}
    remember();save();notice=21;
    if(mode===1){endRound();return}
    if(skip){next();return}
    draw();ui();
  }
  function success(){
    done=true;rate(true);s.solved++;
    if(!dirty&&!help){s.streak++;delete s.queue[cur.id]}else remember();
    const today=day();
    if(today!==s.day){s.days=today===s.day+1?s.days+1:1;s.day=today}
    if(mode===0)s.pos[key()]=i%pool.length;
    if(playing){score++;s.best[mode]=Math.max(s.best[mode],score);busy=true}
    notice=playing?20:dirty||help?62:game.in_checkmate()?54:20;
    save();draw();ui();
    if(playing){
      let id=serial;
      setTimeout(()=>{if(id===serial&&playing&&!expired())next()},330);
    }
  }
  function move(from,to,promote){
    if(expired()||busy||!cur||done)return;
    sel=null;const m=from+to+promote,expected=cur.moves[step];
    s.attempts++;
    if(m!==expected){
      const test=new Chess(game.fen());
      if(!test.move({from,to,promotion:promote||'q'})||!test.in_checkmate()){fail();return}
      play(m);s.correct++;success();return;
    }
    if(!play(m)){text('warning',t(61));return}
    s.correct++;step++;save();
    if(step===cur.moves.length){success();return}
    busy=true;notice=20;draw();ui();
    const id=serial;
        setTimeout(()=>{
      if(serial!==id||expired())return;
      if(!play(cur.moves[step++])){
        busy=false;
        ui();
        text('warning',t(61));
        return;
      }
      busy=false;
      notice=64;
      draw();
      ui();
    },230);
  }

  function tap(sq){
    if(!cur||done||busy||expired())return;

    const p=game.get(sq);

    if(p&&p.color===side){
      sel=sel===sq?null:sq;
      draw();
      return;
    }

    if(!sel)return;

    const from=sel;

    if(!game.moves({
      square:from,
      verbose:true
    }).some(m=>m.to===sq)){
      sel=null;
      draw();
      return;
    }

    if(game.get(from).type==='p'&&/[18]$/.test(sq)){
      $('panel').innerHTML=
        '<h3>'+t(43)+'</h3><div class="row">'+
        [...'qrbn'].map(type=>
          '<button data-p="'+type+'">'+
          icon({type,color:side})+
          '</button>'
        ).join('')+'</div>';

      $('sheet').hidden=false;

      $('panel').querySelectorAll('button')
        .forEach(el=>el.onclick=()=>{
          $('sheet').hidden=true;
          move(from,sq,el.dataset.p);
        });

    }else{
      move(from,sq,'');
    }
  }

  function expired(){
    if(playing&&timed()&&Date.now()>=deadline){
      endRound();
      return true;
    }
    return false;
  }

  function tick(){
    if(!playing||!timed()||expired())return;

    const sec=Math.max(
      0,
      Math.ceil((deadline-Date.now())/1000)
    );

    text(
      'clock',
      Math.floor(sec/60)+':'+
      String(sec%60).padStart(2,'0')
    );
  }

  function startRound(){
    if(!pool.length||playing)return;

    pool=pool.slice();

    for(let j=pool.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));
      [pool[k],pool[j]]=[pool[j],pool[k]];
    }

    playing=true;
    score=0;
    finished=false;
    i=0;

    deadline=timed()?Date.now()+180000:0;

    load();

    if(timed()){
      tick();
      timer=setInterval(tick,200);
    }
  }

  function endRound(){
    clearInterval(timer);
    serial++;
    busy=false;
    playing=false;
    finished=true;
    notice='';

    $('sheet').hidden=true;

    cur=game=null;

    save();
    ui();
  }

  $('board').onclick=e=>{
    const b=e.target.closest('[data-sq]');

    if(b)tap(b.dataset.sq);
  };

  $('modes').onclick=e=>{
    const b=e.target.closest('[data-mode]');

    if(!b||+b.dataset.mode===mode)return;

    if(playing)endRound();

    enter(+b.dataset.mode);
  };

  for(const id of ['deck','level']){
    $(id).onchange=()=>{
      s[id]=+$(id).value;
      save();
      enter(mode);
    };
  }

  $('next').onclick=()=>{
    if(!cur||busy||expired())return;

    if(done){
      next();
    }else{
      fail(true);
    }
  };

  $('stop').onclick=endRound;

  $('hint').onclick=()=>{
    if(!cur||busy||done||challenge())return;

    help++;
    remember();

    sel=cur.moves[step].slice(0,2);
    notice=55;

    save();
    draw();
    ui();
  };

  $('lang').onclick=()=>{
    s.lang={
      ru:'en',
      en:'kz',
      kz:'ru'
    }[s.lang];

    save();
    ui();
  };

  function settings(){
    $('sheet').hidden=false;

    $('panel').innerHTML=
      '<h3>'+t(30)+'</h3>'+
      '<p>'+t(31)+'</p>'+
      '<div class="row">'+

      palettes.map(([a,b],j)=>
        '<button aria-label="'+t(31)+' '+(j+1)+
        '" class="swatch '+
        (s.theme===j?'on':'')+
        '" data-color="'+j+
        '" style="background:linear-gradient(130deg,'+
        a+' 50%,'+b+' 50%)"></button>'
      ).join('')+

      '</div>'+
      '<p>'+t(32)+'</p>'+
      '<div class="row">'+

      [0,1].map(j=>
        '<button class="'+
        (s.pieces===j?'on':'')+
        '" data-style="'+j+'">'+
        icon({type:'n',color:'b'},j)+
        t(33+j)+'</button>'
      ).join('')+

      '</div>'+
      '<p>'+t(52)+'</p>'+
      '<p>'+t(66)+'</p>'+
      '<button id="close" class="primary close">'+
      t(40)+'</button>';

    $('panel').querySelectorAll('[data-color]')
      .forEach(el=>el.onclick=()=>{
        s.theme=+el.dataset.color;
        save();
        draw();
        settings();
      });

    $('panel').querySelectorAll('[data-style]')
      .forEach(el=>el.onclick=()=>{
        s.pieces=+el.dataset.style;
        save();
        draw();
        settings();
      });

    $('close').onclick=()=>{
      $('sheet').hidden=true;
    };
  }

  $('settings').onclick=settings;

  $('sheet').onclick=e=>{
    if(e.target===$('sheet')){
      $('sheet').hidden=true;
    }
  };

  document.addEventListener('visibilitychange',()=>{
    tick();
    stats();
  });

  const v=s.mars3||(s.mars3={
 cup:0,n:0,list:[],name:'Mars',av:'♞',sound:true,
 mates:0,q:0,peak:s.streak,days:s.days,
 hist:[s.elo],last:[],sniper:false,metal:0
});

const titles=[
 'Чемпионат района',
 'Чемпионат области',
 'Чемпионат Казахстана',
 'Чемпионат Азии',
 'Турнир претендентов',
 'Чемпионат мира'
];

const prizes=[
 'Янтарь',
 'Бронза',
 'Мрамор',
 'Сапфир',
 'Золото',
 'Чемпион'
];

const bounds=[
 600,1000,1300,1600,1900,2200,2500,3100
];

const ranks=[
 'Новичок',
 'Любитель',
 'Разрядник',
 'Эксперт',
 'Кандидат в мастера',
 'Мастер',
 'Международный мастер',
 'Гроссмейстер',
 'Легенда'
];

const rank=()=>ranks[
 [800,1200,1600,2000,2200,2400,2600,2800]
 .filter(x=>s.elo>=x).length
];

const bar=document.createElement('div');

bar.className='row';
bar.style.marginBottom='9px';

bar.innerHTML=
 '<button id="career" style="flex:1;color:#ffda88"></button>'+
 '<button id="prof">♞ Профиль</button>';

$('modes').before(bar);

const close3=()=>$('sheet').hidden=true;

function panel3(html){
 $('sheet').hidden=false;

 $('panel').innerHTML=html+
 '<button class="close primary" id="exit3">Закрыть</button>';

 $('panel').scrollTop=0;
 $('exit3').onclick=close3;
}

let audio3,anim3;

function beep(notes){
 if(!v.sound)return;

 try{
  audio3=audio3||new AudioContext();
  audio3.resume();

  notes.forEach((hz,j)=>{
   let o=audio3.createOscillator();
   let g=audio3.createGain();
   let a=audio3.currentTime+j*.09;

   o.frequency.value=hz;

   g.gain.setValueAtTime(.09,a);
   g.gain.exponentialRampToValueAtTime(.001,a+.14);

   o.connect(g);
   g.connect(audio3.destination);

   o.start(a);
   o.stop(a+.15);
  });
 }catch(e){}
}

const oldUI=ui;
const oldNext=next;
const oldWin=success;
const oldFail=fail;
const oldDraw=draw;
const oldPlay=play;
const oldLoad=load;

ui=()=>{
 oldUI();

 text('career','🏆 Карьера · '+v.cup+'/6');
 text('prof',v.av+' Профиль');

 $('career').disabled=playing;
 $('prof').disabled=playing;

 if(mode===4){
  $('filters').hidden=true;
  $('hint').hidden=true;
  $('next').hidden=!done;

  text(
   'career',
   titles[v.cup]+
   (i===11?' · Босс':' · '+i+'/10')
  );
 }
};

load=()=>{
 step=0;
 anim3=null;
 oldLoad();
};

play=m=>{
 const ok=oldPlay(m);

 if(ok&&step>0){
  anim3=m;

  beep(
   game.in_checkmate()?
   [523,659,784,1046]:
   game.in_check()?
   [460,690]:
   game.history().slice(-1)[0].includes('x')?
   [210,145]:[330]
  );
 }

 return ok;
};

draw=()=>{
 oldDraw();

 const cell=sq=>document.querySelector(
  '[data-sq="'+sq+'"]'
 );

 if(v.metal){
  const colors=[
   '',
   '#884422',
   '#123c87',
   '#482c55'
  ];

  document.querySelectorAll('#board svg')
  .forEach(el=>{
   const g=el.querySelector('g');

   if(g.getAttribute('fill')==='#20272b'){
    g.setAttribute('fill',colors[v.metal]);
   }else if(v.metal===3){
    g.setAttribute('fill','#ffd373');
   }
  });
 }

 if(!anim3)return;

 let a=cell(anim3.slice(0,2));
 let b=cell(anim3.slice(2,4));

 anim3=null;

 if(!a||!b)return;

 const el=b.querySelector('svg');

 if(el&&el.animate){
  el.style.zIndex=3;

  el.animate([
   {
    transform:'translate('+
    (a.offsetLeft-b.offsetLeft)+'px,'+
    (a.offsetTop-b.offsetTop)+'px)'
   },
   {
    transform:'none'
   }
  ],180);
 }
};

function graph3(){
 if(v.hist[v.hist.length-1]!==s.elo){
  v.hist.push(s.elo);
  v.hist=v.hist.slice(-50);
 }
}

fail=skip=>{
 oldFail(skip);

 graph3();
 save();

 if(!skip){
  beep([155,105]);

  if(v.vib&&navigator.vibrate){
   navigator.vibrate(45);
  }
 }
};

success=()=>{
 if(done)return;

 const before=rank();

 oldWin();

 graph3();

 const clean=!dirty&&!help;

 if(!clean)s.streak=0;

 v.peak=Math.max(v.peak,s.streak);
 v.days=Math.max(v.days,s.days);

 v.last.push(+clean);
 v.last=v.last.slice(-100);

 if(
  v.last.length===100&&
  v.last.reduce((a,b)=>a+b,0)>=96
 ){
  v.sniper=true;
 }

 if(clean&&game.in_checkmate()){
  v.mates++;
 }

 const h=game.history({verbose:true});

 if(
  clean&&h.some((m,j)=>
   j%2===1&&
   m.piece==='q'&&
   m.captured!=='q'&&
   h[j+1]?.captured==='q'&&
   h[j+1].to===m.to
  )
 ){
  v.q++;
 }

 if(mode===4)v.n++;

 save();
 ui();

 if(before!==rank()){
  text('message','★ '+rank());
 }

 if(mode===4&&v.n===11){
  v.n=0;
  v.list=[];
  v.cup++;

  save();

  beep([392,494,587,784,988]);

  enter(0);
  map3(true);
 }
};

function start3(){
 const k=v.cup;

 if(k>=6)return;

 if(!v.list.length){
  const a=[];
  const b=[];

  for(const x of decks[0]){
   if(typeof x!=='string')continue;

   const r=+x.split(',',4)[3];

   if(r>=bounds[k]&&r<bounds[k+1]){
    a.push(x);
   }

   if(r>=bounds[k+1]&&r<bounds[k+2]){
    b.push(x);
   }
  }

  if(a.length<10||!b.length){
   text('message','База не загружена');
   close3();
   return;
  }

  const take=z=>unpack(
   z.splice(
    Math.floor(Math.random()*z.length),1
   )[0]
  );

  v.list=Array.from(
   {length:10},
   ()=>take(a)
  );

  v.list.push(take(b));

  save();
 }

 close3();

 mode=4;
 pool=v.list;
 i=v.n;

 load();
}

next=()=>{
 if(mode===4){
  start3();
 }else{
  oldNext();
 }
};

function map3(win=false){
 panel3(
  '<h3>🏆 '+
  (win?'Кубок завоёван!':'Карьера')+
  '</h3>'+

  (win?
  '<b>Награда — '+prizes[v.cup-1]+'</b>':
  '')+

  '<p>10 задач и босс. Без подсказок. Ошибся — попробуй снова.</p>'+

  titles.map((x,j)=>
   '<p>'+
   (j<v.cup?'🏆':j===v.cup?'▶':'🔒')+
   ' '+x+
   '<br><small>'+
   bounds[j]+'–'+(bounds[j+1]-1)+
   ' · '+prizes[j]+
   '</small></p>'
  ).join('')+

  (v.cup<6?
   '<button class="primary" id="go3">Играть · '+
   v.n+'/10</button>':
   '<h3>Чемпион мира!</h3>')
 );

 if($('go3')){
  $('go3').onclick=start3;
 }
}

$('career').onclick=()=>map3();

palettes.push(
 ['#ffe6ba','#a76533'],
 ['#ecf4ef','#56736b'],
 ['#ffedac','#94632f']
);

const oldSettings=settings;

settings=()=>{
 oldSettings();

 $('panel').querySelectorAll('[data-color]')
 .forEach(b=>{
  if(+b.dataset.color>=4){
   b.hidden=v.cup<2*(+b.dataset.color)-7;
  }
 });
};

$('settings').onclick=settings;

function profile3(){
 const lo=Math.min(...v.hist);
 const hi=Math.max(...v.hist);

 const pts=v.hist.map((n,j)=>[
  5+285*j/Math.max(1,v.hist.length-1),
  52-45*(n-lo)/Math.max(1,hi-lo)
 ].join(',')).join(' ');

 const medals=[
  ['Рижский волшебник',v.q,100],
  ['Бессмертный',v.peak,50],
  ['Снайпер',+v.sniper,1],
  ['Одержимый',v.days,30],
  ['Машина',s.solved,10000],
  ['Убийца королей',v.mates,1000]
 ];

 panel3(
  '<h3>'+v.av+' '+rank()+
  ' · '+s.elo+'</h3>'+

  '<input id="nick3" maxlength="22" style="width:90%;padding:10px;font-size:16px">'+

  '<p>'+
  [...'♞♛♜♚♝'].map(x=>
   '<button data-av="'+x+'">'+x+'</button>'
  ).join(' ')+
  '</p>'+

  '<svg style="width:100%" viewBox="0 0 300 60">'+
  '<polyline points="'+pts+
  '" fill="none" stroke="#c3f678" stroke-width="3"/>'+
  '</svg>'+

  '<h3>Достижения</h3>'+

  medals.map(([n,a,b])=>
   '<p>'+
   (a>=b?'🏅':'☆')+
   ' '+n+' · '+a+'/'+b+
   '</p>'
  ).join('')+

  '<button id="snd">Звук '+
  (v.sound?'✓':'–')+
  '</button> '+

  '<button id="vib">Вибрация '+
  (v.vib?'✓':'–')+
  '</button>'+

  '<p>Фигуры</p>'+

  ['Обычные','Бронза','Сапфир','Чемпион']
  .map((x,j)=>
   '<button data-metal="'+j+'" '+
   (v.cup<j*2?'disabled':'')+
   '>'+x+'</button>'
  ).join(' ')
 );

 $('nick3').value=v.name;

 $('nick3').oninput=e=>{
  v.name=e.target.value;
  save();
 };

 $('snd').onclick=()=>{
  v.sound=!v.sound;
  save();
  beep([523]);
  profile3();
 };

 $('vib').onclick=()=>{
  v.vib=!v.vib;
  save();
  profile3();
 };

 $('panel').querySelectorAll('[data-av],[data-metal]')
 .forEach(b=>b.onclick=()=>{
  if(b.dataset.av){
   v.av=b.dataset.av;
  }else{
   v.metal=+b.dataset.metal;
  }

  save();
  draw();
  ui();
  profile3();
 });
}

$('prof').onclick=profile3;

{
const btn=document.createElement('button');
btn.textContent='♟ Бот';
btn.style.color='var(--lime)';
bar.append(btn);

const main=document.querySelector('main');
const box=document.createElement('main');

box.hidden=true;
main.before(box);

const levels=[
 'Вдвоём',
 'Новичок',
 'Любитель',
 'Клубный',
 'Эксперт',
 'Мастер'
];

const val={
 p:100,
 n:320,
 b:330,
 r:500,
 q:900,
 k:0
};

let B,P,seat,pick,job=0,thinking=false;

const human=()=>!P.lv||B.turn()===P.color;
const rand=a=>a[Math.floor(Math.random()*a.length)];

function setup(){
 if(playing||busy)return;

 panel3(
  '<h3>♞ Играть партию</h3>'+
  '<p>Соперник и цвет фигур</p>'+
  '<div class="row">'+
  '<select id="skill">'+
  levels.map((x,j)=>
   '<option value="'+j+'">'+x+'</option>'
  ).join('')+
  '</select>'+
  '<select id="color">'+
  '<option value="w">Белые</option>'+
  '<option value="b">Чёрные</option>'+
  '<option value="r">Случайно</option>'+
  '</select></div>'+
  '<p>Новая партия заменит сохранённую. Рейтинг задач не меняется.</p>'+
  (s.bot?
   '<button id="resume" class="primary close">Продолжить · '+
   levels[s.bot.lv]+'</button>':
   '')+
  '<button class="close" id="begin">Новая партия</button>'
 );

 $('skill').value=s.bot?s.bot.lv:2;
 $('color').value=s.bot?s.bot.color:'w';

 if($('resume')){
  $('resume').onclick=()=>openGame(s.bot);
 }

 $('begin').onclick=()=>{
  let c=$('color').value;

  openGame({
   lv:+$('skill').value,
   color:c==='r'?rand(['w','b']):c,
   m:[]
  });
 };
}

btn.onclick=setup;

function openGame(data){
 B=new Chess();
 P=data;

 for(const m of P.m){
  if(!B.move(m)){
   text('resume','Ошибка записи');
   return;
  }
 }

 close3();

 s.bot=P;
 save();

 seat=P.color;
 pick=null;

 main.hidden=true;
 $('board').id='puzzleBoard';

 box.hidden=false;

 box.innerHTML=`
 <header>
  <b><i>♞</i>MARS <em>CHESS</em></b>
  <button id="leave">← Меню</button>
 </header>

 <div class="row">
  <b id="whose"></b>
  <small id="opponent"></small>
 </div>

 <div style="margin:12px 0" id="board"></div>

 <div id="info"
 style="min-height:36px;color:var(--lime)"
 role="status"></div>

 <div class="acts">
  <button id="undo">↶ Отмена</button>
  <button id="idea">Совет</button>
  <button id="flip">⇅ Доска</button>
 </div>

 <p id="moves"
 style="overflow:auto;max-height:88px;line-height:1.7">
 </p>

 <div class="row">
  <small id="balance"></small>
  <button id="again">Новая партия</button>
 </div>`;

 text('opponent',levels[P.lv]);

 $('leave').onclick=leave;

 $('again').onclick=()=>{
  leave();
  setup();
 };

 $('flip').onclick=()=>{
  seat=seat==='w'?'b':'w';
  paint();
 };

 $('undo').onclick=()=>{
  cancel();

  do{
   B.undo();
   P.m.pop();
  }while(P.m.length&&!human());

  pick=null;

  save();
  refresh();
 };

 $('idea').onclick=()=>think(true);

 $('board').onclick=e=>{
  const el=e.target.closest('[data-sq]');

  if(!el||thinking||!human()||B.game_over()){
   return;
  }

  let to=el.dataset.sq;
  let p=B.get(to);

  if(p&&p.color===B.turn()){
   pick=pick===to?null:to;
   paint();
   return;
  }

  if(!pick)return;

  let from=pick;

  let options=B.moves({
   square:from,
   verbose:true
  }).filter(x=>x.to===to);

  if(!options.length){
   text('info','Так ходить нельзя');
   return;
  }

  if(options.length===1){
   return put(options[0]);
  }

  panel3(
   '<h3>Превращение пешки</h3>'+
   '<div class="row">'+
   options.map((m,j)=>
    '<button data-prom="'+j+'">'+
    icon({
     color:B.turn(),
     type:m.promotion
    })+
    '</button>'
   ).join('')+
   '</div>'
  );

  $('panel').querySelectorAll('[data-prom]')
  .forEach(x=>x.onclick=()=>{
   close3();
   put(options[x.dataset.prom]);
  });
 };

 window.scrollTo(0,0);
 refresh();
}

function cancel(){
 job++;
 thinking=false;
}

function leave(){
 cancel();

 box.hidden=true;
 box.innerHTML='';

 $('puzzleBoard').id='board';
 main.hidden=false;
}

function paint(){
 const prev=[
  game,side,sel,help,last,anim3
 ];

 const m=P.m[P.m.length-1];

 game=B;
 side=seat;
 sel=pick;
 help=0;
 last=m?m.from+m.to:null;

 try{
  draw();
 }finally{
  [game,side,sel,help,last,anim3]=prev;
 }

 anim3=null;
}

function refresh(){
 paint();

 const over=B.game_over();
 const white=B.turn()==='w';

 const turn=white?
 'Ход белых':'Ход чёрных';

 text(
  'whose',
  over?'Партия окончена':turn
 );

 text(
  'info',
  B.in_checkmate()?
   (white?
    'Мат! Чёрные победили':
    'Мат! Белые победили'):
  B.in_stalemate()?
   'Пат. Ничья':
  over?
   'Ничья':
  B.in_check()?
   'Шах!':turn
 );

 $('undo').disabled=
 P.m.length<(!P.lv||P.color==='w'?1:2);

 $('idea').disabled=over||!human();

 text(
  'moves',
  B.history().map((m,j)=>
   (j%2?'':(j/2+1)+'. ')+m
  ).join('  ')
 );

 $('moves').scrollTop=$('moves').scrollHeight;

 let diff=B.board().flat().reduce(
  (n,p)=>p?
   n+(p.color==='w'?1:-1)*val[p.type]:
   n,
  0
 );

 text(
  'balance',
  diff?
  (diff>0?'Белые +':'Чёрные +')+
  (Math.abs(diff)/100).toFixed(1):
  'Материал равен'
 );

 if(!over&&!human()){
  think(false);
 }
}

function put(m){
 const x=B.move(m);

 if(!x)return;

 P.m.push({
  from:x.from,
  to:x.to,
  promotion:x.promotion
 });

 save();

 pick=null;
 anim3=x.from+x.to;

 beep(
  B.in_checkmate()?
  [523,659,784]:
  B.in_check()?
  [550,740]:
  x.captured?
  [220,150]:
  [320]
 );

 refresh();
}

async function think(hint){
 if(thinking||B.game_over())return;

 const id=++job;
 const l=hint?5:P.lv;

 thinking=true;

 $('idea').disabled=true;

 text(
  'info',
  hint?'Ищу ход…':'Бот думает…'
 );

 const pause=ms=>new Promise(
  r=>setTimeout(r,ms)
 );

 await pause(180);

 if(id!==job)return;

 const C=new Chess(B.fen());

 const moves=C.moves({
  verbose:true
 });

 let best=rand(moves);

 let cut=performance.now()+
 [0,0,200,500,1000,1900][l];

 let slice=performance.now();
 let nodes=0;

 function evalPos(){
  let n=0;

  C.board().forEach((row,r)=>
   row.forEach((p,f)=>{
    if(!p)return;

    const center=
     7-Math.abs(f-3.5)-Math.abs(r-3.5);

    const up=p.color==='w'?7-r:r;

    let bonus=
     p.type==='p'?
      up*7+center*3:
     p.type==='k'?
      (up===0&&(f===6||f===2)?
       45:-center*5):
     center*(
      p.type==='n'?9:
      p.type==='b'?6:2
     );

    n+=(val[p.type]+bonus)*
    (p.color===C.turn()?1:-1);
   })
  );

  return n;
 }

 function order(m){
  return (
   (m.san.includes('#')?50000:0)+
   (m.promotion?val[m.promotion]:0)+
   (m.captured?
    10*val[m.captured]-val[m.piece]:
    0)+
   (m.san.includes('+')?40:0)
  );
 }

 async function search(d,a,b,ply){
  if(++nodes%12===0){

   if(performance.now()-slice>24){
    await pause(0);
    slice=performance.now();
   }

   if(id!==job||performance.now()>cut){
    throw 'stop';
   }
  }

  if(!d)return evalPos();

  let list=C.moves({
   verbose:true
  });

  if(!list.length){
   return C.in_check()?
   -50000+ply:0;
  }

  list.sort((x,y)=>order(y)-order(x));

  for(const m of list){
   if(m.san.includes('#')){
    return 50000-ply;
   }

   C.move(m);

   let n;

   try{
    n=-await search(
     d-1,-b,-a,ply+1
    );
   }finally{
    C.undo();
   }

   if(n>a)a=n;
   if(a>=b)break;
  }

  return a;
 }

 try{
  for(let depth=1;depth<l;depth++){

   let score=-1e6;
   let choice=best;

   moves.sort((a,b)=>
    (b===best?1e5:order(b))-
    (a===best?1e5:order(a))
   );

   for(const m of moves){

    if(m.san.includes('#')){
     best=m;
     throw 'stop';
    }

    C.move(m);

    let n;

    try{
     n=-await search(
      depth-1,-1e6,-score,1
     );
    }finally{
     C.undo();
    }

    if(depth===1){
     n+=Math.random()*(l===2?85:8);
    }

    if(n>score){
     score=n;
     choice=m;
    }
   }

   best=choice;
  }
 }catch(e){
  if(e!=='stop')console.warn(e);
 }

 if(id!==job)return;

 thinking=false;

 if(hint){
  pick=best.from;

  paint();

  $('board')
  .querySelector('[data-sq="'+best.to+'"]')
  .classList.add('tip');

  text(
   'info',
   'Совет: '+best.from+
   ' → '+best.to+
   ' · '+best.san
  );

  $('idea').disabled=false;

 }else{
  put(best);
 }
}

}

enter(0);

})();
