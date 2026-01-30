(function(){
  // Initialize AOS
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: false,
    offset: 100
  });

  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');
  const headerHeight = header.offsetHeight;

  // Auto-hide on scroll: hide on scroll-down, reveal on scroll-up
  let lastScroll = window.scrollY;
  let ticking = false;
  let navOpen = false;
  const threshold = 20; // minimal movement to trigger (larger to prevent jitter)

  function onScroll(){
    // Keep header always visible - removed auto-hide functionality
    header.classList.remove('hidden');
  }

  window.addEventListener('scroll', () => {
    if (!ticking){
      window.requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  }, {passive:true});

  // Nav toggle (mobile)
  function openNav(){
    nav.classList.add('open');
    navToggle.setAttribute('aria-expanded','true');
    document.body.classList.add('no-scroll');
    navOpen = true;
  }
  function closeNav(){
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
    document.body.classList.remove('no-scroll');
    navOpen = false;
  }

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) closeNav(); else openNav();
  });

  // Close nav on Escape and on resize to desktop
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeNav(); });

  // Close mobile nav when a link is clicked (helpful for single-page demos)
  nav.addEventListener('click', (e)=>{ if(e.target.tagName === 'A' && window.innerWidth <= 768){ closeNav(); }});

  // Ensure header is visible on load
  window.addEventListener('load', ()=>{ header.classList.remove('hidden'); });
})();