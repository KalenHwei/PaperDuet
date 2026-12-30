// PaperDuet product tour. The generated HTML remains readable with scripts off.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  // An iPhone, or an iPad (which calls itself a Mac, but has a touch screen).
  var onApplePhone = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io, vo, cleanupMotion;
  var videos = document.querySelectorAll(".frame video");
  var nav = document.querySelector(".nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Control labels follow the language of this page, including after a language switch.
  const words = ({
    en: ["Watch demo","Play","Pause","Close","Previous","Next","Other platforms","Menu"],
    "zh-CN": ["观看演示","播放","暂停","关闭","上一个","下一个","其他平台","菜单"],
    "zh-TW": ["觀看示範","播放","暫停","關閉","上一個","下一個","其他平台","選單"],
    ja: ["デモを見る","再生","一時停止","閉じる","前へ","次へ","その他の OS","メニュー"],
    ko: ["데모 보기","재생","일시 정지","닫기","이전","다음","다른 플랫폼","메뉴"],
    fr: ["Voir la démo","Lire","Pause","Fermer","Précédent","Suivant","Autres plateformes","Menu"],
    de: ["Demo ansehen","Abspielen","Pause","Schließen","Zurück","Weiter","Weitere Systeme","Menü"],
    es: ["Ver demo","Reproducir","Pausa","Cerrar","Anterior","Siguiente","Otras plataformas","Menú"],
    it: ["Guarda la demo","Riproduci","Pausa","Chiudi","Indietro","Avanti","Altre piattaforme","Menu"],
    pl: ["Zobacz demo","Odtwórz","Wstrzymaj","Zamknij","Wstecz","Dalej","Inne systemy","Menu"],
    ru: ["Смотреть демо","Смотреть","Пауза","Закрыть","Назад","Далее","Другие платформы","Меню"]
  })[root.lang];
  const [watch, play, pause, close, prev, next, other, menuName] = words;
  const paths = {
    play:'<path fill="currentColor" stroke="none" d="M6 4.9Q6 3 7.8 4l12 7q1.7 1 0 2l-12 7Q6 21 6 19Z"/>',
    pause:'<path stroke-width="4.2" d="M8 5.6v12.8m8-12.8v12.8"/>',
    expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
    arrow:'<path d="M5 9l7 7 7-7"/>',
    prev:'<path d="m14 5-7 7 7 7"/>',
    next:'<path d="m10 5 7 7-7 7"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    menu:'<path d="M3 8h18M3 16h18"/>',
    lock:'<rect x="4.5" y="10" width="15" height="11" rx="3"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3"/>',
    book:'<path d="M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14"/>',
    translate:'<path d="M2 5h12m-6-3v3m3 0q-1 8-9 12m3-9q2 5 6 7m1 6L17 9l5 12m-8-4h6"/>',
    pen:'<path d="M4 15 16.5 2.5a1.5 1.5 0 0 1 2 0l3 3a1.5 1.5 0 0 1 0 2L9 20l-6 1 1-6ZM14 5l5 5M3 21h17"/>',
    save:'<path d="M12 15V2m-5 8 5 5 5-5M4 14v5q0 2 2 2h12q2 0 2-2v-5"/>',
  };
  function icon(name) {
    return '<svg class="glyph" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
  }
  function el(tag, css, text) {
    const item = document.createElement(tag);
    if (css) item.className = css;
    if (text) item.textContent = text;
    return item;
  }
  function button(name, label, onClick, showText=false) {
    const item = el("button", "tool "+name);
    item.type = "button";
    item.innerHTML = icon(name);
    if (showText) item.append(label);
    else item.setAttribute("aria-label", label);
    item.addEventListener("click", onClick);
    return item;
  }
  function popup(parent, trigger, panel, id) {
    panel.id = id;
    trigger.setAttribute("aria-controls", id);
    function toggle(open) {
      trigger.setAttribute("aria-expanded", String(open));
      parent.classList.toggle("expanded", open);
      panel.hidden = !open;
    }
    toggle(false);
    trigger.addEventListener("click", () => toggle(panel.hidden));
    document.addEventListener("click", e => {
      if (!trigger.contains(e.target)) toggle(false);
    });
    document.addEventListener("focusin", e => {
      if (!parent.contains(e.target)) toggle(false);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !panel.hidden) {
        toggle(false);
        trigger.focus();
      }
    });
  }

  const navLinks = nav.querySelector(".links");
  const cm = nav.querySelector(".cm-btn");
  navLinks.append(cm);
  const moreNav = button("menu",menuName,()=>{});
  const mobileMenu = el("div","compact");
  const mobileLinks = navLinks.cloneNode(true);
  mobileMenu.append(moreNav,mobileLinks);
  nav.querySelector(".actions").append(mobileMenu);
  popup(mobileMenu,moreNav,mobileLinks,"compact-links");
  const showPage = entry => {
    entry.classList.add("in");
    if (io) io.unobserve(entry);
  };
  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) showPage(e.target); });
    }, {rootMargin: "0px 0px 20px"});
  }
  function reveal(item) {
    if (io) {item.classList.add("fade-up");io.observe(item);}
    else showPage(item);
  }

  const hero = document.querySelector(".hero");
  if (hero) buildHome();
  function buildHome() {
    const TAU = 2*Math.PI;
    const wave = new Float32Array(8192);
    for(let i=0;i<wave.length;i++)wave[i]=Math.sin(TAU*i/wave.length);
    const S = a => wave[(a*1303.7972938+16384.5)&8191];
    const C = a => S(a+1.570796327);
    function palette(stops) {
      const lut=new Uint32Array(4096),bytes=new Uint8ClampedArray(lut.buffer);
      let n=0;
      for(let i=0;i<lut.length;i++) {
        const p=i/4095;
        while(p>stops[n+1][0])n++;
        const [lo,a]=stops[n],[hi,b]=stops[n+1];
        let t=(p-lo)/(hi-lo);
        t=t*.38+.62*t*t*(3-2*t);
        for(let k=0;k<3;k++) {
          const offset=16-8*k,x=(a>>offset)&255,y=(b>>offset)&255;
          bytes[i*4+k]=x+(y-x)*t;
        }
        bytes[i*4+3]=255;
      }
      return lut;
    }
    const index = p => Math.min(4095,Math.max(0,p*4095))|0;

    // A broad wash next to a tighter bloom. Both change shape and drift in two dimensions.
    function makeOriginal(w,h) {
      const tone=palette([[0,0x284dcb],[.15,0x3669e6],[.30,0x508dea],[.435,0x8399e7],
        [.525,0xc1a6cf],[.59,0xf0afa0],[.68,0xffc46f],[.80,0xf7a32b],[.95,0xe38813],[1,0xffb43e]]);
      const xg=Array.from({length:3},()=>new Float32Array(w));
      const yg=Array.from({length:3},()=>new Float32Array(h));
      const mixed=new Float32Array(w);
      const u=new Float32Array(w),v=new Float32Array(w);
      return (rgba,t) => {
        const out=new Uint32Array(rgba.buffer);
        const a=TAU*(t%18)/18+2.3;
        const blobs=[
          [.14+.163*S(a-.3),.32+.44*S(2*a+.32),.119+.024*C(a),.60+.13*S(2*a),.84+.22*S(a+.6)],
          [.62+.175*S(a+2.9),.62+.329*C(a*2+.89),.119+.023*S(2*a+.67),.58+.13*S(a+.55),.85-.16*S(a+.4)],
          [.968+.097*S(a+.82),.31+.46*S(a+.45),.092+.019*C(2*a),.66,.41+.32*S(2*a-.76)]
        ];
        blobs.forEach(([cx,cy,sx,sy,b],k)=>{
          const xs=xg[k],ys=yg[k];
          for(let i=0;i<w;i++)xs[i]=b*Math.exp(-.5*((i/w-cx)/sx)**2);
          for(let j=0;j<h;j++)ys[j]=Math.exp(-.5*((j/h-cy)/sy)**2);
        });
        for(let i=0;i<w;i++){
          u[i]=11*i/w+1.48*S(6.9*i/w+2*a)-1.7*C(a);
          v[i]=18*i/w+1.2*C(5*i/w-a)+2*a;
        }
        for(let j=0,k=0;j<h;j++){
          const y=j/h,d=1.95*y+.62*C(2.5*y+a);
          for(let i=0;i<w;i++)mixed[i]=xg[0][i]*yg[0][j]+xg[1][i]*yg[1][j]+xg[2][i]*yg[2][j];
          for(let i=0;i<w;i++,k++){
            const shift=Math.min(w-1.0001,Math.max(0,i+w*.027*S(2.9*y+u[i]*.56+2*a)));
            const x=shift|0, b=mixed[x]+(mixed[x+1]-mixed[x])*(shift-x);
            out[k]=tone[index(.095+.88*b+.086*S(u[i]+d)+.069*C(v[i]-3.2*y)+.022*S(1.5*v[i]+d+y))];
          }
        }
      };
    }

    // Spread the pigments before applying the vector mask. The glyph edges stay sharp.
    function makeWash(w,h) {
      const original=makeOriginal(w,h);
      const radius=Math.max(1,Math.round(.044*w));
      const a=new Float32Array(w*h*3),b=new Float32Array(a.length);
      function pass(src,dst,size,lines,step,stride){
        const inv=1/(radius*2+1),last=size-1;
        for(let line=0;line<lines;line++){
          const base=line*stride;
          let r=src[base]*(radius+1),g=src[base+1]*(radius+1),blue=src[base+2]*(radius+1);
          for(let i=1;i<=radius;i++){
            const at=base+Math.min(i,last)*step;
            r+=src[at];g+=src[at+1];blue+=src[at+2];
          }
          for(let i=0,p=base;i<size;i++,p+=step){
            dst[p]=r*inv;dst[p+1]=g*inv;dst[p+2]=blue*inv;
            const left=base+Math.max(0,i-radius)*step,right=base+Math.min(last,i+radius+1)*step;
            r+=src[right]-src[left];g+=src[right+1]-src[left+1];blue+=src[right+2]-src[left+2];
          }
        }
      }
      return (pixels,seconds)=>{
        original(pixels,seconds);
        for(let i=0,p=0;i<pixels.length;i+=4){
          a[p++]=pixels[i]*pixels[i];
          a[p++]=pixels[i+1]*pixels[i+1];
          a[p++]=pixels[i+2]*pixels[i+2];
        }
        // Three separable box filters approximate Gaussian diffusion in light intensity.
        for(let j=0;j<3;j++){
          pass(a,b,w,h,3,w*3);
          pass(b,a,h,w,w*3,3);
        }
        for(let i=0,p=0;i<pixels.length;i+=4){
          pixels[i]=Math.sqrt(a[p++]);
          pixels[i+1]=Math.sqrt(a[p++]);
          pixels[i+2]=Math.sqrt(a[p++]);
        }
      };
    }
    function titleWash(canvas,compare=false){
      const w=240,h=48;
      const ctx=canvas.getContext('2d');
      if(!ctx || !(CSS.supports('mask-image','linear-gradient(black,black)') || CSS.supports('-webkit-mask-image','linear-gradient(black,black)')))return;
      canvas.width=w;
      canvas.height=h;
      const picture=ctx.createImageData(w,h);
      const diffuse=makeWash(w,h),crisp=compare&&makeOriginal(w,h);
      const motion=matchMedia('(prefers-reduced-motion: reduce)');
      let soft=true,playing=!motion.matches,visible=true,seconds=0,frame=0,stamp=null;
      function render(){
        (soft?diffuse:crisp)(picture.data,seconds);
        ctx.putImageData(picture,0,0);
      }
      function tick(time){
        if(stamp===null)stamp=time;
        if(time-stamp>=15){
          seconds=(seconds+Math.min(time-stamp,100)/1000)%18;
          stamp=time;
          render();
        }
        frame=requestAnimationFrame(tick);
      }
      function update(){
        cancelAnimationFrame(frame);
        stamp=null;
        if(visible&&playing&&!document.hidden)frame=requestAnimationFrame(tick);
      }
      function setMotion(){playing=!motion.matches;update();}
      const io=new IntersectionObserver(entries=>{
        visible=entries[entries.length-1].isIntersecting;
        update();
      });
      io.observe(canvas);
      document.addEventListener("visibilitychange",update);
      if(!compare) motion.addEventListener("change",setMotion);
      render();
      canvas.parentElement.classList.add('painted');
      update();
      return {
        variant(next){soft=next;render();},
        play(next){playing=next;update();},
        reset(){seconds=0;render();update();},
        dispose(){
          io.disconnect();cancelAnimationFrame(frame);
          motion.removeEventListener("change",setMotion);
          document.removeEventListener("visibilitychange",update);
        }
      };
    }

    const get = (selector, scope=document) => scope.querySelector(selector);
    const all = (selector, scope=document) => Array.from(scope.querySelectorAll(selector));
    const main = get("main");
    const features = get("#features");
    // Identify each feature by its recording rather than by its position in the README.
    const sectionFor = name => get('video[data-src$="/'+name+'.mp4"],video[data-clip="'+name+'"]', features).closest(".feature");
    const [space, shelf, search, layout, notes, finish] =
      ["space","shelf","ask","layout","notes","finish"].map(sectionFor);
    const intro = get(".intro");
    const opening = get(".hero-shot");
    const prologue = get("video", opening);
    const lang = root.lang;
    // (The iPhone and iPad app comes before Android's; paperduet.com.cn does not have it.)
    const store = get(".js-dl-ios") ? 1 : 0;
    const platform = /Android/i.test(navigator.userAgent) ? 3+store : store && onApplePhone ? 3 : /Windows/i.test(navigator.userAgent) ? 1 :
      /Linux/i.test(navigator.userAgent) ? 2 : 0;
    // Short homepage copy. Retain the detailed model notes in the user guide.
    const edition = ({"en": ["Translate with a local model or your own API key.", "Coming soon", "Fast cloud AI translation", "AI topic clustering", "AI Search", "Cloud sync across devices"],
      "zh-CN": ["支持本地模型与API。", "即将推出", "高速云端 AI 翻译", "AI 聚类", "AI 检索", "多平台数据云同步"],
      "zh-TW": ["支援本機模型與 API。", "即將推出", "高速雲端 AI 翻譯", "AI 主題分群", "AI 檢索", "跨平台雲端同步"],
      "ja": ["ローカルモデルと API に対応しています。", "近日公開", "クラウドでの高速 AI 翻訳", "AI によるトピック別分類", "AI 検索", "デバイス間のクラウド同期"],
      "ko": ["로컬 모델과 API를 모두 지원합니다.", "출시 예정", "고속 클라우드 AI 번역", "AI 주제별 분류", "AI 검색", "기기 간 클라우드 동기화"],
      "de": ["Übersetze mit einem lokalen Modell oder deinem eigenen API-Schlüssel.", "Demnächst verfügbar", "Schnelle KI-Übersetzung in der Cloud", "Themengruppen per KI", "KI-Suche", "Cloud-Sync für alle Geräte"],
      "fr": ["Traduisez avec un modèle local ou votre propre clé API.", "Bientôt disponible", "Traduction rapide par IA dans le cloud", "Classement par thème avec l’IA", "Recherche par IA", "Synchro cloud entre appareils"],
      "es": ["Traduce con un modelo local o con tu propia clave de API.", "Próximamente", "Traducción rápida con IA en la nube", "Agrupación por temas con IA", "Búsqueda con IA", "Sincronización en la nube entre dispositivos"],
      "it": ["Traduci con un modello locale o con la tua chiave API.", "In arrivo", "Traduzione rapida con l’IA nel cloud", "Raggruppamento per tema con l’IA", "Ricerca con l’IA", "Sincronizzazione cloud tra dispositivi"],
      "pl": ["Tłumacz za pomocą lokalnego modelu lub własnego klucza API.", "Już wkrótce", "Szybkie tłumaczenie AI w chmurze", "Grupowanie według tematów z AI", "Wyszukiwanie AI", "Synchronizacja w chmurze między urządzeniami"],
      "ru": ["Для перевода можно использовать локальную модель или свой ключ API.", "Скоро", "Быстрый перевод с ИИ в облаке", "Группировка по темам с ИИ", "Поиск с ИИ", "Облачная синхронизация между устройствами"]})[lang];
    const annotationTitle = get("h2 .nw:last-child",notes);
    if (annotationTitle && lang==="zh-CN") annotationTitle.textContent="两处留痕。";
    if (annotationTitle && lang==="zh-TW") annotationTitle.textContent="兩處留痕。";
    get(".text > p:last-child",layout).append((lang.startsWith("zh")||lang==="ja"?"":" ")+edition[0]);
    get(".more .section-title").textContent="What's more";
    all("#models .note").forEach(n=>n.remove());
    const tours = [layout,space,shelf,search,notes,finish].map((section,index)=>{
      const film = get("video",section);
      film.pause();
      film.removeAttribute("autoplay");
      film.muted = true;
      return {
        section, film, shot: get(".shot",section),
        url: film.dataset.src || film.getAttribute("src"),
        heading:get("h2",section).textContent.trim(),
        detail:get(".text > p:last-child",section),
        index
      };
    });
    // The cover plays the two-column diagram from the original layout film.
    // Give the opening-paper recording its own section, with the reader copy.
    const coverFilm = tours[0].film;
    coverFilm.replaceWith(prologue);
    tours[0].film = prologue;
    tours[0].url = prologue.getAttribute("src");
    [coverFilm,prologue].forEach(v=>{
      v.autoplay=false;
      v.muted=true;
      v.playsInline=true;
      v.controls=false;
      v.loop=true;
      v.defaultPlaybackRate=v.playbackRate=1.5;
    });
    coverFilm.classList.add("poster");
    coverFilm.preload=reduce?"none":"auto";
    coverFilm.disablePictureInPicture=true;
    coverFilm.disableRemotePlayback=true;
    if (!reduce) coverFilm.src=coverFilm.dataset.src;
    const modal = el("dialog","viewer");
    const player = el("video","screen");
    player.muted = true;
    player.playsInline = true;
    const display = el("div","display");
    const playerTitle = el("h2","viewer-title");
    const readout = el("span","counting");
    const strip = el("div","controls");
    const previous = button("prev",prev,()=>load(current-1));
    const advance = button("next",next,()=>load(current+1));
    const exit = button("close",close,()=>modal.close());
    const hint = el("p","view-hint");
    let current = 0;
    const inside = new Set();
    const hold = new Set();
    let zoomedFrom = null; // the recording now enlarged, if any
    function run(v) {
      if (v.dataset.src && !v.hasAttribute("src")) v.src = v.dataset.src;
      if (v===coverFilm || v===prologue) v.defaultPlaybackRate = v.playbackRate = 1.5;
      const p = v.play();
      if (p) p.catch(()=>{}); // A blocked autoplay leaves the play button available.
    }
    function sync(v) {
      if (v===zoomedFrom) return; // enlarged: it keeps playing until it is put back
      if (inside.has(v) && !document.hidden && !modal.open && !hold.has(v)) run(v);
      else v.pause();
    }
    function load(i) {
      current = (i+tours.length)%tours.length;
      const clip = tours[current];
      playerTitle.textContent = clip.heading;
      readout.textContent = (current+1)+" / "+tours.length;
      hint.textContent = clip.detail.textContent;
      const source = clip.film;
      player.setAttribute("aria-label",source.getAttribute("aria-label"));
      player.poster = source.poster;
      player.src = clip.url;
      player.defaultPlaybackRate = player.playbackRate = current===0 ? 1.5 : 1;
      run(player);
    }
    function show(i) {
      modal.showModal();
      root.classList.add("lock-view");
      inside.forEach(sync);
      load(i);
    }
    function playback(v) {
      const control = button("play",play,()=>{
        if (v.paused) {hold.delete(v);run(v);}
        else {if (v !== player) hold.add(v);v.pause();}
      });
      function update() {
        control.setAttribute("aria-label",v.paused?play:pause);
        control.innerHTML = icon(v.paused?"play":"pause");
      }
      v.addEventListener("play",update);
      v.addEventListener("pause",update);
      return control;
    }
    const togglePlay = playback(player);
    playerTitle.id = "film-title";
    playerTitle.setAttribute("aria-live","polite");
    modal.setAttribute("aria-labelledby",playerTitle.id);
    display.append(player);
    strip.append(togglePlay,playerTitle,previous,readout,advance,exit);
    modal.append(display,strip,hint);
    main.after(modal);
    player.addEventListener("click",()=>togglePlay.click());
    modal.addEventListener("click",ev=>{if(ev.target===modal)modal.close();});
    modal.addEventListener("close",()=>{
      root.classList.remove("lock-view");
      player.pause();
      player.removeAttribute("src");
      player.load();
      inside.forEach(sync);
    });
    modal.addEventListener("keydown",e=>{
      if (e.key==="ArrowRight") advance.click();
      if (e.key==="ArrowLeft") previous.click();
    });
    document.addEventListener("visibilitychange",()=>inside.forEach(sync));

    // The cover movie is a quiet, non-interactive part of the opening composition.
    const copy = el("div","hero-copy");
    const art = el("div","preview");
    // Let a fan of independent pages resolve into the reading window.
    for(let i=0;i<5;i++) {
      const page=el("span","paper-layer");
      page.style.setProperty("--page",i);
      page.setAttribute("aria-hidden","true");
      art.append(page);
    }
    art.append(coverFilm);
    const head = el("h1","headline");
    const ink=el("span","ink","PaperDuet");
    const pigment=el("canvas","pigment");
    pigment.setAttribute("aria-hidden","true");
    ink.append(pigment);
    head.append(ink);
    const lettering=titleWash(pigment);
    const subtitle=el("p","signature",get(".slogan",hero).textContent.trim());
    const start=get(".cta",hero);
    const downloads=all(".btn.primary",start);
    const group=el("div","choose");
    const choices=el("div","alternates");
    const selector=button("arrow",other,()=>{});
    group.append(downloads[platform],selector,choices);
    downloads.forEach((a,i)=> { if (i!==platform) choices.append(a); });
    popup(group,selector,choices,"platforms");
    start.replaceChildren(group);
    const descend=get("a",navLinks).cloneNode(true);
    descend.className="descend";
    descend.append(get(".lang-btn .chev").cloneNode(true));
    copy.append(head,subtitle,start);
    hero.replaceChildren(get(".aurora",hero),copy,art,descend);
    hero.classList.add("cover");
    nav.classList.add("with-cover");
    // A direct anchor, a change of language or user input bypasses the introduction.
    const anchored=location.hash && !/^#(en|zh-CN)$/.test(location.hash);
    const entrance=!reduce && !root.hasAttribute("data-visited") && !anchored && window.scrollY<8;
    root.setAttribute("data-visited","");
    let introDeadline;
    const skipEvents=["pointerdown","keydown","wheel","touchstart"];
    function finishIntro() {
      clearTimeout(introDeadline);
      skipEvents.forEach(t=>window.removeEventListener(t,finishIntro));
      hero.classList.remove("first-light");
      nav.classList.remove("first-light");
      if (hold.delete(coverFilm)) sync(coverFilm);
    }
    if (entrance) {
      hero.classList.add("first-light");
      nav.classList.add("first-light");
      hold.add(coverFilm);
      coverFilm.addEventListener("animationstart",()=>{
        if(hold.delete(coverFilm))sync(coverFilm);
      },{once:true});
      skipEvents.forEach(t=>window.addEventListener(t,finishIntro,{passive:true}));
      introDeadline=setTimeout(finishIntro,5450);
    }
    function fitTitle() {
      head.style.removeProperty("--fit");
      const natural=parseFloat(getComputedStyle(head).fontSize);
      const factor=head.clientWidth/Math.max(1,head.scrollWidth);
      if (factor<1) head.style.setProperty("--fit",Math.floor(natural*factor*.985)+"px");
    }
    fitTitle();
    window.addEventListener("resize",fitTitle);
    document.fonts.ready.then(fitTitle);

    // Native scrolling drives the reader, the night sky and both stacks.
    const cap01 = x => Math.min(1,Math.max(0,x));
    function phase(x,a,b) {
      const p = cap01((x-a)/(b-a));
      return p*p*(3-2*p);
    }
    const unit = x => x.toFixed(4);
    const journey = el("div","passage");
    const stage = el("div","passage-pin");
    const sky = el("div","sky");
    sky.setAttribute("aria-hidden","true");
    layout.classList.add("reader");
    space.classList.add("night");
    space.id = "space";
    space.prepend(sky);
    layout.id = "reader";
    stage.append(layout,space);
    journey.append(stage);

    // Use real text nodes for selection, wrapping, and assistive technology.
    // Each word has a small offset along the same scroll-controlled fade.
    function staggerText(block) {
      const walker=document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const leaves=[];
      while (walker.nextNode()) leaves.push(walker.currentNode);
      const words=[];
      for (const leaf of leaves) {
        const fragment=document.createDocumentFragment();
        const parts=leaf.data.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[^\s\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+|\s+/gu)||[];
        parts.forEach(part=>{
          if (!part.trim()) {fragment.append(part);return;}
          const chunk=el("span","word-fade",part);
          words.push(chunk);
          fragment.append(chunk);
        });
        leaf.replaceWith(fragment);
      }
      words.forEach((word,i)=>word.style.setProperty("--at",unit(i/Math.max(1,words.length-1))));
    }
    if (!reduce) {
      [layout,space].forEach(section=>{
        staggerText(get("h2",section));
        staggerText(get(".text > p:last-child",section));
      });
    }
    const wallet = el("div","wallet");
    const cards = [shelf,search,notes,finish];
    cards.forEach((item,k)=>{
      item.classList.add("folio",["history","query","marking","exporting"][k]);
      item.id = ["history","search","notes","export"][k];
      item.style.setProperty("--order",k);
      const spread = el("div","spread");
      const cap = get(".eyebrow",item);
      const serial = el("span","leaf-index",String(k+4).padStart(2,"0"));
      serial.setAttribute("aria-hidden","true");
      cap.prepend(serial);
      const mark = el("span","folio-engraving");
      mark.setAttribute("aria-hidden","true");
      spread.append(mark,get(".text",item),get(".media",item));
      item.append(spread);
      wallet.append(item);
    });
    features.replaceChildren(journey,wallet);
    intro.remove();
    const historyFilm = get("video",shelf);
    historyFilm.addEventListener("timeupdate",()=>{
      const t = historyFilm.currentTime;
      shelf.classList.toggle("tagging",t>6.85 && t<12.35);
      shelf.classList.toggle("opened",t>=12.35);
    });

    // All recordings stop when obscured by another sheet, off screen, or in the viewer.
    const showing = new Map();
    function visibleClip(v,visible) {
      if (showing.get(v)===visible) return;
      showing.set(v,visible);
      if (visible) inside.add(v);
      else inside.delete(v);
      sync(v);
    }
    // A recording clicked grows out of its place: the very same video, moved out and enlarged while it
    // keeps playing, no copy and no reload. The page dims and goes a little out of focus behind it.
    // A click anywhere, or Esc, carries it back to its place.
    const zoom=el("div","zoom");
    zoom.setAttribute("role","dialog");
    zoom.setAttribute("aria-modal","true");
    zoom.tabIndex=-1;
    const zoomFrame=el("div","zoom-frame");
    zoom.append(zoomFrame);
    document.body.append(zoom);
    let zoomReturn=null, zoomHome=null, zoomBack=0;
    const zoomRadius=18, zoomTime=520;
    function zoomSize(film, r) {
      const ratio=(film.videoWidth && film.videoHeight) ? film.videoWidth/film.videoHeight : r.width/r.height;
      const w=Math.min(window.innerWidth*.9, window.innerHeight*.84*ratio), h=w/ratio;
      return {left:(window.innerWidth-w)/2, top:(window.innerHeight-h)/2, width:w, height:h};
    }
    // The frame sits where it ends up; a transform takes it from (or back to) the recording's place,
    // with the corners rounded so that, scaled down, they match the small frame's.
    function placeAt(to, r) {
      const s=r.width/to.width;
      zoomFrame.style.transform="translate("+(r.left-to.left)+"px,"+(r.top-to.top)+"px) scale("+s+","+(r.height/to.height)+")";
      zoomFrame.style.borderRadius=(zoomHome.radius/s)+"px";
    }
    function enlarge(film, opener) {
      if (zoomedFrom || zoomBack) return;
      const frame=film.parentElement, r=film.getBoundingClientRect();
      zoomedFrom=film;
      zoomReturn=opener;
      zoomHome={frame, next:film.nextSibling, height:frame.style.height, radius:parseFloat(getComputedStyle(frame).borderTopLeftRadius)||0};
      frame.style.height=frame.offsetHeight+"px"; // keeps its place while the recording is away
      const to=zoomSize(film, r);
      Object.assign(zoomFrame.style,{left:to.left+"px",top:to.top+"px",width:to.width+"px",height:to.height+"px",transition:"none"});
      placeAt(to, r);
      zoomFrame.append(film); // moved in the same task, so it never stops playing
      run(film);
      zoom.classList.add("open");
      root.classList.add("lock-view");
      zoomFrame.getBoundingClientRect();
      zoomFrame.style.transition="";
      zoomFrame.style.transform="none";
      zoomFrame.style.borderRadius=zoomRadius+"px";
      zoom.focus({preventScroll:true});
    }
    function shrink() {
      if (!zoomedFrom) return;
      const film=zoomedFrom, home=zoomHome;
      zoomedFrom=null;
      const to=zoomFrame.getBoundingClientRect(), r=home.frame.getBoundingClientRect();
      placeAt(to, r);
      zoom.classList.remove("open");
      root.classList.remove("lock-view");
      if (zoomReturn) zoomReturn.focus({preventScroll:true});
      const settle=()=>{
        zoomBack=0;
        home.frame.insertBefore(film, home.next && home.next.parentNode===home.frame ? home.next : null);
        home.frame.style.height=home.height;
        zoomFrame.style.transition="none";
        zoomFrame.style.transform="none";
        sync(film);
      };
      if (reduce) settle(); else zoomBack=setTimeout(settle, zoomTime+20);
    }
    zoom.addEventListener("click",shrink);
    zoom.addEventListener("keydown",e=>{ if (e.key==="Escape" || e.key==="Enter" || e.key===" ") { e.preventDefault(); shrink(); } });
    window.addEventListener("resize",()=>{
      if (!zoomedFrom) return;
      const to=zoomSize(zoomedFrom, zoomFrame.getBoundingClientRect());
      Object.assign(zoomFrame.style,{left:to.left+"px",top:to.top+"px",width:to.width+"px",height:to.height+"px"});
    });
    tours.forEach(({shot,film,heading})=>{
      const frame=get(".frame",shot);
      frame.tabIndex=0;
      frame.setAttribute("role","button");
      frame.setAttribute("aria-label",watch+" · "+heading);
      frame.addEventListener("click",()=>enlarge(film,frame));
      frame.addEventListener("keydown",e=>{ if (e.key==="Enter" || e.key===" ") { e.preventDefault(); enlarge(film,frame); } });
      if (reduce) hold.add(film);
    });

    // Three depth planes, a fine band of distant stars, and warmer foreground lights.
    // Paint once at the display size. Scrolling only moves the composited planes.
    const layers=Array.from({length:3},()=>{
      const plane=el("canvas");
      sky.append(plane);
      return plane;
    });
    let fieldSize="";
    function paintSky() {
      const w=sky.clientWidth, h=sky.clientHeight;
      if (!w || !h || fieldSize===w+"x"+h) return;
      fieldSize=w+"x"+h;
      let seed=509;
      const roll=()=> (seed=seed*16807%2147483647)/2147483647;
      const gaussian=()=>roll()+roll()+roll()+roll()-2;
      const dpr=Math.min(1.65,window.devicePixelRatio||1);
      layers.forEach((plane,n)=>{
        plane.width=Math.ceil(w*dpr);
        plane.height=Math.ceil(h*dpr);
        const pen=plane.getContext("2d");
        if (!pen) return;
        pen.scale(dpr,dpr);
        const palette=["#dceaff","#9ebaff","#fff0cf","#f5f4ff","#ffe1f5"];
        const count=Math.round(Math.max(280000,w*h)*[.0052,.00057,.000115][n]);
        for (let j=0;j<count;j++) {
          const x=roll()*w;
          const dust=n===0 && roll()<.79;
          const y=(dust ? .88-.75*x/w + Math.sin(x/w*7)*.066 + gaussian()*.145 : roll())*h;
          const r=(.18+Math.pow(roll(),3)*.66)*[.85,1.5,2.2][n];
          const tone=palette[Math.floor(roll()*palette.length)];
          pen.fillStyle=tone;
          pen.globalAlpha=(dust ? .08 : .24) + roll()*(dust ? .38 : .75);
          if (r>.91) {
            pen.shadowBlur=5+r*2;
            pen.shadowColor=tone;
          }
          pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.fill();
          if (n===2 && r>1.45) {
            const flare=pen.createRadialGradient(x,y,0,x,y,12*r);
            flare.addColorStop(0,tone+"95");
            flare.addColorStop(.18,tone+"4b");
            flare.addColorStop(1,tone+"00");
            pen.fillStyle=flare;
            pen.fillRect(x-12*r,y-12*r,24*r,24*r);
            pen.fillStyle=tone;
            pen.beginPath();
            [[0,-6],[.43,-.44],[4,0],[.43,.44],[0,6],[-.43,.44],[-4,0],[-.43,-.44]].forEach(([u,v])=>pen.lineTo(x+r*u,y+r*v));
            pen.closePath();pen.fill();
          }
          pen.shadowBlur=0;
        }
      });
    }

    const anchorRoom=.66;
    const readerFilm=tours[0].film;
    let still=reduce, epoch=-1, travel=0;
    function sizeTour() {
      stage.classList.remove("static");
      journey.classList.remove("linear");
      stage.classList.add("measuring");
      const room=stage.clientHeight;
      // Reserve space for real text after line wrapping at this size and language.
      const style=getComputedStyle(space);
      const remaining=room-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
        -parseFloat(style.rowGap)-get(".text",space).offsetHeight-4;
      const ratio=parseFloat(style.getPropertyValue("--window-ratio"));
      space.style.setProperty("--film-wide",Math.max(246,Math.floor(remaining*ratio))+"px");
      still=reduce || Math.max(layout.scrollHeight,space.scrollHeight)>room+5 ||
        room<515 || !CSS.supports("position","sticky");
      stage.classList.remove("measuring");
      if (still) space.style.removeProperty("--film-wide");
      stage.classList.toggle("static",still);
      journey.classList.toggle("linear",still);
      travel=Math.max(1,journey.offsetHeight-room+room*anchorRoom);
      // A direct click on Features lands on the fully composed reading example.
      features.style.scrollMarginTop=still?"0px":-(.27*travel-room*anchorRoom+82)+"px";
      wallet.classList.remove("linear");
      const fit=cards.every((f,k)=>f.offsetHeight+nav.offsetHeight+k*18+34<=window.innerHeight);
      wallet.classList.toggle("linear",reduce||!fit);
      epoch=-1;
    }
    function updateTour(vh) {
      const dims=journey.getBoundingClientRect();
      const p=cap01((stage.offsetHeight*anchorRoom-dims.top)/travel);
      const visible=dims.bottom>0 && dims.top<vh;
      const nightAt=still?space.getBoundingClientRect():null;
      const dark=still?nightAt.top<42&&nightAt.bottom>42:visible&&p>.394&&p<.933;
      nav.classList.toggle("midnight",dark);
      const ramp=(lo,hi)=>still?1:phase(p,lo,hi);
      const readIn=ramp(.018,.108),readOut=still?0:phase(p,.32,.402);
      const starIn=ramp(.44,.536),starOut=still?0:phase(p,.723,.829);
      const readerPart=readIn*(1-readOut);
      const starPart=starIn*(1-starOut);
      if (still ? nightAt.top<vh*1.5 && nightAt.bottom>-vh/2 : visible && p>.21) paintSky();
      if (epoch!==p) {
        epoch=p;
        layout.toggleAttribute("inert",readerPart<.44);
        space.toggleAttribute("inert",starPart<.44);
        const set=(name,value)=>stage.style.setProperty("--"+name,unit(value));
        set("read-in",readIn);
        set("read-title",ramp(.109,.172));
        set("read-copy",ramp(.173,.247));
        set("read-away",readOut);
        set("read-fade",1-readOut);
        const light=still?1:phase(p,.343,.438)*(1-phase(p,.844,.999));
        set("sky-on",light);
        set("twilight",Math.sin(Math.PI*light));
        stage.style.setProperty("--horizon",unit((p-.5)*18)+"%");
        set("stars-in",starIn);
        set("stars-out",starOut);
        set("night-fade",1-starOut);
        set("night-caption",ramp(.537,.609));
        layers.forEach((plane,i)=>{
          const shift=still?0:(p-.63)*1.64;
          plane.style.transform="translate3d(0,"+unit(-Math.max(-.5,Math.min(.5,shift))*[6,15,24][i])+"%,0) scale("+unit(1+cap01(shift+.5)*[.08,.2,.46][i])+")";
        });
      }
      const isHere=v=>{
        const r=v.getBoundingClientRect();
        return Math.min(r.bottom,vh)-Math.max(0,r.top)>Math.min(r.height*.24,120);
      };
      visibleClip(coverFilm,!reduce && isHere(coverFilm));
      visibleClip(readerFilm,visible && readerPart>.4 && isHere(tours[0].shot));
      visibleClip(tours[1].film,visible && starPart>.4 && isHere(tours[1].shot));
      const flat=wallet.classList.contains("linear");
      const sheetPos=cards.map(c=>c.getBoundingClientRect());
      cards.forEach((c,k)=>{
        const b=sheetPos[k], next=sheetPos[k+1];
        const pushed=next && !flat?phase(b.bottom-next.top,0,b.height*.96):0;
        const sheet=get(".spread",c);
        sheet.style.setProperty("--fold",unit(pushed));
        sheet.toggleAttribute("inert",pushed>.75);
        visibleClip(tours[2+k].film, pushed<.58 && b.top<vh && b.bottom>0 && isHere(tours[k+2].shot));
      });
    }

    // Each tool stays a real, keyboard-focusable button. Its size and its
    // position depend on the width of its label in this edition of the site.
    const utilities = get(".more");
    const bubbleCloud = get(".bento", utilities);
    utilities.classList.add("pearl-field");
    bubbleCloud.className = "pearl-cloud";
    const pearlHint = el("p", "pearl-hint", ({
      en:"Pop a bubble to explore.", "zh-CN":"戳破气泡，看看里面的功能。", "zh-TW":"輕點氣泡，探索各項功能。",
      ja:"気泡をタップして、機能を見てみましょう。", ko:"거품을 터뜨려 기능을 살펴보세요.",
      de:"Tippe auf eine Blase, um mehr zu erfahren.", es:"Toca una burbuja para saber más.",
      fr:"Faites éclater une bulle pour en savoir plus.", it:"Fai scoppiare una bolla per saperne di più.",
      pl:"Dotknij bańki, by poznać funkcję.", ru:"Лопните пузырёк, чтобы узнать больше."
    })[lang]);
    bubbleCloud.before(pearlHint);

    const pearlAir = el("div", "pearl-air");
    pearlAir.setAttribute("aria-hidden", "true");
    // Small distant bubbles move at a different depth from the buttons.
    [[4,24,2.5],[7,19,1],[16,11,4.6],[23,23,1.6],[75,14,1.9],[81,8,.75],
     [91,18,5.4],[95,27,1.4],[3,80,3.3],[17,87,1.6],[37,93,2.6],[67,91,1.2],[82,86,3.8],[97,64,2.2]]
      .forEach(([x,y,d],i)=>{
        const bead = el("i", "pearl-bead");
        bead.style.cssText = "left:"+x+"%;top:"+y+"%;width:"+d+"%;--t:"+(7+i%4)+"s;--offset:-"+i*1.4+"s";
        pearlAir.append(bead);
      });
    utilities.prepend(pearlAir);

    // Opening a tool is one-way. The tab remembers revealed tools, including
    // when the offline viewer remounts this page in a different language.
    const pearlKey = "paperduet:revealed-tools:v1";
    let openedTools = 0;
    try { openedTools = Number(sessionStorage.getItem(pearlKey)) || 0; } catch (_) {}
    function popPearl(bubble,restore=false) {
      const {item,trigger,info,index} = bubble;
      if (item.classList.contains("revealed")) return;
      const focus=!restore && document.activeElement===trigger;
      const animate=!restore && !reduce;
      if (animate) {
        const rect=trigger.getBoundingClientRect(), region=item.getBoundingClientRect();
        const pearlSpray=el("div","pearl-spray");
        pearlSpray.setAttribute("aria-hidden","true");
        pearlSpray.style.left=rect.left-region.left+"px";
        pearlSpray.style.top=rect.top-region.top+"px";
        const particles = document.createDocumentFragment();
        for (let n=0;n<26;n++) {
          const piece = el("i",n%4===0?"pearl-star":"pearl-bead");
          const a = n*2.39996;
          const reach = rect.width*(.60+.48*(.5+.5*Math.sin(n*4.51)));
          const dx = Math.cos(a)*reach, dy = Math.sin(a)*reach;
          const size = Math.max(6,rect.width*.115)*(.36+.78*(.5+.5*Math.cos(n*1.7)));
          piece.style.cssText = "--dx:"+dx.toFixed(1)+"px;--dy:"+dy.toFixed(1)+"px;width:"+size.toFixed(1)+
            "px;--lag:"+(76+13*(n%6))+"ms;--life:"+(465+38*(n%8))+"ms";
          particles.append(piece);
        }
        pearlSpray.append(particles);
        item.append(pearlSpray);
        item.classList.add("bursting");
        setTimeout(()=>{
          pearlSpray.remove();
          item.classList.remove("bursting");
        },920);
      }
      item.classList.add("revealed");
      info.removeAttribute("inert");
      info.removeAttribute("aria-hidden");
      if (focus) info.focus({preventScroll:true});
      trigger.setAttribute("inert","");
      trigger.setAttribute("aria-hidden","true");
      if (restore) return;
      openedTools |= 1 << index;
      try { sessionStorage.setItem(pearlKey,String(openedTools)); } catch (_) {}
      if (openedTools===(1<<pearls.length)-1) pearlHint.style.visibility="hidden";
    }

    const pearlColors = ["blue","pink","lilac","blue","rose","pink","blue","rose","lilac","blue"];
    const pearls = all(".card",bubbleCloud).map((item,i)=>{
      const name = get("h3",item).textContent;
      const trigger = el("button","pearl-button");
      trigger.type = "button";
      item.dataset.hue = pearlColors[i%pearlColors.length];
      const orb = el("span","pearl-orb");
      const label = el("span","pearl-label",name);
      const badge = get(".badge-ic",item);
      const glint = el("span","pearl-glint");
      glint.setAttribute("aria-hidden","true");
      glint.innerHTML = '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-linecap="round">'+
        '<path d="M12.5 30Q21 14 40 9" opacity=".42" stroke-width="7"/>'+
        '<path d="M16 24Q23 14 35 11" opacity=".97" stroke-width="3.6"/>'+
        '<path d="M12 30l-.6 1" opacity=".95" stroke-width="2.8"/>'+
        '<path d="M71 89Q85 81 90 70" opacity=".68" stroke-width="2"/>'+
        '<path d="M46 5Q73 2 88 26" opacity=".6" stroke-width=".8"/></svg>';
      // Both sides share one grid cell. The invisible text reserves precisely
      // the space needed by this translation, even before a bubble is popped.
      const info=el("div","pearl-info");
      info.id="tool-info-"+i;
      info.tabIndex=-1;
      info.setAttribute("role","group");
      info.setAttribute("aria-hidden","true");
      info.setAttribute("inert","");
      const title=get("h3",item), description=get("p",item), shot=get(".shot",item);
      title.id="tool-name-"+i;
      description.id="tool-copy-"+i;
      title.prepend(badge.cloneNode(true));
      info.setAttribute("aria-labelledby",title.id);
      info.setAttribute("aria-describedby",description.id);
      trigger.setAttribute("aria-controls",info.id);
      info.append(title,description);
      if (shot) info.append(shot);
      const data={item,index:i,name,trigger,label,info};
      orb.append(glint,badge,label);
      trigger.append(orb);
      trigger.addEventListener("click",()=>popPearl(data));
      item.className = "pearl";
      item.style.cssText = "--offset:-"+(i*1.73).toFixed(2)+"s;--t:"+(5.4+i%4*.84)+"s;--glint:"+(i*19%39-19)+"deg";
      item.replaceChildren(trigger,info);
      if (openedTools & (1<<i)) popPearl(data,true);
      return data;
    });
    if (openedTools===(1<<pearls.length)-1) pearlHint.style.visibility="hidden";

    // Stagger the centres and let the tallest item set each row's height.
    // No relayout is necessary on click, even when all ten tools are open.
    let pearlWidth=0;
    function packPearls(w) {
      if (w<1) return;
      pearlWidth=w;
      const cols=w>=1010 ? 5 : w>=780 ? 4 : w>=556 ? 3 : w>=263 ? 2 : 1;
      const pattern=cols===5 ? [5,5] : cols===4 ? [3,4,3] : cols===3 ? [2,3,3,2] :
          cols===2 ? [2,2,2,2,2] : Array(pearls.length).fill(1);
      const gap=cols>2 ? Math.max(20,Math.floor(w*.023)) : 16;
      const cap=Math.min(220,Math.floor((w-gap*(cols-1))/cols));
      const swing=cap*(cols>=4 ? .135 : .076);
      const ctx=document.createElement("canvas").getContext("2d");
      if (ctx) ctx.font="600 16px "+getComputedStyle(pearls[0].label).fontFamily;
      const lengths=pearls.map(b=>ctx?ctx.measureText(b.name).width:b.name.length*10);
      const shortest=Math.min(...lengths);
      const delta=Math.max(1,Math.max(...lengths)-shortest);
      const variation=[.87,-.83,.55,-.93,.87,-.32,.72,-.38,.67,-.81];
      bubbleCloud.style.gridTemplateColumns="repeat("+(cols*2)+",minmax(0,1fr))";
      bubbleCloud.style.gap=Math.ceil(2*swing+20)+"px "+gap+"px";
      bubbleCloud.style.paddingBlock=Math.ceil(swing)+"px";
      let index=0;
      pattern.forEach((count,row)=>{
        for (let j=0;j<count;j++,index++) {
          const b=pearls[index];
          const weight=(lengths[index]-shortest)/delta;
          const min=cols>=4 ? .67 : .79;
          const d=Math.round(cap*(min+(1-min)*(.84*weight+.16*(index*13%9)/8)));
          const style=b.item.style;
          style.gridColumn=(1+cols-count+j*2)+" / span 2";
          style.gridRow=String(row+1);
          style.top=Math.round(variation[index]*swing)+"px";
          style.setProperty("--size",d+"px");
        }
      });
      pearls.forEach(b=>{ b.y=b.item.offsetTop+b.item.offsetHeight/2; });
    }
    let pearlsVisible=false;
    function updateBubbles(vh) {
      const field = bubbleCloud.getBoundingClientRect();
      if (field.width!==pearlWidth) packPearls(field.width);
      const visible = field.bottom > -vh*.48 && field.top < vh*1.5;
      if (visible!==pearlsVisible) {
        pearlsVisible=visible;
        utilities.classList.toggle("pearl-awake",visible);
      }
      if (!visible || reduce || !vh) return;
      const progress=(field.top+field.height/2)/vh-.5;
      pearlAir.style.transform="translate3d(0,"+(-73*progress).toFixed(1)+"px,0)";
      pearls.forEach(b=>{
        const depth=(field.top+b.y)/vh-.5;
        const lift=Math.sign(depth)*Math.min(1,Math.max(0,(Math.abs(depth)-.19)*2.9));
        const parallax=lift*47;
        b.item.style.transform="translate3d(0,"+parallax.toFixed(1)+"px,0)";
      });
    }
    packPearls(bubbleCloud.getBoundingClientRect().width);
    updateBubbles(window.innerHeight);

    // Start with one stack, then deal the same seven links into a comparison grid.
    const models = get("#models");
    const rack = el("div","model-journey");
    const pin = el("div","model-pin");
    const dealFrame = el("div","deal-frame");
    const modelInfo = el("div","model-info");
    const modelTitle = get(".section-title",models);
    const modelLead = get(".lead",models);
    const stack = get(".model-grid",models);
    const collection = all(".model",stack);
    modelInfo.append(modelTitle,modelLead);
    dealFrame.append(modelInfo,stack);
    pin.append(dealFrame);
    rack.append(pin);
    models.prepend(rack);
    models.classList.add("with-deck");

    collection.forEach((card,i)=>{
      const label = el("div","deck-caption");
      const id = el("span","deck-id",String(i+1).padStart(2,"0"));
      id.setAttribute("aria-hidden","true");
      const badge = get(".pill",card);
      if (badge) label.append(badge);
      label.append(id);
      const ornament = el("div","ripple");
      ornament.setAttribute("aria-hidden","true");
      let wave="";
      for (let j=0;j<26;j++) {
        const h = 88-j*2, arc = Math.sin(i*1.2)*24;
        wave+='<path d="M-3 '+(h+4)+' C115 '+(-38+j*3+arc)+' 185 '+(185-4*j)+' 333 '+(68-j*1.2)+' S518 '+(42+j*4+arc)+' 610 '+(15+j*4)+'"/>';
      }
      ornament.innerHTML='<svg viewBox="0 0 600 124" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".95">'+wave+'</svg>';
      card.prepend(label,ornament);
      card.style.setProperty("--hue", [222,340,30,194,258,357,213][i%7]);
      card.style.zIndex=collection.length-i;
    });

    // Only resize reads individual card positions. Normal scrolling composites transforms.
    let deal=null, previousDeal=-1;
    function endTurn() { deal=null; previousDeal=-1; }
    function sizeModels() {
      endTurn();
      rack.classList.remove("dealing","compact-deal","dealt");
      [modelTitle,modelLead,...collection].forEach(node=>{
        node.style.removeProperty("opacity");
        node.style.removeProperty("transform");
        node.removeAttribute("inert");
      });
      if (reduce || !CSS.supports("position","sticky")) return;
      rack.classList.add("dealing");
      const small=window.matchMedia("(max-width:819px)").matches;
      if (!small && pin.offsetHeight>window.innerHeight+1) rack.classList.add("compact-deal");
      const frame=dealFrame.getBoundingClientRect();
      const bounds=pin.getBoundingClientRect();
      const title=modelTitle.getBoundingClientRect();
      const lead=modelLead.getBoundingClientRect();
      const slots=collection.map(card=>{
        const box=card.getBoundingClientRect();
        return {x:box.left+box.width/2-frame.left,y:box.top+box.height/2-frame.top,
          width:box.width,height:box.height};
      });
      if (!slots.length || !slots[0].width || !frame.width) return;
      const w=frame.width, h=frame.height;
      const room=window.innerHeight-(frame.top-bounds.top);
      const titleScale=small?1:1.19, leadScale=small?1:1.065;
      const titleTop=small?0:(Math.min(h,room)-title.height*titleScale-22-lead.height*leadScale)*.5;
      const leadTop=small?lead.top-frame.top:titleTop+title.height*titleScale+22;
      const cap=small?leadTop+lead.height+57:0;
      const available=room-cap-36;
      const scale=Math.min((small?.895:.469)*w/slots[0].width,available/slots[0].height,2.06);
      // If the introductory stack cannot fit, leave a fully readable native grid.
      if (scale<1.025 || titleTop<0) {
        rack.classList.remove("dealing");
        return;
      }
      const height=slots[0].height*scale;
      const x=w*(small?.5:.763);
      const y=small?cap+available*.5:Math.min(h/2+14,room-height/2-25);
      const anchor=slots[slots.length-1];
      const range=Math.round(Math.min(2100,Math.max(1080,window.innerHeight*(small?1.35:1.84))));
      deal={small,slots,x,y,scale,titleScale,leadScale,titleTop:titleTop-(title.top-frame.top),
        leadTop:leadTop-(lead.top-frame.top),leadLeft:frame.left-lead.left,range,
        destX:small?w/2:Math.min(anchor.x+w*.102,w-slots[0].width*.505),
        destY:small?Math.min(y,room-slots[0].height*.52):anchor.y-slots[0].height*.085};
      rack.style.setProperty("--deal-height",Math.ceil(bounds.height)+range+"px");
    }
    function updateModels(vh) {
      if (!deal) return;
      const p=cap01(-rack.getBoundingClientRect().top/deal.range);
      if (previousDeal===p) return;
      previousDeal=p;
      const d=deal;
      const transform=(x,y,s,angle=0)=>'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+angle.toFixed(2)+'deg) scale('+unit(s)+')';
      const ready=p>=.905;
      rack.classList.toggle("dealt",ready);
      if (!d.small) {
        const rise=1-phase(p,.023,.251);
        modelTitle.style.transform=rise?transform(0,d.titleTop*rise,1+(d.titleScale-1)*rise):"none";
        // Pass the description above the cards without sliding it through the stack.
        const lift=phase(p,.026,.148), arrive=phase(p,.218,.343);
        modelLead.style.opacity=unit(1-lift+arrive);
        modelLead.style.transform=lift<1?transform(d.leadLeft,d.leadTop-32*lift,d.leadScale):
          arrive<1?transform(0,16*(1-arrive),1):"none";
      }
      const compress=phase(p,.036,.305);
      const shift=phase(p,.096,.6);
      const baseX=d.x+(d.destX-d.x)*shift;
      const baseY=d.y+(d.destY-d.y)*shift;
      const size=d.scale+(.955-d.scale)*compress;
      let depth=0;
      collection.forEach((card,i)=>{
        const slot=d.slots[i];
        const start=.132+.086*i;
        const turn=phase(p,start,start+.255);
        const left=1-turn;
        const lift=Math.sin(Math.PI*turn);
        const angle=(i%2?1:-1)*lift*(d.small?5:7);
        const arc=slot.height*lift*(d.small?.12:.245);
        const offset=(d.small?10:17)*depth*(1-.34*compress);
        const scale=turn+left*size*(1-.052*Math.min(4,depth));
        const dx=(baseX-slot.x)*left;
        const dy=(baseY-slot.y-offset)*left-arc;
        card.style.transform=left?transform(dx,dy,scale,angle):"none";
        card.style.opacity=unit(1-phase(depth,2,3));
        const blocked=i!==0 && turn<.98;
        if (card.hasAttribute("inert")!==blocked) card.toggleAttribute("inert",blocked);
        depth+=1-phase(p,start+.015,start+.17);
      });
    }
    // Keyboard users can tab through the complete set without having to scroll first.
    stack.addEventListener("focusin",event=>{
      if (!deal || previousDeal>=.905 || !event.target.matches(":focus-visible")) return;
      window.scrollTo({top:window.scrollY+rack.getBoundingClientRect().top+deal.range*.95,behavior:"instant"});
      updateModels(window.innerHeight);
    });

    // An announcement only. There are no offers or purchase controls in this scene.
    const announcement=el("section","sunrise");
    announcement.id="pro";
    announcement.setAttribute("aria-labelledby","pro-title");
    const vista=el("div","sunrise-pin");
    const sun=el("div","sunlight");
    sun.setAttribute("aria-hidden","true");
    const air=el("div","rays");
    air.setAttribute("aria-hidden","true");
    const proStage=el("div","pro-stage");
    const gold=el("div","pro-mark");
    gold.setAttribute("aria-hidden","true");
    const brandmark=el("div","pro-glyph");
    gold.append(brandmark);
    const proTitle=el("h2","pro-title");
    proTitle.id="pro-title";
    const product=el("span","pro-product","PaperDuet ");
    product.append(el("span","gilded","Pro"));
    const release=el("span","pro-soon",edition[1]);
    proTitle.append(product,release);
    const promises=el("ul","pro-abilities");

    // Individual translation, topic, search and sync glyphs share a two-tone pen.
    const figures=[
      '<path d="M4 10h20M14 5v5M7 16c2 7 6 11 12 14M21 11C20 19 14 27 5 31"/><path class="glint" d="m21 42 9-23 9 23m-14.5-8h11"/><path class="spark" d="M37 3c.9 5.9 1.7 6.7 7.5 7.6-5.8.8-6.6 1.6-7.5 7.5-.9-5.9-1.7-6.7-7.5-7.5C35.3 9.7 36.1 8.9 37 3Z"/>',
      '<path class="glint" d="M14.5 15.5 21 22m5 1 9-7m-11 12v7m-12-1 8-7m8 0 8 7M11 16l-3 4m25-9-4-2"/><circle cx="24" cy="25" r="5"/><circle cx="12" cy="12" r="4.8"/><circle cx="10" cy="36" r="3.6"/><circle cx="37" cy="14" r="4.5"/><circle cx="38" cy="36" r="4"/><g class="spark"><circle cx="24" cy="39" r="3.4"/><circle cx="6" cy="23" r="2.7"/><circle cx="25" cy="8" r="3"/></g>',
      '<path d="M36 19a15.6 15.6 0 1 1-13-13M32 32l10 10"/><path class="glint" d="M13 25a9 9 0 0 0 7 5"/><path class="spark" d="M31 2c1.1 8.7 2.8 10.4 11.5 11.5C33.8 14.6 32.1 16.3 31 25c-1.1-8.7-2.8-10.4-11.5-11.5C28.2 12.4 29.9 10.7 31 2Z"/>',
      '<path d="M9 32a8.5 8.5 0 0 1 3-16.4A13 13 0 0 1 37.5 18a8 8 0 0 1 2 15"/><path class="glint" d="M14 30a10.5 10.5 0 0 1 18.8-5l.3-5.6m-.3 5.6-5.5.1M34 33a10.5 10.5 0 0 1-18.8 5l-.3 5.6m.3-5.6h5.5"/>'
    ];
    figures.forEach((drawing,i)=>{
      const part=el("li","ability");
      const illustration=el("span","ability-art");
      illustration.setAttribute("aria-hidden","true");
      illustration.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</svg>';
      part.append(illustration,el("span","ability-label",edition[i+2]));
      promises.append(part);
    });

    // The embroidery behind the icon is vector artwork, with a separate layer for light.
    function silk() {
      // Each strand is tangent to the curve at its centre.
      let strands="", shine="";
      for(let i=0;i<=48;i++) {
        const t=i/48, y=86+301*t, r=140+215*t;
        strands+='<path d="M-20 '+y+' C313 '+(84+440*t)+' 430 '+(608-339*t)+' 800 '+(428-129*t)+' S1310 '+(46+456*t)+' 1620 '+r+'"/>';
      }
      for(let i=0;i<15;i++) {
        shine+='<path d="M-30 '+(409+i*9)+' C420 '+(177+i*6)+' 438 '+(380+i*6)+' 900 '+(386+i*2)+' S1359 '+(167+i*7)+' 1638 '+(54+i*14)+'"/>';
      }
      return '<svg viewBox="0 0 1600 700" preserveAspectRatio="none" fill="none" aria-hidden="true">'+
        '<defs><linearGradient id="silk-gilt" x2="1" y2="0">'+
        '<stop stop-color="#f89514" stop-opacity=".36"/><stop offset=".12" stop-color="#fffbeb" stop-opacity=".93"/><stop offset=".31" stop-color="#f9c372" stop-opacity=".4"/><stop offset=".46" stop-color="#fff9c8" stop-opacity=".06"/><stop offset=".55" stop-color="#ffde79" stop-opacity=".02"/><stop offset=".73" stop-color="#ffe6a3"/><stop offset=".88" stop-color="#fffbed"/><stop offset="1" stop-color="#f7980a" stop-opacity=".57"/></linearGradient>'+
        '<linearGradient id="silk-flare" x2=".2" y2="1"><stop stop-color="#ffae2b" stop-opacity=".16"/><stop offset=".52" stop-color="#ffd777" stop-opacity=".48"/><stop offset="1" stop-color="#fff9e5" stop-opacity=".74"/></linearGradient></defs>'+
        '<path fill="url(#silk-flare)" d="M-30 74 C314 92 441 581 800 423 S1380 116 1630 132 L1630 355 C1350 486 1170 323 800 301 S302 539 -30 387Z"/>'+
        '<g stroke="url(#silk-gilt)" stroke-width="1">'+strands+'</g><g stroke="white" opacity=".46" stroke-width=".85">'+shine+'</g></svg>';
    }
    air.innerHTML=silk();
    const flecks=el("div","motes");
    flecks.setAttribute("aria-hidden","true");
    for(let i=0;i<54;i++) {
      const point=el("i",i%8 ? "dust" : "twinkle");
      const x=2+((i*91+29)%98),y=8+((i*43+5)%70);
      if ((x>35 && x<65) || (x>25 && x<75 && y>46)) continue;
      point.style.cssText="left:"+x+"%;top:"+y+"%;--delay:-"+(i*.83%7).toFixed(2)+"s;--glow-size:"+(i%8?2+i%3:12+(i%5)*2)+"px";
      flecks.append(point);
    }
    proStage.append(gold,proTitle,promises);
    vista.append(sun,air,flecks,proStage);
    announcement.append(vista);
    models.after(announcement);
    const benefits=Array.from(promises.children);
    let lastProgress=-1,lastExit=-1;
    function updateSunlight(vh) {
      const rect=announcement.getBoundingClientRect();
      const active=rect.top<vh && rect.bottom>0;
      announcement.classList.toggle("in-sight",active);
      nav.classList.toggle("champagne",rect.top<48 && rect.bottom>48);
      if (reduce || !active) return;
      const compact=vh<=560 || (window.innerWidth<=820 && vh<=670);
      const t=compact ? 1 : cap01((vh-rect.top)/vh/1.42);
      const exit=compact ? 0 : phase((vh-rect.bottom)/vh,0,.17);
      if (exit!==lastExit) {
        vista.style.setProperty("--dusk",unit(exit));
        lastExit=exit;
      }
      if (t===lastProgress) return;
      vista.style.setProperty("--dawn",unit(1-phase(t,.56,.705)));
      lastProgress=t;
      const show=(part,a,b)=>part.style.setProperty("--rise",unit(phase(t,a,b)));
      show(sun,.02,.61);
      show(air,.18,.75);
      show(flecks,.37,.8);
      show(gold,.22,.56);
      show(product,.38,.64);
      show(release,.46,.70);
      benefits.forEach((item,i)=>show(item,.51+i*.043,.72+i*.043));
    }

    // One shared lens, with each platform's guide and download travelling together.
    const install = get("#start");
    {
      const heading = get(".section-title",install);
      const [requirements, androidUpdates] = all(".lead",install);
      const osLabels = all(".steps-for",install);
      const directions = all(".steps",install);
      const installers = all(".final .btn.primary");
      const introBlock = el("div","guide-intro");
      const content = el("div","guide-content");
      const switcher = el("div","platform-switch");
      const lens = el("span","platform-lens");
      const viewport = el("div","guide-viewport");
      const tabs = [], panels = [];
      let currentOS = -1, heightChange;

      heading.id = "install-title";
      introBlock.append(heading,requirements);
      switcher.setAttribute("role","tablist");
      switcher.setAttribute("aria-labelledby",heading.id);
      lens.setAttribute("aria-hidden","true");
      switcher.append(lens);
      switcher.style.setProperty("--tabs",osLabels.length);
      content.append(switcher,viewport);

      function chooseOS(i) {
        if (i===currentOS) return;
        const animate = !reduce && currentOS!==-1 && viewport.animate;
        // Capture the on-screen height, even if an earlier slide is still settling.
        const from = animate ? viewport.getBoundingClientRect().height : 0;
        if (heightChange) heightChange.cancel();
        currentOS=i;
        lens.style.transform="translate3d("+(100*i)+"%,0,0)";
        tabs.forEach((tab,k)=>{
          const selected=k===i;
          tab.tabIndex=selected ? 0 : -1;
          tab.setAttribute("aria-selected",String(selected));
          const sheet=panels[k];
          sheet.toggleAttribute("inert",!selected);
          sheet.setAttribute("aria-hidden",String(!selected));
          sheet.classList.toggle("before",k<i);
        });
        if (animate) {
          const to = panels[i].offsetHeight;
          if (Math.abs(to-from)>1) {
            heightChange=viewport.animate([{height:from+"px"},{height:to+"px"}],
              {duration:540,easing:"cubic-bezier(.18,.84,.23,1)"});
          }
        }
      }

      osLabels.forEach((label,i)=>{
        const tab=el("button");
        tab.type="button";
        tab.id="platform-"+i;
        tab.setAttribute("role","tab");
        tab.setAttribute("aria-controls","os-"+i);
        tab.append(...label.childNodes);
        tab.addEventListener("click",()=>chooseOS(i));
        tab.addEventListener("keydown",event=>{
          const n=osLabels.length;
          const target={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[event.key];
          if (!Number.isInteger(target)) return;
          event.preventDefault();
          chooseOS(target);
          tabs[target].focus({preventScroll:true});
        });
        tabs.push(tab);
        switcher.append(tab);

        const sheet=el("div","guide-sheet");
        sheet.id="os-"+i;
        sheet.setAttribute("role","tabpanel");
        sheet.setAttribute("aria-labelledby",tab.id);
        sheet.append(directions[i]);
        if (i===osLabels.length-1) sheet.append(androidUpdates);
        const action=el("div","install-button");
        action.append(installers[i].cloneNode(true));
        sheet.append(action);
        panels.push(sheet);
        viewport.append(sheet);
      });
      chooseOS(platform);
      install.classList.add("guide-glass");
      install.replaceChildren(introBlock,content);

      // A deliberate horizontal swipe should not interfere with vertical page scrolling.
      let touch;
      content.addEventListener("touchstart",event=>{
        touch=event.touches.length===1 ? event.touches[0] : null;
      },{passive:true});
      content.addEventListener("touchcancel",()=>{touch=null;},{passive:true});
      content.addEventListener("touchend",event=>{
        if (!touch) return;
        const dx=event.changedTouches[0].clientX-touch.clientX;
        const dy=event.changedTouches[0].clientY-touch.clientY;
        touch=null;
        if (Math.abs(dx)<48 || Math.abs(dx)<Math.abs(dy)*1.65) return;
        const target=currentOS-Math.sign(dx);
        if (tabs[target]) chooseOS(target);
      },{passive:true});
    }

    const privacy=get(".privacy");
    const lock=el("span","lock");
    lock.innerHTML=icon("lock");
    get("h2",privacy).prepend(lock);
    main.append(privacy);
    [install,get(".faq"),get(".final"),privacy].forEach(reveal);
    let frameTick=0, needsSize=true, unloaded=false;
    function renderMotion() {
      frameTick=0;
      if (unloaded) return;
      if (window.scrollY>8 && hero.classList.contains("first-light")) finishIntro();
      if (needsSize) {
        sizeTour();
        sizeModels();
        needsSize=false;
      }
      const vh=window.innerHeight;
      updateTour(vh);
      updateModels(vh);
      updateBubbles(vh);
      updateSunlight(vh);
    }
    function queueMotion() {
      if (!frameTick && !unloaded) frameTick=requestAnimationFrame(renderMotion);
    }
    function resizeMotion() { needsSize=true; queueMotion(); }
    window.addEventListener("scroll",queueMotion,{passive:true});
    window.addEventListener("resize",resizeMotion);
    window.addEventListener("pageshow",resizeMotion);
    document.fonts.ready.then(resizeMotion);
    renderMotion();
    cleanupMotion=()=>{
      unloaded=true;
      if(lettering)lettering.dispose();
      finishIntro();
      endTurn();
      if (frameTick) cancelAnimationFrame(frameTick);

    };
  }

  // Language menu: opens with the button, closes outside or with Esc; arrows move through it.
  var langs = document.querySelector(".langs");
  if (langs) {
    var btn = langs.querySelector(".lang-btn");
    var menu = langs.querySelector(".lang-menu");
    var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
    var setOpen = function (open) {
      langs.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) {
        var cur = menu.querySelector('[aria-checked="true"]') || links[0];
        setTimeout(function () { cur.focus({ preventScroll: true }); }, 80);
      }
    };
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!langs.classList.contains("open"));
    });
    document.addEventListener("click", function (e) {
      if (!langs.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (!langs.classList.contains("open")) return;
      if (e.key === "Escape") {
        setOpen(false);
        btn.focus();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var i = links.indexOf(document.activeElement);
        i = (i + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links[i].focus();
      }
    });
    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        try { localStorage.setItem("pd-lang", a.getAttribute("data-lang")); } catch (_) {}
        if (a.getAttribute("aria-checked") === "true") return setOpen(false);
        var href = a.getAttribute("href") + location.hash;
        setOpen(false);
        document.body.classList.add("leaving");
        setTimeout(function () { location.href = href; }, reduce ? 0 : 200);
      });
    });
    // Back from another language (page cache): show the page again.
    window.addEventListener("pageshow", function () { document.body.classList.remove("leaving"); });
  }

  // Download buttons go straight to the newest installer (.dmg for Mac, .exe for Windows, .deb for Linux,
  // .apk for Android;
  // the one in the top bar follows the visitor's system), and show its version.
  var onWindows = /Windows/i.test(navigator.userAgent);
  var onAndroid = /Android/i.test(navigator.userAgent);
  var store = onApplePhone && document.querySelector(".js-dl-ios");
  if (store) document.querySelectorAll(".js-dl-auto").forEach(function (a) { a.href = store.href; });
  var onLinux = /Linux/i.test(navigator.userAgent) && !onAndroid;
  var point = function (sel, href) {
    if (href) document.querySelectorAll(sel).forEach(function (a) { a.href = href; });
  };
  var show = function (dmg, exe, deb, version, apk) {
    point(".js-dl", dmg);
    point(".js-dl-win", exe);
    point(".js-dl-linux", deb);
    point(".js-dl-android", apk);
    if (!store) point(".js-dl-auto", onAndroid && apk ? apk : onWindows ? exe : onLinux ? deb : dmg);
    if (version) document.querySelectorAll(".js-ver").forEach(function (s) { s.textContent = " \u00b7 v" + version; });
  };
  // The copy in mainland China (paperduet.com.cn) reads its own list, written when a version is uploaded
  // (scripts/publish/cn/release.sh): { version, dmg, exe, deb, apk } with addresses on dl.paperduet.com.cn.
  var own = document.body.getAttribute("data-downloads");
  if (own) {
    fetch(own, { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) show(d.dmg, d.exe, d.deb, d.version, d.apk); })
      .catch(function () {});
    return;
  }
  fetch("https://api.github.com/repos/KalenHwei/PaperDuet/releases/latest")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel) return;
      var find = function (re) {
        var a = (rel.assets || []).filter(function (a) { return re.test(a.name); })[0];
        return a && a.browser_download_url;
      };
      show(find(/\.dmg$/), find(/_x64-setup\.exe$/), find(/_amd64\.deb$/), String(rel.tag_name || "").replace(/^v/, ""),
        find(/_arm64\.apk$/));
    })
    .catch(function () {});
})();

// Community page: asking a question, and the answers published from the stats dashboard
// (stats.paperduet.com/v1/community; see stats/src/index.js).
(function () {
  var main = document.querySelector("main.community");
  if (!main) return;
  var api = main.getAttribute("data-api");
  var lang = main.getAttribute("data-lang");
  var words = JSON.parse(document.getElementById("cm-words").textContent);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Asking: the question, an e-mail address if given, and a field only bots fill in.
  var form = document.getElementById("ask-form");
  var done = document.querySelector(".ask-done");
  var area = form.elements.question;
  var count = form.querySelector(".count");
  var send = form.querySelector(".send");
  var label = send.querySelector(".label");
  var error = form.querySelector(".ask-error");
  var counted = function () { count.textContent = area.value.length + " / 2000"; };
  area.addEventListener("input", counted);
  area.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (form.requestSubmit) form.requestSubmit(); else send.click();
    }
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (send.getAttribute("aria-busy") === "true") return;
    error.hidden = true;
    send.setAttribute("aria-busy", "true");
    label.textContent = words.sending;
    var body = {
      question: area.value,
      email: form.elements.email.value,
      website: form.elements.website.value,
      lang: lang,
    };
    fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        counted();
        form.hidden = true;
        done.hidden = false;
        done.focus({ preventScroll: true });
      })
      .catch(function () {
        error.textContent = words.failed;
        error.hidden = false;
      })
      .then(function () {
        send.removeAttribute("aria-busy");
        label.textContent = words.send;
      });
  });
  done.querySelector(".again").addEventListener("click", function () {
    done.hidden = true;
    form.hidden = false;
    area.focus();
  });

  // The answers: cards that rise in as they scroll into view, a search over them, and #q<id> links.
  var list = document.getElementById("qa-list");
  var note = document.querySelector(".qa-note");
  var search = document.querySelector(".cm-search input");
  var cards = [];
  var io = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px" })
    : null;
  var when = function (day) {
    try {
      return new Intl.DateTimeFormat(document.documentElement.lang, { year: "numeric", month: "short", day: "numeric" })
        .format(new Date(day + "T12:00:00Z"));
    } catch (e) {
      return day;
    }
  };
  var el = function (tag, cls, text) {
    var x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text) x.textContent = text;
    return x;
  };
  // An answer's text: a blank line starts a paragraph, a line break stays, web addresses become links.
  var rich = function (box, text) {
    String(text || "").split(/\n{2,}/).forEach(function (para) {
      var p = el("p");
      para.split("\n").forEach(function (line, i) {
        if (i) p.appendChild(el("br"));
        var re = /https?:\/\/[^\s<>"]+/g;
        var at = 0;
        var m;
        while ((m = re.exec(line))) {
          var href = m[0].replace(/[.,;:!?)\]'"。，；：！？）」』]+$/, "");
          p.appendChild(document.createTextNode(line.slice(at, m.index)));
          var a = el("a", null, href);
          a.href = href;
          a.rel = "noopener";
          a.target = "_blank";
          p.appendChild(a);
          at = m.index + href.length;
          re.lastIndex = at;
        }
        p.appendChild(document.createTextNode(line.slice(at)));
      });
      box.appendChild(p);
    });
  };
  var card = function (item, i) {
    var art = el("article", "qa");
    art.id = "q" + item.id;
    art.style.setProperty("--i", String(Math.min(i, 6)));
    var h = el("h3", "qa-q");
    var mark = el("span", "qa-mark", "Q");
    mark.setAttribute("aria-hidden", "true");
    h.appendChild(mark);
    h.appendChild(el("span", null, item.question));
    var a = el("div", "qa-a");
    var img = el("img", "qa-avatar");
    img.src = "/images/icon.png";
    img.alt = "";
    img.width = 30;
    img.height = 30;
    var box = el("div");
    var by = el("div", "qa-by", "PaperDuet");
    if (item.answered) {
      var t = el("time", null, when(item.answered));
      t.dateTime = item.answered;
      by.appendChild(t);
    }
    var body = el("div", "qa-body");
    rich(body, item.answer);
    box.appendChild(by);
    box.appendChild(body);
    a.appendChild(img);
    a.appendChild(box);
    art.appendChild(h);
    art.appendChild(a);
    art.setAttribute("data-search", (item.question + " " + item.answer).toLowerCase());
    return art;
  };
  var say = function (text) {
    note.textContent = text || "";
    note.hidden = !text;
  };
  fetch(api, { headers: { Accept: "application/json" } })
    .then(function (r) {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then(function (data) {
      list.textContent = "";
      list.removeAttribute("aria-busy");
      (data.items || []).forEach(function (item, i) {
        var c = card(item, i);
        cards.push(c);
        list.appendChild(c);
        if (io) io.observe(c);
        else c.classList.add("shown");
      });
      say(cards.length ? "" : words.empty);
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains("qa")) {
        target.classList.add("shown", "hit");
        setTimeout(function () {
          target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        }, 150);
      }
    })
    .catch(function () {
      list.textContent = "";
      list.removeAttribute("aria-busy");
      say(words.load_failed);
    });
  search.addEventListener("input", function () {
    var q = search.value.trim().toLowerCase();
    var n = 0;
    cards.forEach(function (c) {
      var hit = !q || c.getAttribute("data-search").indexOf(q) >= 0;
      c.hidden = !hit;
      if (hit) {
        n++;
        c.classList.add("shown");
      }
    });
    say(cards.length ? (n ? "" : words.none) : words.empty);
  });
})();

// Visitors in mainland China, on paperduet.com: a bar over the top, as on Apple's site, offering
// the Chinese site (paperduet.com.cn: the site and the downloads from inside China). Where the
// visitor is comes from Cloudflare, which paperduet.com is behind (/cdn-cgi/trace, "loc=CN";
// Hong Kong, Macao and Taiwan are not CN). Closed, it does not come back on this browser.
(function () {
  var KEY = "pd.region";
  if (/\.com\.cn$/.test(location.hostname) || document.body.hasAttribute("data-downloads")) return;
  try {
    if (localStorage.getItem(KEY)) return;
  } catch (e) {}
  var ctl = "AbortController" in window ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 3000);
  fetch("/cdn-cgi/trace", { cache: "no-store", signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.text() : ""; })
    .then(function (text) {
      clearTimeout(timer);
      if (!/^loc=CN$/m.test(text)) return;
      var path = /^\/zh-CN(\/|$)/.test(location.pathname) ? location.pathname : "/";
      var bar = document.createElement("div");
      bar.className = "region";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "切换到中文版网站");
      bar.innerHTML =
        '<p class="region-text">你似乎在中国大陆。切换到中文版网站，下载更快、更稳定。</p>' +
        '<a class="region-go" href="https://paperduet.com.cn' + path + '">切换到中文版</a>' +
        '<button class="region-x" type="button" aria-label="关闭"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>';
      document.body.insertBefore(bar, document.body.firstChild);
      // (Laid out first, then shown: it slides down and the page with it.)
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { document.documentElement.classList.add("has-region"); });
      });
      bar.querySelector(".region-go").addEventListener("click", function () {
        try { localStorage.setItem(KEY, "cn"); } catch (e) {}
      });
      bar.querySelector(".region-x").addEventListener("click", function () {
        try { localStorage.setItem(KEY, "stay"); } catch (e) {}
        document.documentElement.classList.remove("has-region");
        setTimeout(function () { bar.remove(); }, 400);
      });
    })
    .catch(function () { clearTimeout(timer); });
})();
