// 상품 데이터 및 렌더링
const prods=[
 {id:1, c:'#ff8a65', e:'📱', n:'애플 아이폰 정품 케이스 투명 범퍼', pr:8900, orig:12000, rv:'(1,204)'},
 {id:2, c:'#4db6ac', e:'🎧', n:'무선 블루투스 노이즈캔슬링 이어폰', pr:39800, orig:69000, rv:'(3,012)'},
 {id:3, c:'#7986cb', e:'👟', n:'데일리 러닝화 경량 스니커즈 운동화', pr:29900, orig:49900, rv:'(842)'},
 {id:4, c:'#f06292', e:'🧴', n:'수분가득 보습 토너 대용량 500ml', pr:15900, orig:22000, rv:'(5,431)'},
 {id:5, c:'#ffb74d', e:'☕', n:'홈카페 캡슐 커피머신 풀세트', pr:89000, orig:129000, rv:'(671)'},
 {id:6, c:'#9ccc65', e:'🍙', n:'갓 지은 즉석밥 24개입 박스', pr:18900, orig:26000, rv:'(9,820)'},
 {id:7, c:'#4fc3f7', e:'💻', n:'휴대용 USB-C 멀티 허브 7in1', pr:23900, orig:35000, rv:'(2,109)'},
 {id:8, c:'#ba68c8', e:'🪑', n:'인체공학 사무용 의자 메쉬', pr:119000, orig:189000, rv:'(488)'},
 {id:9, c:'#ff7043', e:'🧦', n:'순면 발목 양말 10켤레 세트', pr:9900, orig:16000, rv:'(7,256)'},
 {id:10, c:'#26a69a', e:'🧹', n:'무선 핸디 진공 청소기 강력흡입', pr:54900, orig:89000, rv:'(1,933)'},
];
function findProd(id){ return prods.find(p=>p.id===id); }

function card(p){
 const dc=Math.round((1-p.pr/p.orig)*100);
 const wished = isWished(p.id);
 return `<div class="card">
  <div class="thumb" style="background:${p.c}">${p.e}</div>
  <button class="wish-btn ${wished?'on':''}" onclick="toggleWish(${p.id})">${wished?'❤️':'🤍'}</button>
  <div class="card-body">
   <div class="name">${p.n}</div>
   <span class="rocket">🚀 빠른배송</span>
   <div><span class="star">★★★★<span>★</span></span> <span style="font-size:11px;color:#888">${p.rv}</span></div>
   <div style="margin-top:6px"><span class="orig">${p.orig.toLocaleString()}원</span></div>
   <div class="price"><small>${dc}%</small>${p.pr.toLocaleString()}<span style="font-size:14px">원</span></div>
   <button class="add-btn" onclick="addToCart(${p.id})">🛒 담기</button>
  </div></div>`;
}

function renderAll(){
  document.getElementById('g1').innerHTML=prods.slice(0,5).map(card).join('');
  document.getElementById('g2').innerHTML=prods.slice(5,10).map(card).join('');
  if(typeof updateBadges==='function') updateBadges();
}

function doSearch(){
  const q=document.getElementById('searchInput').value.trim();
  if(!q){ resetSearch(); return; }
  const res=prods.filter(p=>p.n.toLowerCase().includes(q.toLowerCase()));
  document.getElementById('homeView').style.display='none';
  document.getElementById('searchView').style.display='block';
  document.getElementById('searchTitle').textContent=`'${q}' 검색 결과`;
  document.getElementById('searchSub').textContent=`총 ${res.length}개의 상품을 찾았습니다`;
  document.getElementById('searchGrid').innerHTML = res.length
    ? res.map(card).join('')
    : '';
  document.getElementById('searchGrid').style.display = res.length?'grid':'none';
  let emptyEl=document.getElementById('searchEmpty');
  if(!res.length){
    if(!emptyEl){ emptyEl=document.createElement('div'); emptyEl.id='searchEmpty'; emptyEl.className='empty'; document.getElementById('searchGrid').after(emptyEl); }
    emptyEl.textContent='검색 결과가 없습니다. 다른 키워드로 검색해보세요.';
  } else if(emptyEl){ emptyEl.remove(); }
}

function resetSearch(){
  document.getElementById('searchInput').value='';
  document.getElementById('searchView').style.display='none';
  document.getElementById('homeView').style.display='block';
  renderAll();
}
