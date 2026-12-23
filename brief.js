
const form=document.querySelector("#starter");
if(form){
 const result=document.querySelector("#result");
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const goal=document.querySelector("#detail").value.trim();
  if(!goal){result.textContent="Write a short sentence about what should happen.";return;}
  const issue=document.querySelector("#situation").value;
  const team=document.querySelector("#team").value;
  const lines=["RILLFRAME ADVISORY | SAMPLE DECISION BRIEF","","Fictional portfolio concept. This file has not been sent.","","Decision that gets stuck: "+issue,"Approximate team size: "+team,"What should happen instead: "+goal,"","First conversation:","1. Which recent example shows the problem?","2. Who is close enough to make the day-to-day call?","3. What changes would need escalation?",""];
  const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="rillframe-sample-decision-brief.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  result.textContent="Brief downloaded. Nothing was sent or stored.";
 });
}


// The decision line draws the reader from a question to the next step.
(() => {
  const root = document.querySelector('main');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!root || preference.matches) return;
  root.classList.add('rf-live');
  root.querySelectorAll('.rf-services, .sequence, .rf-example ol, .flow ol')
    .forEach(list => [...list.children].forEach((item, i) => item.style.setProperty('--beat', Math.min(i, 4))));
  const chapters = root.querySelectorAll('.rf-entry, .rf-example, .tone, .rf-end, .sequence, .flow');
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('rf-arrived');
      observer.unobserve(target);
    });
  }, {threshold:.12});
  chapters.forEach(chapter => observer.observe(chapter));
})();
