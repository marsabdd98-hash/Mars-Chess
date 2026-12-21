(() => {
 const $=id=>document.getElementById(id);
 const i18n={ru:{offline:'OFFLINE CHESS TRAINER',daily:'ТВОЯ ШАХМАТНАЯ ТРЕНИРОВКА',title:'Думай. Находи. Побеждай.',subtitle:'Шахматные задачи. Никакого интернета.',database:'ЗАДАЧ В БАЗЕ',solved:'РЕШЕНО',streak:'СЕРИЯ',difficulty:'СЛОЖНОСТЬ',challenge:'ЗАДАЧА',hint:'Подсказка',next:'Следующая задача',tactics:'Тактика дня',tacticsSub:'Развивай комбинационное зрение',progress:'Твой прогресс',footer:'100% офлайн · Без аккаунта',yourTurn:'Твой ход — найди сильнейшее продолжение',correct:'Верно! Отличный ход.',wrong:'Не этот ход. Попробуй ещё раз.',hintText:'Подсказка: обрати внимание на активные фигуры.',done:'Задача решена! Красиво сыграно.',all:'Все',easy:'Легко',medium:'Средне',hard:'Сложно',master:'Мастер',accuracy:'точность',mate:'Мат',fork:'Вилка',pin:'Связка',endgame:'Эндшпиль',tactic:'Тактика',allLevels:'Все уровни'},en:{offline:'OFFLINE CHESS TRAINER',daily:'YOUR CHESS TRAINING',title:'Think. Find. Win.',subtitle:'Chess puzzles. No internet.',database:'PUZZLES IN DATABASE',solved:'SOLVED',streak:'STREAK',difficulty:'DIFFICULTY',challenge:'PUZZLE',hint:'Hint',next:'Next puzzle',tactics:'Tactic of the day',tacticsSub:'Build your tactical vision',progress:'Your progress',footer:'100% offline · No account',yourTurn:'Your move — find the best continuation',correct:'Correct! Excellent move.',wrong:'Not this move. Try again.',hintText:'Hint: look for active pieces.',done:'Puzzle solved! Nicely played.',all:'All',easy:'Easy',medium:'Medium',hard:'Hard',master:'Master',accuracy:'accuracy',mate:'Mate',fork:'Fork',pin:'Pin',endgame:'Endgame',tactic:'Tactics',allLevels:'All levels'},kz:{offline:'ОФЛАЙН ШАХМАТ ЖАТТЫҚТЫРҒЫШЫ',daily:'ШАХМАТ ЖАТТЫҒУЫҢ',title:'Ойлан. Тап. Жең.',subtitle:'Шахмат есептері. Интернет қажет емес.',database:'ҚОРДАҒЫ ЕСЕП',solved:'ШЕШІЛДІ',streak:'ҚАТАР',difficulty:'ҚИЫНДЫҚ',challenge:'ЕСЕП',hint:'Кеңес',next:'Келесі есеп',tactics:'Күн тактикасы',tacticsSub:'Тактикалық ойлауды дамыт',progress:'Жетістігің',footer:'100% офлайн · Аккаунтсыз',yourTurn:'Сенің жүрісің — ең жақсы жалғастыруды тап',correct:'Дұрыс! Тамаша жүріс.',wrong:'Бұл жүріс емес. Қайта байқап көр.',hintText:'Кеңес: белсенді фигураларға назар аудар.',done:'Есеп шешілді! Жарайсың.',all:'Барлығы',easy:'Оңай',medium:'Орташа',hard:'Қиын',master:'Шебер',accuracy:'дәлдік',mate:'Мат',fork:'Қос соққы',pin:'Байлау',endgame:'Эндшпиль',tactic:'Тактика',allLevels:'Барлық деңгейлер'}};
 let lang='ru', puzzles=[], filtered=[], current=null, chess=null, userColor='w', solution=[], step=0, selected=null, hintShown=false, solved=Number(localStorage.solved||0), streak=Number(localStorage.streak||0), attempts=Number(localStorage.attempts||0), correct=Number(localStorage.correct||0), level='all', index=0;
 const glyph={w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}};
 function t(k){return (i18n[lang]||i18n.ru)[k]||k}
 function setLang(l){lang=l;document.documentElement.lang=l;document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));document.querySelectorAll('.chip').forEach(el=>el.textContent=t(el.dataset.level));$('langBtn').textContent=l.toUpperCase()+'⌄';$('ratingLabel').textContent=level==='all'?t('allLevels'):t(level);$('turnText').textContent=t('yourTurn');$('accuracy').textContent=(attempts?Math.round(correct/attempts*100):0)+'% '+t('accuracy');renderBoard()}
 $('langBtn').onclick=()=>{const langs=['ru','en','kz'];setLang(langs[(langs.indexOf(lang)+1)%3])};
 function parseCSV(text){const lines=text.trim().split(/\r?\n/);return lines.slice(1).map(line=>{const a=line.split(',');return {id:a[0],fen:a[1],moves:(a[2]||'').split(' ').filter(Boolean),rating:+a[3]||1000,themes:a[7]||'tactics'};}).filter(p=>p.fen&&p.moves.length>=2)}
 function filter(){filtered=puzzles.filter(p=>level==='all'||(level==='easy'?p.rating<1200:level==='medium'?p.rating>=1200&&p.rating<1800:level==='hard'?p.rating>=1800&&p.rating<2300:p.rating>=2300));$('ratingLabel').textContent=level==='all'?t('allLevels'):t(level);$('totalCount').textContent=puzzles.length.toLocaleString();index=0;loadPuzzle()}
 document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');level=b.dataset.level;filter()});
 function loadPuzzle(){if(!filtered.length){current=null;$('board').innerHTML='';$('feedback').textContent='No puzzles for this level';return}current=filtered[index%filtered.length];index++;chess=new Chess(current.fen);solution=current.moves.slice();step=0;selected=null;hintShown=false;$('rating').textContent=current.rating+' ELO';$('puzzleNumber').textContent='#'+current.id;$('puzzleTitle').textContent=t('challenge')+' · '+(current.rating<1200?t('easy'):current.rating<1800?t('medium'):current.rating<2300?t('hard'):t('master'));$('theme').textContent=themeName(current.themes);$('feedback').textContent='';$('feedback').className='feedback';userColor=chess.turn()==='w'?'b':'w';const first=solution[0];if(first){chess.move({from:first.slice(0,2),to:first.slice(2,4),promotion:first[4]||'q'});step=1}renderBoard();$('turnText').textContent=t('yourTurn')}
 function themeName(s){if(s.includes('mate'))return t('mate');if(s.includes('fork'))return t('fork');if(s.includes('pin'))return t('pin');if(s.includes('endgame'))return t('endgame');return t('tactic')}
 function renderBoard(){if(!chess)return;const board=$('board');board.innerHTML='';const b=chess.board();const rows=userColor==='w'?[7,6,5,4,3,2,1,0]:[0,1,2,3,4,5,6,7];const cols=userColor==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];rows.forEach((r,ri)=>cols.forEach((c,ci)=>{const sq=document.createElement('div');sq.className='sq '+((r+c)%2===0?'dark':'light');const name='abcdefgh'[c]+(r+1);if(selected===name)sq.classList.add('selected');const piece=b[7-r][c];if(piece){const span=document.createElement('span');span.className='piece '+(piece.color==='w'?'white':'black');span.textContent=glyph[piece.color][piece.type];sq.appendChild(span)}sq.onclick=()=>tap(name);board.appendChild(sq)}))}
 function tap(square){if(!current||step>=solution.length)return;if(!selected){const p=chess.get(square);if(p&&p.color===userColor){selected=square;renderBoard()}return}if(selected===square){selected=null;renderBoard();return}const expected=solution[step];const uci=selected+square;let promo='';const piece=chess.get(selected);if(piece&&piece.type==='p'&&(square[1]==='1'||square[1]==='8'))promo='q';const move=uci+promo;selected=null;if(move===expected){chess.move({from:expected.slice(0,2),to:expected.slice(2,4),promotion:expected[4]||'q'});step++;attempts++;correct++;localStorage.attempts=attempts;localStorage.correct=correct;$('feedback').className='feedback';$('feedback').textContent=t('correct');if(step<solution.length){const reply=solution[step];chess.move({from:reply.slice(0,2),to:reply.slice(2,4),promotion:reply[4]||'q'});step++;if(step>=solution.length)finish()}else finish();}else{$('feedback').className='feedback bad';$('feedback').textContent=t('wrong');attempts++;localStorage.attempts=attempts}renderBoard();$('accuracy').textContent=(attempts?Math.round(correct/attempts*100):0)+'% '+t('accuracy')}
 function finish(){solved++;streak++;localStorage.solved=solved;localStorage.streak=streak;$('solvedCount').textContent=solved;$('streak').textContent=streak;$('feedback').className='feedback';$('feedback').textContent=t('done')}
 $('nextBtn').onclick=()=>loadPuzzle();$('hintBtn').onclick=()=>{if(!current)return;hintShown=true;$('feedback').textContent=t('hintText');const m=solution[step];if(m){const sq=[...$('board').children];const target=m.slice(2,4);sq.forEach((el,i)=>{const r=userColor==='w'?7-Math.floor(i/8):Math.floor(i/8);const c=userColor==='w'?i%8:7-i%8;if('abcdefgh'[c]+(r+1)===target)el.classList.add('hint')})}};
 function loadCustom(){
   return new Promise(resolve=>{
     const script=document.createElement('script');
     script.src='custom.js';
     script.onerror=()=>resolve([]);
     script.onload=()=>resolve(Array.isArray(window.marsPuzzles)?window.marsPuzzles:[]);
     document.head.appendChild(script);
   });
 }
 function loadDatabase(){
   return new Promise(resolve=>{
     const request=new XMLHttpRequest();
     request.open('GET','puzzles.csv');
     request.onload=()=>resolve(request.status===0||request.status===200?request.responseText:'');
     request.onerror=request.onabort=request.ontimeout=()=>resolve('');
     request.send();
   });
 }
 function customPuzzle(row){
   try {
     const [id,fen,line,rating,themes='tactics']=row;
     const moves=line.trim().split(/\s+/);
     const game=new Chess();
     if(!id||!game.load(fen)||!Number.isFinite(rating)||moves.length<2||moves.length%2)return null;
     for(const m of moves){
       if(!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m)||
          !game.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]||'q'}))return null;
     }
     return {id,fen,moves,rating,themes:game.in_checkmate()?'mate':themes};
   } catch(e){return null}
 }
 Promise.all([loadCustom(),loadDatabase()]).then(([rows,csv])=>{
   const own=rows.map(customPuzzle).filter(Boolean);
   const base=parseCSV(csv).filter(p=>p.id!=='sample1'&&p.id!=='sample2'&&p.moves.length%2===0);
   puzzles=own.concat(base);
   if(!puzzles.length)throw Error('empty');
   $('solvedCount').textContent=solved;
   $('streak').textContent=streak;
   setLang(lang);
   filter();
   if(!base.length)$('feedback').textContent='Загружены только свои задачи. Проверь puzzles.csv';
 }).catch(e=>{console.error(e);$('feedback').textContent='Ошибка загрузки задач. Проверь chess.min.js и базу.'});
})();
