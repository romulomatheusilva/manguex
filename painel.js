const names = ['Carlos Mendes','Ana Souza','Juliana Reis','Rafael Lima','Pedro Alves','Renata Dias'];
const sales = [[5,2],[4,1],[1,3],[3,1],[2,1],[2,2]];
const products = ['Móvel','Banda Larga'];
const recent = [[0,0],[1,0],[3,1],[2,1],[4,0]];
const byId = id => document.getElementById(id);
function render() {
  const totals = products.map((_,k)=>sales.reduce((sum,row)=>sum+row[k],0));
  byId('mobile').textContent=totals[0];
  byId('broad').textContent=totals[1];
  byId('recent').innerHTML=recent.map(([i,k],n)=>`<li class="${n===0?'first':''}"><span class="person"><span class="avatar">${names[i].split(' ').map(s=>s[0]).join('')}</span>${names[i]}</span><small>${products[k]}</small></li>`).join('');
  const ranks=names.map((name,i)=>({name,count:sales[i][0]+sales[i][1]})).sort((a,b)=>b.count-a.count);
  byId('ranking').innerHTML=ranks.slice(0,5).map((r,i)=>`<li>${i+1}º · ${r.name}<small>${r.count} inputs</small></li>`).join('');
  byId('goals').innerHTML=products.map((p,k)=>{const goal=[35,12][k];return `<div class="goal"><div>${p}<strong>${Math.round(totals[k]*100/goal)}%</strong></div><progress aria-label="Meta de ${p}" value="${totals[k]}" max="${goal}"></progress><small>${totals[k]} de ${goal} inputs</small></div>`}).join('');
}
let turn=0;
byId('simulate').addEventListener('click',()=>{
  const person=(turn+1)%names.length, product=Math.floor(turn/2)%2;
  sales[person][product]++;
  recent.unshift([person,product]);recent.pop();
  document.querySelector('.notice').textContent=`Novo input! ${names[person]} registrou uma venda de ${products[product]}.`;
  turn++;render();
});
render();
