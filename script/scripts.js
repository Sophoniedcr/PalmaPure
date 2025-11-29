/* Menu mobile */
    (function(){
      const btn = document.getElementById('hamburger');
      const menu = document.getElementById('mobileMenu');
      btn.addEventListener('click', ()=>{
        const opened = menu.style.display === 'flex';
        menu.style.display = opened ? 'none' : 'flex';
        btn.setAttribute('aria-expanded', opened ? 'false' : 'true');
      });
      // Fermer au clic sur un lien
      menu.querySelectorAll('a').forEach(a=>{
        a.addEventListener('click', ()=> { menu.style.display = 'none'; btn.setAttribute('aria-expanded','false'); });
      });
    })();

    /* Slider: pagination, flèches, auto-play, clavier, touch */
    (function(){
      const slides = document.getElementById('slides');
      const prev = document.getElementById('prev');
      const next = document.getElementById('next');
      const dotsWrap = document.getElementById('dots');
      const count = slides.children.length;
      let index = 0, auto, startX = null;

      // Dots
      const dots = [];
      for(let i=0; i<count; i++){
        const d = document.createElement('button');
        d.className = 'dot' + (i===0 ? ' active' : '');
        d.setAttribute('aria-label', 'Diapositive ' + (i+1));
        d.addEventListener('click', ()=> go(i));
        dotsWrap.appendChild(d);
        dots.push(d);
      }
      function update(){
        slides.style.transform = 'translateX(' + (-index*100) + '%)';
        dots.forEach((dot, i)=> dot.classList.toggle('active', i===index));
      }
      function go(i){ index = (i + count) % count; update(); resetAuto(); }
      prev.addEventListener('click', ()=> go(index-1));
      next.addEventListener('click', ()=> go(index+1));

      // Auto-play
      function resetAuto(){ clearInterval(auto); auto = setInterval(()=> go(index+1), 5000); }
      resetAuto();

      // Clavier
      document.addEventListener('keydown', (e)=>{
        if(e.key === 'ArrowLeft') go(index-1);
        if(e.key === 'ArrowRight') go(index+1);
      });

      // Touch swipe
      slides.addEventListener('touchstart', (e)=> { startX = e.touches[0].clientX; }, {passive:true});
      slides.addEventListener('touchmove', (e)=> {
        if(startX === null) return;
        const diff = e.touches[0].clientX - startX;
        if(Math.abs(diff) > 40){
          go(diff < 0 ? index+1 : index-1);
          startX = null;
        }
      }, {passive:true});
      slides.addEventListener('touchend', ()=> { startX = null; });
    })();

    /* Scroll reveal (IntersectionObserver) */
    (function(){
      const revealEls = document.querySelectorAll('.recipe, .testimonial');
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18 });
      revealEls.forEach(el=> obs.observe(el));
    })();

    /* Smooth scroll anchors */
    (function(){
      document.querySelectorAll('a[href^="#"]').forEach(a=>{
        a.addEventListener('click', (e)=>{
          const id = a.getAttribute('href').slice(1);
          const target = document.getElementById(id);
          if(target){
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    })();

    document.addEventListener('DOMContentLoaded', function(){
      const header = document.querySelector('header');
      const ham = document.querySelector('.hamburger');
      const mobileMenu = document.querySelector('.mobile-menu');

      if(!ham || !mobileMenu || !header) return;

      ham.addEventListener('click', () => {
        const open = header.classList.toggle('mobile-open');
        ham.setAttribute('aria-expanded', open ? 'true' : 'false');
        if(open) mobileMenu.removeAttribute('hidden'); else mobileMenu.setAttribute('hidden', '');
      });
    });