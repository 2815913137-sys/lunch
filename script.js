const foods = ['炒菜','汤粉','轻食','火锅','美式快餐','精致粤菜','东南亚菜','随机一下～'];
const categories = ['牛肉\n火锅','四川\n火锅','小小\n火锅','贵州\n火锅'];
const restaurants = [
  {name:'潮发潮汕牛肉店（石牌桥店）', logo:'潮发', distance:'191米', score:'4.7 超棒', type:'牛肉火锅', price:'¥87/人', desc:'胸口捞有牛奶香，口感超好，极力推荐。'},
  {name:'Wagas 沃歌斯（广州天河万菱汇）', logo:'W', distance:'3.7公里', score:'4.5 超棒', type:'西餐轻食', price:'¥80/人', desc:'泰式大虾碗搭配青柠酱，酸甜香辣，令人回味。'},
  {name:'栖贵黄贵州酸汤火锅', logo:'酸汤', distance:'320米', score:'4.6 推荐', type:'贵州火锅', price:'¥92/人', desc:'酸汤开胃，适合想吃热乎但不想太油腻的午餐。'}
];
let selectedFood = '火锅';
let currentRestaurant = restaurants[0];

function qs(s){return document.querySelector(s)}
function qsa(s){return [...document.querySelectorAll(s)]}
function renderFoods(){
  qs('#foodGrid').innerHTML = foods.map(f=>`<button class="food-option ${f===selectedFood?'active':''}" data-food="${f}">${f}</button>`).join('');
  qsa('.food-option').forEach(btn=>btn.onclick=()=>{selectedFood=btn.dataset.food;renderFoods();});
}
function renderCategories(){
  qs('#categoryRow').innerHTML = categories.map((c,i)=>`<button class="category ${i===0?'active':''}">${c.replace('\\n','<br>')}</button>`).join('');
}
function restaurantHTML(r){
  return `<div class="restaurant-item"><div class="restaurant-logo">${r.logo}</div><div><h3>${r.name}</h3><p>${r.distance}　${r.score}　${r.type}　${r.price}</p><p>“${r.desc}”</p><button class="btn ghost save-btn">收藏这家</button></div></div>`;
}
function renderRestaurant(){
  qs('#restaurantCard').innerHTML = restaurantHTML(currentRestaurant);
  qs('#sentRestaurant').innerHTML = restaurantHTML(currentRestaurant).replace('收藏这家','我推荐了这家店，一起看看吧！');
  const savedList = qs('#savedList');
  if(savedList){savedList.innerHTML = restaurants.slice(0,2).map(restaurantHTML).join('')}
  qsa('.save-btn').forEach(b=>b.onclick=()=>{b.textContent='已收藏 ✓';b.classList.add('primary')});
}
function go(page){
  qsa('.page').forEach(p=>p.classList.remove('active'));
  qs('#'+page).classList.add('active');
  qsa('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.page===page));
}
qsa('.nav-item').forEach(n=>n.onclick=()=>go(n.dataset.page));
qsa('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
qs('#randomFood').onclick=()=>{selectedFood=foods[Math.floor(Math.random()*(foods.length-1))];renderFoods();};
qs('#changeBuddy').onclick=()=>alert('已为你换一位口味相近、午休时间匹配的搭子');
qs('#inviteBtn').onclick=()=>go('chat');
qs('#sendCurrent').onclick=()=>{qs('#sentRestaurant').style.display='block'};
qs('#sendSaved').onclick=()=>{currentRestaurant=restaurants[1];renderRestaurant();go('chat')};
qsa('.pin').forEach((p,i)=>p.onclick=()=>{currentRestaurant=restaurants[i%restaurants.length];renderRestaurant();});
qsa('.rating-tags button').forEach(b=>b.onclick=()=>b.classList.toggle('active'));
renderFoods();renderCategories();renderRestaurant();
