const hambtn = document.getElementById('hambtn');
    const mobileMenu = document.getElementById('mobile-menu');
    const bars = document.querySelectorAll('.bar');
    const arrowLine = document.getElementById('arrow-line');

    hambtn.addEventListener('click', (e)=>{
      const open = mobileMenu.classList.toggle('open');
      hambtn.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });

    document.addEventListener('click', (e)=>{
      if (!mobileMenu.contains(e.target) && !hambtn.contains(e.target) && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hambtn.setAttribute('aria-expanded','false');
        mobileMenu.setAttribute('aria-hidden','true');
      }
    });

    function handleNavClick(targetId){
      if (mobileMenu.classList.contains('open')){
        mobileMenu.classList.remove('open');
        hambtn.setAttribute('aria-expanded','false');
        mobileMenu.setAttribute('aria-hidden','true');
      }
      const el = document.getElementById(targetId);
      if (!el) return;
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }

    document.querySelectorAll('nav.desktop a').forEach(a=>{
      a.addEventListener('click', (ev)=>{
        ev.preventDefault();
        const t = a.getAttribute('data-target');
        handleNavClick(t);
      });
    });

    document.querySelectorAll('#mobile-menu button').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const t = btn.getAttribute('data-target');
        handleNavClick(t);
      });
    });

    document.getElementById('mainCta').addEventListener('click', ()=> handleNavClick('contact'));
    document.getElementById('getStartedTop').addEventListener('click', ()=> handleNavClick('contact'));

    function animateChart(){
      bars.forEach((b,i)=>{
        const target = Number(b.dataset.target || 50);
        setTimeout(()=> {
          b.style.height = target + '%';
        }, 160 * i + 200);
      });

      if (arrowLine){
        arrowLine.style.transition = 'stroke-dashoffset 1100ms cubic-bezier(.2,.9,.3,1)';
        arrowLine.style.strokeDashoffset = '0';
      }
    }

    const hero = document.querySelector('.hero');
    const io = new IntersectionObserver(entries=>{
      entries.forEach(ent=>{
        if (ent.isIntersecting){
          animateChart();
          io.disconnect();
        }
      });
    }, {threshold:0.25});
    if (hero) io.observe(hero);

    document.addEventListener('keydown', (e)=>{
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')){
        mobileMenu.classList.remove('open');
        hambtn.setAttribute('aria-expanded','false');
      }
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      bars.forEach(b => b.style.transition = 'none');
      arrowLine.style.transition = 'none';
    }

      document.addEventListener("DOMContentLoaded", () => {
      const cards = document.querySelectorAll(".service-card, .price-card");
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
          }
        });
      }, { threshold: 0.2 });
      cards.forEach(c => observer.observe(c));
    });

    const filterTags = document.querySelectorAll('.filter-tag');
const cards = document.querySelectorAll('.card');

filterTags.forEach(tag => {
  tag.addEventListener('click', () => {
    tag.classList.toggle('active');
    const filter = tag.dataset.filter;

    const activeFilters = [...document.querySelectorAll('.filter-tag.active')]
      .map(t => t.dataset.filter);

    cards.forEach(card => {
      const tags = card.dataset.tags.split(',');
      if (activeFilters.some(f => tags.includes(f))) {
        card.classList.add('highlight');
      } else {
        card.classList.remove('highlight');
      }
    });
  });
});

  function swapImgs(elAImg, elBImg) {
    elAImg.classList.add('flip-out');
    elBImg.classList.add('flip-out');
    setTimeout(()=>{
      const aSrc = elAImg.src, aAlt = elAImg.alt;
      const bSrc = elBImg.src, bAlt = elBImg.alt;
      elAImg.src = bSrc; elAImg.alt = bAlt;
      elBImg.src = aSrc; elBImg.alt = aAlt;
      elAImg.classList.remove('flip-out'); elBImg.classList.remove('flip-out');
      elAImg.classList.add('flip-in'); elBImg.classList.add('flip-in');
      setTimeout(()=>{
        elAImg.classList.remove('flip-in'); elBImg.classList.remove('flip-in');
      },420);
    },420);
  }

  const topImg = document.getElementById('img-top');
  const centerImg = document.getElementById('img-center');
  const bottomImg = document.getElementById('img-bottom');
  const topCard = document.getElementById('top');
  const centerCard = document.getElementById('center');
  const bottomCard = document.getElementById('bottom');
  const btnUp = document.getElementById('btn-up');
  const btnDown = document.getElementById('btn-down');

  // Click handlers
  topCard.addEventListener('click', ()=> swapImgs(topImg, centerImg));
  bottomCard.addEventListener('click', ()=> swapImgs(bottomImg, centerImg));
  centerCard.addEventListener('click', ()=> swapImgs(centerImg, bottomImg));

  btnUp.addEventListener('click', ()=> swapImgs(topImg, centerImg));
  btnDown.addEventListener('click', ()=> swapImgs(bottomImg, centerImg));

  window.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowUp') { swapImgs(topImg, centerImg); }
    if(e.key === 'ArrowDown') { swapImgs(bottomImg, centerImg); }
  });

  let startY = null;
  centerCard.addEventListener('touchstart', (ev)=> { startY = ev.touches[0].clientY; }, {passive:true});
  centerCard.addEventListener('touchend', (ev)=> {
    if(startY === null) return;
    const endY = ev.changedTouches[0].clientY;
    const diff = endY - startY;
    if(diff < -40) { swapImgs(bottomImg, centerImg); }
    else if(diff > 40) { swapImgs(topImg, centerImg); }
    startY = null;
  }, {passive:true});
  document.querySelectorAll('.b203').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const pulse = btn.querySelector('.pulse');
      if(!pulse) return;
      pulse.classList.remove('pulse-active');
      void pulse.offsetWidth;
      pulse.classList.add('pulse-active');

      const href = btn.getAttribute('href');
      if(href && href !== '#'){
        setTimeout(()=> { window.location.href = href; }, 180);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Tab'){
      document.body.classList.add('show-focus');
    }
  });