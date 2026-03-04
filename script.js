let hC=2, pC=4;

const $=id=>document.getElementById(id);
const esc=s=>{const d=document.createElement('div');d.textContent=s;return d.innerHTML};

// Toggle form
function toggleForm(id){
  const f=$(id); if(!f) return;
  const show=f.style.display==='none'||f.style.display==='';
  f.style.display=show?'flex':'none';
  if(show){f.querySelectorAll('input,textarea').forEach(e=>e.value='');setTimeout(()=>f.scrollIntoView({behavior:'smooth',block:'center'}),100);}
}

// Add hobby
function saveHobby(){
  const t=$('hobbyTitle').value.trim(), d=$('hobbyDesc').value.trim();
  if(!t||!d) return alert('Fill in title and description.');
  const id='hobby-'+hC++;
  $('hobbyList').insertAdjacentHTML('beforeend',`
    <div class="hobby-item" id="${id}">
      <div class="hobby-item-header">
        <h3 class="hobby-title">${esc(t)}</h3>
        <button class="delete-btn" onclick="delItem('${id}','hobby')"><i class="fas fa-trash"></i> Delete</button>
      </div>
      <p>${esc(d)}</p>
    </div>`);
  toggleForm('addHobbyForm'); toast('Hobby added! 🎨');
}

// Add project
function saveProject(){
  const t=$('projectTitle').value.trim(), d=$('projectDesc').value.trim(), tech=$('projectTech').value.trim();
  if(!t||!d) return alert('Fill in title and description.');
  const id='project-'+pC++;
  $('projectsGrid').insertAdjacentHTML('beforeend',`
    <div class="project-card" id="${id}">
      <div class="project-card-header">
        <h3>${esc(t)}</h3>
        <button class="delete-btn small" onclick="delItem('${id}','project')"><i class="fas fa-trash"></i></button>
      </div>
      <p>${esc(d)}</p>
      ${tech?`<p><strong>Technologies Used:</strong> ${esc(tech)}</p>`:''}
    </div>`);
  toggleForm('addProjectForm'); toast('Project added! 🚀');
}

// Delete item
function delItem(id,type){
  if(!confirm(`Delete this ${type}?`)) return;
  const el=$(id);
  Object.assign(el.style,{transition:'opacity .3s,transform .3s',opacity:0,transform:'scale(0.95)'});
  setTimeout(()=>el.remove(),300);
  toast(`${type[0].toUpperCase()+type.slice(1)} deleted.`);
}

// Toast
function toast(msg){
  $('toast')?.remove();
  const t=document.createElement('div');
  t.id='toast'; t.textContent=msg;
  Object.assign(t.style,{position:'fixed',bottom:'32px',right:'32px',background:'#6b2d6b',color:'#fff',padding:'14px 26px',borderRadius:'30px',fontSize:'.95rem',fontFamily:"'DM Sans',sans-serif",fontWeight:'600',boxShadow:'0 6px 24px rgba(107,45,107,.25)',zIndex:'9999',opacity:'0',transition:'opacity .3s'});
  document.body.appendChild(t);
  requestAnimationFrame(()=>t.style.opacity=1);
  setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.remove(),300);},2800);
}

// Send message
function sendMessage(){
  const n=$('cname').value.trim(), e=$('cemail').value.trim(), m=$('cmessage').value.trim();
  if(!n||!e||!m) return alert('Please fill in all fields.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return alert('Enter a valid email.');
  alert(`Thank you, ${n}! I'll get back to you at ${e} soon.`);
  ['cname','cemail','cmessage'].forEach(id=>$(id).value='');
}

// Footer date/time
function updateDateTime(){
  const el=$('footer-datetime'); if(!el) return;
  const now=new Date();
  el.textContent=`📅 ${now.toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}   🕐 ${now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})}`;
}
updateDateTime(); setInterval(updateDateTime,1000);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const t=document.querySelector(a.getAttribute('href'));
  if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
}));

// Navbar shadow
window.addEventListener('scroll',()=>{
  const n=document.querySelector('.navbar');
  if(n) n.style.boxShadow=scrollY>10?'0 2px 16px rgba(107,45,107,.1)':'none';
});

// Fade-in on scroll
const obs=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.1});
document.querySelectorAll('.section').forEach(el=>{el.classList.add('fade-in');obs.observe(el);});