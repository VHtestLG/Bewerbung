document.addEventListener('DOMContentLoaded',function(){
  const arrow=document.getElementById('arrow');
  const scrollBtn=document.getElementById('scrollBtn');
  const resume=document.getElementById('resume');
  function scrollToResume(e){
    if(e) e.preventDefault();
    resume.scrollIntoView({behavior:'smooth',block:'start'});
    // subtle pulse on arrow after click
    arrow.animate([{transform:'translateY(0)'},{transform:'translateY(6px)'},{transform:'translateY(0)'}],{duration:600,easing:'ease-out'});
  }
  if(arrow) arrow.addEventListener('click',scrollToResume);
  if(scrollBtn) scrollBtn.addEventListener('click',scrollToResume);
});