// Add .loaded to trigger initial staggered animations
window.addEventListener('DOMContentLoaded', function(){
  document.body.classList.add('loaded');
});

// Simple scroll reveal using IntersectionObserver
(function(){
  const els = document.querySelectorAll('.reveal-on-scroll');
  if(!('IntersectionObserver' in window)){
    els.forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    })
  },{ threshold:.18 });
  els.forEach(el=>io.observe(el));
})();
