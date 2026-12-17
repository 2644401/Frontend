// 장바구니 / 찜 (localStorage 데모)
const CART_KEY='qm_cart', WISH_KEY='qm_wish';
function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY)||'{}'); }      // {id: qty}
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateBadges(); }
function getWish(){ return JSON.parse(localStorage.getItem(WISH_KEY)||'[]'); }
function saveWish(w){ localStorage.setItem(WISH_KEY, JSON.stringify(w)); updateBadges(); }

function isWished(id){ return getWish().includes(id); }
function toggleWish(id){
  let w=getWish();
  w = w.includes(id) ? w.filter(x=>x!==id) : [...w, id];
  saveWish(w);
  if(document.getElementById('searchView').style.display==='block') doSearch(); else renderAll();
  if(document.getElementById('drawer').classList.contains('on') && drawerMode==='wish') openWishlist();
}

function addToCart(id){
  const c=getCart();
  c[id]=(c[id]||0)+1;
  saveCart(c);
  openCart();
}
function changeQty(id, delta){
  const c=getCart();
  c[id]=(c[id]||0)+delta;
  if(c[id]<=0) delete c[id];
  saveCart(c);
  openCart();
}
function removeCart(id){ const c=getCart(); delete c[id]; saveCart(c); openCart(); }

function updateBadges(){
  const c=getCart(); const cnt=Object.values(c).reduce((a,b)=>a+b,0);
  const w=getWish().length;
  const cb=document.getElementById('cartBadge'), wb=document.getElementById('wishBadge');
  cb.textContent=cnt; cb.classList.toggle('hide', cnt===0);
  wb.textContent=w; wb.classList.toggle('hide', w===0);
}

let drawerMode='cart';
function openDrawer(){ document.getElementById('drawer').classList.add('on'); document.getElementById('drawerOverlay').classList.add('on'); }
function closeDrawer(){ document.getElementById('drawer').classList.remove('on'); document.getElementById('drawerOverlay').classList.remove('on'); }

function openCart(){
  drawerMode='cart';
  document.getElementById('drawerTitle').textContent='🛒 장바구니';
  const c=getCart(); const ids=Object.keys(c).map(Number);
  const body=document.getElementById('drawerBody'), foot=document.getElementById('drawerFoot');
  if(!ids.length){
    body.innerHTML='<div class="empty">장바구니가 비어 있습니다.</div>';
    foot.innerHTML='';
  } else {
    let total=0;
    body.innerHTML = ids.map(id=>{
      const p=findProd(id), qty=c[id]; total+=p.pr*qty;
      return `<div class="ci">
        <div class="ci-thumb" style="background:${p.c}">${p.e}</div>
        <div class="ci-info">
          <div class="ci-name">${p.n}</div>
          <div class="ci-price">${(p.pr*qty).toLocaleString()}원</div>
          <div class="qty"><button onclick="changeQty(${id},-1)">−</button><span>${qty}</span><button onclick="changeQty(${id},1)">+</button></div>
        </div>
        <button class="ci-del" onclick="removeCart(${id})">×</button>
      </div>`;
    }).join('');
    foot.innerHTML = `<div class="total-row"><span>총 결제금액</span><b>${total.toLocaleString()}원</b></div>
      <button class="order-btn" onclick="checkout()">주문하기</button>`;
  }
  openDrawer();
}

function checkout(){
  if(!localStorage.getItem(SESSION_KEY)){ closeDrawer(); openModal('login'); return; }
  alert('주문이 완료되었습니다! 내일 새벽 도착 예정입니다 🚀');
  saveCart({}); openCart();
}

function openWishlist(){
  drawerMode='wish';
  document.getElementById('drawerTitle').textContent='❤️ 찜한 상품';
  const w=getWish();
  const body=document.getElementById('drawerBody'), foot=document.getElementById('drawerFoot');
  foot.innerHTML='';
  if(!w.length){
    body.innerHTML='<div class="empty">찜한 상품이 없습니다.</div>';
  } else {
    body.innerHTML = w.map(id=>{
      const p=findProd(id);
      return `<div class="ci">
        <div class="ci-thumb" style="background:${p.c}">${p.e}</div>
        <div class="ci-info">
          <div class="ci-name">${p.n}</div>
          <div class="ci-price">${p.pr.toLocaleString()}원</div>
          <button class="add-btn" style="margin-top:6px" onclick="addToCart(${id})">🛒 담기</button>
        </div>
        <button class="ci-del" onclick="toggleWish(${id})">×</button>
      </div>`;
    }).join('');
  }
  openDrawer();
}

updateBadges();
