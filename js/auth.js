// 로그인 / 회원가입 (localStorage 데모)
const DB_KEY='qm_users', SESSION_KEY='qm_session';
function getUsers(){ return JSON.parse(localStorage.getItem(DB_KEY) || '{}'); }
function saveUsers(u){ localStorage.setItem(DB_KEY, JSON.stringify(u)); }

function openModal(type){
  closeModal();
  document.getElementById(type==='login'?'loginModal':'signupModal').classList.add('on');
}
function closeModal(){
  document.querySelectorAll('.overlay').forEach(o=>o.classList.remove('on'));
  ['loginMsg','suMsg'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=''; });
}
document.querySelectorAll('.overlay').forEach(o=>{
  o.addEventListener('click', e=>{ if(e.target===o) closeModal(); });
});

function doSignup(){
  const name=suName.value.trim(), email=suEmail.value.trim(),
        pw=suPw.value, pw2=suPw2.value, msg=document.getElementById('suMsg');
  msg.className='msg err';
  if(!name||!email||!pw){ msg.textContent='모든 항목을 입력해주세요.'; return; }
  if(!/^[^@]+@[^@]+\.[^@]+$/.test(email)){ msg.textContent='이메일 형식이 올바르지 않습니다.'; return; }
  if(pw.length<6){ msg.textContent='비밀번호는 6자 이상이어야 합니다.'; return; }
  if(pw!==pw2){ msg.textContent='비밀번호가 일치하지 않습니다.'; return; }
  const users=getUsers();
  if(users[email]){ msg.textContent='이미 가입된 이메일입니다.'; return; }
  users[email]={name, pw}; saveUsers(users);
  msg.className='msg ok'; msg.textContent='가입 완료! 자동 로그인됩니다.';
  setTimeout(()=>{ setSession(email); closeModal(); }, 800);
}

function doLogin(){
  const email=loginEmail.value.trim(), pw=loginPw.value, msg=document.getElementById('loginMsg');
  msg.className='msg err';
  const users=getUsers();
  if(!users[email]){ msg.textContent='가입되지 않은 이메일입니다.'; return; }
  if(users[email].pw!==pw){ msg.textContent='비밀번호가 일치하지 않습니다.'; return; }
  msg.className='msg ok'; msg.textContent='로그인 성공!';
  setTimeout(()=>{ setSession(email); closeModal(); }, 600);
}

function setSession(email){ localStorage.setItem(SESSION_KEY, email); renderSession(); }
function logout(){ localStorage.removeItem(SESSION_KEY); renderSession(); }

function renderSession(){
  const email=localStorage.getItem(SESSION_KEY), users=getUsers();
  const logged = email && users[email];
  loginLink.style.display = logged?'none':'inline';
  signupLink.style.display = logged?'none':'inline';
  userBadge.style.display = logged?'inline':'none';
  logoutLink.style.display = logged?'inline':'none';
  if(logged) userBadge.textContent = users[email].name+'님 환영합니다 🎉';
}
function requireLogin(){
  if(!localStorage.getItem(SESSION_KEY)){ openModal('login'); }
  else { alert('마이페이지로 이동합니다 (프로토타입)'); }
}
renderSession();
