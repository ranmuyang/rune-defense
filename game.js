const cards = [
  ["木制箭塔","防御塔",20,"基础物理箭塔，攻速1秒"],["简易哨塔","防御塔",18,"超远射程低伤害"],["荆棘栅栏","防御塔",15,"近战单位经过持续掉血"],["碎石炮台","防御塔",25,"小范围溅射伤害"],["寒冰小塔","防御塔",22,"攻击附带轻度减速"],["毒液桩","防御塔",20,"攻击附加持续中毒"],["警戒岗哨","防御塔",16,"侦破隐形单位"],["火焰火把台","防御塔",21,"近距离范围火焰伤害"],["木盾壁垒","防御塔",24,"高额护甲并阻挡地面单位"],["风之瞭望塔","防御塔",17,"周围防御塔攻速+10%"],["落石陷阱塔","防御塔",23,"敌方聚集时触发落石"],["电击木桩","防御塔",22,"攻击概率眩晕敌人"],["沼泽泥塔","防御塔",19,"降低周围地面敌人移速"],["散射弓塔","防御塔",24,"一次射击两支箭矢"],
  ["新兵步兵","进攻",15,"低血量近战"],["丛林弓箭手","进攻",18,"远程地面单位"],["轻骑兵","进攻",22,"移速快的近战单位"],["石甲哥布林","进攻",16,"高血量低伤害肉盾"],["火焰小妖","进攻",20,"死亡后范围自爆"],["风行斥候","进攻",17,"移速极快、血量很低"],["投矛手","进攻",19,"优先攻击防御塔"],["巨鼠群","进攻",14,"一次召唤三只老鼠"],["树精幼苗","进攻",21,"缓慢高血量并少量自愈"],["冰原狼","进攻",18,"攻击附带短暂减速"],["自爆哥布林","进攻",16,"靠近建筑自爆"],["飞矛投手","进攻",20,"可攻击空中单位"],["沙地蜥蜴","进攻",15,"周期性钻地隐身"],["稻草傀儡","进攻",13,"吸引敌方火力"],["毒蟾蜍","进攻",19,"攻击附带中毒"],["迅捷信使","进攻",12,"死亡后友军短暂加速"],
  ["小型火球","法术",18,"单体中等火焰伤害"],["冰霜冲击","法术",20,"小范围减速"],["治疗光波","法术",22,"恢复范围内己方生命"],["疾风冲刺","法术",16,"己方单位移速+30%"],["落雷术","法术",21,"雷电伤害并概率眩晕"],["碎石冲击","法术",19,"小范围物理伤害"],["迷雾术","法术",17,"区域遮蔽视野"],["狂暴号角","法术",23,"己方单位攻速+25%"],["净化之光","法术",15,"解除己方负面状态"],["诱饵幻象","法术",14,"生成虚假部队吸引攻击"],
  ["钢铁箭塔","防御塔",35,"高攻单体物理塔"],["寒冰霜塔","防御塔",38,"范围减速光环"],["炼狱火塔","防御塔",40,"持续范围火焰伤害"],["剧毒尖塔","防御塔",36,"大范围持续中毒"],["震荡炮台","防御塔",42,"范围伤害并降低敌攻击"],["圣光守护塔","防御塔",39,"攻击并治疗周围友军"],["磁暴塔","防御塔",37,"对机械单位额外伤害"],["狙击高塔","防御塔",41,"超远超高伤害"],["岩壁堡垒","防御塔",44,"超高血量并嘲讽敌人"],["幻影塔","防御塔",34,"制造幻象迷惑部队"],
  ["重装剑士","进攻",30,"高血量近战主力"],["精灵弓手","进攻",32,"对空对地远程输出"],["战马骑士","进攻",36,"冲锋击退敌人"],["熔岩傀儡","进攻",40,"周围持续灼烧"],["风暴飞龙幼崽","进攻",45,"飞行雷电单位"],["亡灵骷髅","进攻",28,"死亡可复活一次"],["巨魔投石手","进攻",38,"远程并克制建筑"],["暗影刺客","进攻",34,"优先刺杀后排单位"],["冰霜巨人","进攻",46,"范围减速大型单位"],["毒藤妖精","进攻",31,"持续释放毒雾"],["圣光骑士","进攻",37,"攻击附带生命偷取"],["双头飞龙","进攻",43,"同时攻击两个目标"],
  ["烈焰风暴","法术",35,"中等范围火焰伤害"],["暴风雪","法术",40,"范围减速与冰霜伤害"],["群体治疗","法术",38,"大范围恢复生命"],["大地震击","法术",36,"范围伤害并眩晕地面单位"],["能量涌动","法术",30,"立即恢复30点能量"],["钢铁护盾","法术",33,"给己方单位护盾"],["暗影诅咒","法术",32,"敌方全体攻击和移速降低"],["召唤狼群","法术",29,"召唤三只冰原狼"],
  ["皇家炮塔","防御塔",60,"超大范围爆炸伤害"],["永冻冰塔","防御塔",58,"大范围冻结敌人"],["深渊魔塔","防御塔",62,"吸取生命转化护甲"],["圣光审判塔","防御塔",65,"低血量敌人受到真实伤害"],["雷霆要塞","防御塔",63,"连锁闪电攻击多目标"],["虚空塔","防御塔",59,"概率放逐敌人"],["不朽壁垒","防御塔",68,"死亡后延迟复活"],
  ["皇家圣骑士","进攻",55,"超高血量并保护身后友军"],["远古树精","进攻",60,"超高血量持续范围中毒"],["红龙幼龙","进攻",70,"飞行大范围火焰吐息"],["暗影死神","进攻",58,"击杀刷新技能冷却"],["泰坦巨像","进攻",75,"巨型单位克制防御塔"],["精灵龙骑士","进攻",62,"飞行远程魔法伤害"],["瘟疫巫师","进攻",54,"大范围持续瘟疫伤害"],["炎魔先锋","进攻",66,"冲锋路径留下火焰"],
  ["陨石天降","法术",65,"超大范围高额伤害"],["时间减缓","法术",60,"敌方移速和攻速大幅降低"],["神圣复苏","法术",58,"复活阵亡己方单位"],["毁灭冲击波","法术",63,"直线贯穿伤害"],["狂暴领域","法术",56,"己方全体攻速和移速提升"],
  ["符文终焉塔","防御塔",90,"全能顶级魔法防御塔"],["世界树壁垒","防御塔",95,"海量血量并群体恢复"],["湮灭炮台","防御塔",92,"概率秒杀低血量单位"],
  ["远古红龙","进攻",100,"顶级飞行烈焰吐息"],["深渊泰坦","进攻",110,"顶级攻城巨型单位"],["天界大天使","进攻",105,"高伤害且可复活一次"],["混沌魔神","进攻",115,"真实伤害并免疫大部分控制"],
  ["末日天灾","法术",100,"全兵线毁灭伤害"],["时空静止","法术",95,"敌方全体无法行动"],["符文觉醒","法术",90,"己方全体全面强化"]
].map((c,i) => {
  let level = i < 40 ? 1 : i < 70 ? 2 : i < 90 ? 3 : 4;
  return { name:c[0], type:c[1], level, cost:c[2], effect:c[3] };
});

const $app = document.getElementById("app");
let state = { energy:50, enemyEnergy:50, hand:[], selected:null, draw:72, running:false, units:[], towers:{left:[null,null,null],right:[null,null,null]}, time:0 };
const navItems = [...document.querySelectorAll(".nav-item")];

function setView(view) {
  navItems.forEach(n => n.classList.toggle("active",n.dataset.view === view));
  if(view === "battle") renderBattle();
  if(view === "cards") renderLibrary();
  if(view === "deck") renderDeck();
  if(view === "campaign") renderCampaign();
}

navItems.forEach(n => n.addEventListener("click",()=>setView(n.dataset.view)));
document.getElementById("brandButton").addEventListener("click",()=>setView("battle"));

function renderBattle() {
  const deck = [cards[0],cards[1],cards[4],cards[14],cards[40],cards[50],cards[74],cards[82],cards[94],cards[98]];
  state.hand = deck.slice(0,4).map((c,i)=>({...c, uid:i}));
  $app.innerHTML = `
    <section class="battle-view">
      <aside class="side-panel">
        <div class="match-card">
          <h3>当前对局</h3>
          <div class="enemy-row"><div class="mini-avatar">影</div><div class="enemy-name">影月指挥官<small>钻石 II · 胜率 62%</small></div></div>
        </div>
        <div class="queue-title">对战模式</div>
        <button class="mode-option active"><span class="mode-icon">⚔</span><span><strong>实时天梯</strong><small>匹配钻石段位</small></span></button>
        <button class="mode-option"><span class="mode-icon">◇</span><span><strong>好友对战</strong><small>创建私人房间</small></span></button>
        <button class="mode-option"><span class="mode-icon">▤</span><span><strong>限时活动</strong><small>随机卡组乱斗</small></span></button>
      </aside>
      <section class="arena-wrap">
        <div class="arena-header">
          <div class="crystal"><span class="crystal-gem"></span><span><strong id="playerHp">3000</strong><small>己方水晶</small></span></div>
          <div class="timer" id="timer">3:00</div>
          <div class="crystal right"><span class="crystal-gem"></span><span><strong id="enemyHp">3000</strong><small>敌方水晶</small></span></div>
        </div>
        <div class="arena" id="arena">
          <div class="lane"></div>
          <div class="base left"><div class="base-core"></div></div>
          <div class="base right"><div class="base-core"></div></div>
          ${[["left",0],["left",1],["left",2],["right",0],["right",1],["right",2]].map(([side,i])=>`<div class="tower-slot" data-side="${side}" data-slot="${i}" title="防御塔位"></div>`).join("")}
        </div>
        <div class="hand-area">
          <div class="energy"><strong id="energy">50</strong><small>符文能量</small></div>
          <div class="hand" id="hand"></div>
          <div class="draw-progress" id="drawProgress" style="--progress:72%"></div>
        </div>
      </section>
      <aside class="side-panel right">
        <div class="deck-summary"><strong>10 / 10</strong><small>当前卡组容量</small></div>
        <div class="level-bars">
          ${[["1级","4张",40],["2级","3张",30],["3级","2张",20],["4级","1张",10]].map(x=>`<div class="level-bar"><span>${x[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${x[3]}%"></div></div><span>${x[1]}</span></div>`).join("")}
        </div>
        <button class="start-button" id="actionButton">开始对战</button>
      </aside>
    </section>`;
  renderHand();
  bindArena();
}

function renderHand() {
  const hand = document.getElementById("hand");
  if(!hand) return;
  hand.innerHTML = state.hand.map(card=>`
    <button class="card ${card.cost > state.energy ? "unaffordable":""} ${state.selected?.uid===card.uid?"selected":""}" data-uid="${card.uid}" data-type="${card.type}">
      <span class="card-cost">${card.cost}</span><div class="card-art">${card.type==="防御塔"?"塔":card.type==="进攻"?"兵":"✦"}</div>
      <div class="card-name">${card.name}</div><div class="card-level">${card.level}级 · ${card.type}</div>
    </button>`).join("");
  hand.querySelectorAll(".card").forEach(el=>el.onclick=()=>{
    const card=state.hand.find(c=>c.uid===Number(el.dataset.uid));
    if(card.cost>state.energy)return;
    state.selected=state.selected?.uid===card.uid?null:card;
    renderHand();
  });
  document.getElementById("energy").textContent=state.energy;
}

function bindArena(){
  document.querySelectorAll(".tower-slot").forEach(slot=>{
    slot.onclick=()=>{
      if(!state.selected)return;
      const card=state.selected;
      if(card.type==="防御塔"){
        if(slot.dataset.side==="right")return;
        if(slot.classList.contains("occupied"))return;
        playCard(card,()=>{slot.classList.add("occupied");slot.innerHTML=`<div class="tower">${card.name.slice(0,2)}</div>`;});
      }else if(card.type==="法术"){
        castSpell(card,slot);
      }else{
        summonUnit(card,"left");
      }
    };
  });
  document.getElementById("actionButton").onclick=()=>{
    state.running=!state.running;
    document.getElementById("actionButton").textContent=state.running?"暂停对战":"继续对战";
  };
  startLoops();
}

function playCard(card,success){
  if(card.cost>state.energy)return;
  state.energy-=card.cost;
  state.hand=state.hand.filter(c=>c.uid!==card.uid);
  success();
  state.selected=null;
  renderHand();
  setTimeout(()=>drawCard(),300);
}

function drawCard(){
  if(state.hand.length>=4)return;
  const candidates=cards.filter(c=>["木制箭塔","小型火球","新兵步兵","寒冰小塔","碎石炮台","轻骑兵","治疗光波","钢铁箭塔"].includes(c.name));
  const card={...candidates[Math.floor(Math.random()*candidates.length)],uid:Date.now()};
  state.hand.push(card);
  renderHand();
}

function summonUnit(card,side){
  playCard(card,()=>{
    const unit=document.createElement("div");
    unit.className=`unit player ${card.name.includes("龙")?"飞行":""}`;
    unit.innerHTML="<span>"+card.name.slice(0,1)+"</span>";
    unit.style.left="110px";unit.style.top=`${210+Math.round(Math.random()*60-30)}px`;
    unit.dataset.hp=String(card.level*220);
    unit.dataset.side=side;
    document.getElementById("arena").appendChild(unit);
    state.units.push(unit);
  });
}

function castSpell(card,slot){
  playCard(card,()=>{
    const rect=document.getElementById("arena").getBoundingClientRect();
    const effect=document.createElement("div");
    effect.className="effect";
    effect.style.cssText=`width:64px;height:64px;left:${slot.offsetLeft+20}px;top:${slot.offsetTop+20}px;background:rgba(156,126,220,.45);box-shadow:0 0 24px #9c7edc`;
    document.getElementById("arena").appendChild(effect);
    setTimeout(()=>effect.remove(),600);
  });
}

let loopStarted=false;
function startLoops(){
  if(loopStarted)return;
  loopStarted=true;
  setInterval(()=>{
    if(!document.getElementById("arena"))return;
    if(state.running) {
      state.energy=Math.min(120,state.energy+1);
      state.units.forEach(unit=>{
        if(!unit.isConnected)return;
        const left=parseInt(unit.style.left)||110;
        if(left<610) unit.style.left=(left+2)+"px";
        else {
          unit.remove();
          const hp=document.getElementById("enemyHp");
          hp.textContent=Math.max(0,Number(hp.textContent)-30);
        }
      });
    }
    if(document.getElementById("energy"))document.getElementById("energy").textContent=state.energy;
  },500);
  setInterval(()=>{
    if(!document.getElementById("arena"))return;
    state.draw-=4;
    if(state.draw<=0){state.draw=100;if(document.getElementById("drawProgress"))drawCard();}
    const dp=document.getElementById("drawProgress");
    if(dp)dp.style.setProperty("--progress",state.draw+"%");
  },500);
}

function renderLibrary(){
  $app.innerHTML=`<section class="page-view"><div class="page-header"><div><h1>卡牌图鉴</h1><p>共 100 张卡牌 · 4 个等级 · 3 种类型</p></div><div class="filter-row"><button class="filter active" data-filter="全部">全部</button><button class="filter" data-filter="防御塔">防御塔</button><button class="filter" data-filter="进攻">进攻单位</button><button class="filter" data-filter="法术">法术</button></div></div><div class="card-grid" id="cardGrid"></div></section>`;
  const grid=document.getElementById("cardGrid");
  function draw(filter="全部"){
    grid.innerHTML=cards.filter(c=>filter==="全部"||c.type===filter).map(c=>`<article class="library-card" data-type="${c.type}"><div class="library-art"><span class="library-level">${c.level}</span><span class="library-cost">${c.cost}</span>${c.type==="防御塔"?"塔":c.type==="进攻"?"兵":"✦"}</div><h3>${c.name}</h3><p>${c.effect}</p></article>`).join("");
  }
  draw();
  document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");draw(b.dataset.filter)});
}

function renderDeck(){
  const selected=cards.slice(0,10);
  $app.innerHTML=`<section class="page-view"><div class="page-header"><div><h1>卡组编辑</h1><p>新手均衡卡组 · 10 / 10 张卡牌</p></div></div><div class="deck-view"><div class="deck-cards">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<div class="deck-slot filled"><div><div class="library-art" style="height:88px;width:100%;font-size:30px">${selected[i].type==="防御塔"?"塔":selected[i].type==="进攻"?"兵":"✦"}<span class="library-level">${selected[i].level}</span><span class="library-cost">${selected[i].cost}</span></div><h3 style="font-size:11px;margin:8px 0 0">${selected[i].name}</h3></div></div>`).join("")}</div><aside class="deck-sidebar"><h3>卡组构成</h3>${[["防御塔","防守核心",3],["进攻单位","主动进攻",4],["法术","辅助解场",3]].map(x=>`<div class="deck-stat"><span>${x[0]} · ${x[1]}</span><strong>${x[2]}</strong></div>`).join("")}<div style="height:14px"></div>${[["等级 1","4 / 4"],["等级 2","3 / 3"],["等级 3","2 / 2"],["等级 4","1 / 1"]].map(x=>`<div class="deck-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}<button class="start-button" onclick="setView('battle')">保存并对战</button></aside></div></section>`;
}

function renderCampaign(){
  $app.innerHTML=`<section class="page-view"><div class="page-header"><div><h1>符文战役</h1><p>守住每一道防线，解锁新的卡牌与碎片</p></div></div><div class="campaign-grid">${[
    ["第一章","新兵的试炼","在符文谷抵挡三波哥布林进攻，学会塔位与进攻单位的配合。","普通"],
    ["第二章","寒霜回廊","冰原部队突破了北方封锁，部署减速与控制卡牌守住核心。","困难"],
    ["第三章","深渊之门","前往世界边界对抗混沌军团，完成最终防线的守卫。","地狱"]
  ].map((c,i)=>`<article class="chapter"><span class="rune">${["Ⅰ","Ⅱ","Ⅲ"][i]}</span><small>${c[0]}</small><h2>${c[1]}</h2><p>${c[2]}</p><button>${i===0?"继续战役":c[3]+"难度"}</button></article>`).join("")}</div></section>`;
}

setView("battle");
