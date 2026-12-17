const records=[
  {date:"06/09/2026",month:"2026-09",event:"Celebração de domingo",presence:142,visitors:8,decisions:3},
  {date:"13/09/2026",month:"2026-09",event:"Encontro de jovens",presence:95,visitors:5,decisions:1},
  {date:"04/10/2026",month:"2026-10",event:"Celebração de domingo",presence:151,visitors:12,decisions:4},
  {date:"11/10/2026",month:"2026-10",event:"Celebração de domingo",presence:167,visitors:10,decisions:2},
  {date:"01/11/2026",month:"2026-11",event:"Celebração comunitária",presence:158,visitors:9,decisions:3},
  {date:"08/11/2026",month:"2026-11",event:"Encontro de jovens",presence:101,visitors:6,decisions:1}
];
const period=document.querySelector("[data-period]"),rows=document.querySelector("[data-rows]"),chart=document.querySelector("[data-chart]"),caption=document.querySelector("[data-chart-caption]");
function render(){const month=period.value;const shown=records.filter(x=>month==="all"||x.month===month);const sum=key=>shown.reduce((total,x)=>total+x[key],0);document.querySelector("[data-presence]").textContent=sum("presence").toLocaleString("pt-BR");document.querySelector("[data-visitors]").textContent=sum("visitors").toLocaleString("pt-BR");document.querySelector("[data-decisions]").textContent=sum("decisions").toLocaleString("pt-BR");caption.textContent=month==="all"?`${shown.length} celebrações fictícias`:period.options[period.selectedIndex].text;rows.innerHTML=shown.map(x=>`<tr><td>${x.date}</td><td>${x.event}</td><td>${x.presence}</td><td>${x.visitors}</td><td>${x.decisions}</td></tr>`).join("");const max=Math.max(...shown.map(x=>x.presence),1);chart.innerHTML=shown.map(x=>`<div class="chart-column"><b>${x.presence}</b><i style="height:${Math.max(5,x.presence/max*100)}%"></i><small>${x.date.slice(0,5)}</small></div>`).join("");chart.setAttribute("aria-label",`Gráfico fictício: ${shown.length} celebrações, maior presença ${max}`)}
period.addEventListener("change",render);render();
