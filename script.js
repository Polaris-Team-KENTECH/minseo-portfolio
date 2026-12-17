// Project discovery: combine the selected category with a text query.
const filters = Array.from(document.querySelectorAll('[data-filter]'));
const cards = Array.from(document.querySelectorAll('.project-card'));
const search = document.querySelector('#project-search');
const count = document.querySelector('#results-count');
const empty = document.querySelector('#empty-state');
let activeCategory = 'all';

function updateProjects() {
  const query = search.value.trim().toLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'all' || card.dataset.category.split(' ').includes(activeCategory);
    const text = (card.textContent + ' ' + (card.dataset.search || '')).toLowerCase();
    const matchesQuery = words.every(word => text.includes(word));
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visible++;
  });
  count.textContent = visible === 1 ? '1 project' : visible + ' projects';
  empty.hidden = visible !== 0;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeCategory)));
}
filters.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.filter;
  updateProjects();
}));
search.addEventListener('input', updateProjects);
document.querySelector('#reset-filters').addEventListener('click', () => {
  activeCategory = 'all';
  search.value = '';
  updateProjects();
  filters[0].focus();
});
updateProjects();

// Accessible collapsed navigation.
const menu = document.querySelector('#menu-button');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('open');
}
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
  else {
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close menu');
    navigation.classList.add('open');
  }
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

// Copy contact information. Use a selectable text fallback outside secure contexts.
const email = 'minseeoh@kentech.ac.kr';
const copyStatus = document.querySelector('#copy-status');
document.querySelector('#copy-email').addEventListener('click', async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const input = document.createElement('textarea');
      input.value = email;
      input.readOnly = true;
      input.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
      document.body.append(input);
      input.select();
      const ok = document.execCommand('copy');
      input.remove();
      if (!ok) throw new Error('Copy unavailable');
    }
    copyStatus.textContent = 'Email copied.';
  } catch {
    copyStatus.textContent = 'Copy unavailable. Select the email address above.';
  }
});

// Highlight the active section without interfering with native navigation.
const sectionLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'));
const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  const boundary = window.scrollY + 150;
  let active = null;
  sections.forEach(section => { if (section.offsetTop <= boundary) active = '#' + section.id; });
  sectionLinks.forEach(link => {
    const current = link.getAttribute('href') === active;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, {passive:true});
updateNavigation();

// Original decorative particle-field illustration. Not a real experiment visualization.
const canvas = document.querySelector('#network-canvas');
const ctx = canvas.getContext('2d');
if (ctx) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, frame = 0, running = true;
  function size() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }
  function draw(time) {
    if (!width || !height) return;
    const phase = motion.matches ? 0.7 : time * 0.00028;
    ctx.clearRect(0,0,width,height);
    const scale = Math.min(width,height);
    const cx=width*.5, cy=height*.5, cols=39, rows=29;
    const grid=[];
    // Project a softly undulating surface from a regular point grid.
    for (let i=0;i<rows;i++) {
      const line=[];
      for(let j=0;j<cols;j++) {
        const u=(j/(cols-1)-.5)*2, v=(i/(rows-1)-.5)*2;
        const z=.19*Math.sin(u*3.6+v*3.2+phase)+.1*Math.cos(v*6-u*2+phase*1.2);
        const x=cx+(u*.45+v*.16)*scale;
        const y=cy+(v*.25-u*.095-z)*scale;
        const a=Math.max(0,1-Math.hypot(u*.85,v*.75)*.55);
        line.push({x,y,a,z});
      }
      grid.push(line);
    }
    ctx.lineWidth=.65;
    for(let i=0;i<rows;i+=2){
      ctx.beginPath();
      grid[i].forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
      ctx.strokeStyle='rgba(166,231,151,.20)';ctx.stroke();
    }
    for(let j=0;j<cols;j+=3){
      ctx.beginPath();grid.forEach((line,i)=>i?ctx.lineTo(line[j].x,line[j].y):ctx.moveTo(line[j].x,line[j].y));
      ctx.strokeStyle='rgba(166,231,151,.10)';ctx.stroke();
    }
    grid.forEach((line,i)=>line.forEach((p,j)=>{
      ctx.beginPath();ctx.arc(p.x,p.y,(i+j)%5===0?1.7:1,0,Math.PI*2);
      ctx.fillStyle='rgba(202,247,166,'+(p.a*(.45+(p.z+.29)*.55)).toFixed(3)+')';ctx.fill();
    }));
    for(let index=0;index<6;index++){
      const row=(index*5+3)%rows, col=(index*11+Math.floor(phase*3)+5)%cols;
      const p=grid[row][col];
      ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);
      ctx.fillStyle='#dcffb2';ctx.shadowBlur=12;ctx.shadowColor='#c5ff9b';ctx.fill();ctx.shadowBlur=0;
      ctx.beginPath();ctx.arc(p.x,p.y,9+2*Math.sin(phase*2+index),0,Math.PI*2);
      ctx.strokeStyle='rgba(211,255,176,.35)';ctx.stroke();
    }
  }
  function animate(time){if(!running)return;draw(time);frame=requestAnimationFrame(animate);}
  function setAnimation(){
    cancelAnimationFrame(frame);
    running=!motion.matches && !document.hidden;
    if(running) frame=requestAnimationFrame(animate);
    else draw(performance.now());
  }
  new ResizeObserver(size).observe(canvas);
  size();setAnimation();
  motion.addEventListener('change',setAnimation);
  document.addEventListener('visibilitychange',setAnimation);
}
