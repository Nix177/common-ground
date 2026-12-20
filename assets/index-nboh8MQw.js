(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=t(n);fetch(n.href,o)}})();class S{columns;constructor(){this.columns={nextUp:[],inProgress:[],done:[]}}addTask(e,t="nextUp"){this.columns[t]&&this.columns[t].push(e)}moveTask(e,t,s){if(!this.columns[t]||!this.columns[s])return;const n=this.columns[t].indexOf(e);n>-1&&(this.columns[t].splice(n,1),this.columns[s].push(e))}getBoard(){return this.columns}}const $="potager-urbain-bercy",j="Notre objectif est de transformer le toit du gymnase de Bercy en un écosystème nourricier de 500m². Nous voulons prouver que la ville peut produire une partie de son alimentation tout en recréant du lien social. Ce n'est pas juste du jardinage, c'est un acte de résilience climatique et de convivialité de quartier.",q={duration_months:6,intensity:"medium",milestones:["Obtention du permis A.T. (Occupation Temporaire)","Construction des bacs de culture (40 unités)","Atelier Semis & Plantation Avril","Premier Festival des Récoltes"]},B=[{role:"Chef de Projet",status:"filled",skills:["gestion","leadership"]},{role:"Expert Permaculture",status:"filled",skills:["jardinage","biologie"]},{role:"Logistique (Camionnette)",status:"open",skills:["transport","permis_b"]},{role:"Comptable / Trésorier",status:"open",skills:["finance","excel"]},{role:"Community Manager",status:"open",skills:["communication","réseaux_sociaux"]},{role:"Bricoleurs (Construction Bacs)",status:"open",skills:["bricolage","outillage"]}],I="sociocracy_lite",L={project_id:$,mission:j,moral_contract:q,stack_requirements:B,governance:I};class w{constructor(e,t){this.containerId=e,this.data=t}render(){const e=document.getElementById(this.containerId);if(!e)return;const t=[{name:"Sarah L.",color:"#f472b6"},{name:"Marc D.",color:"#60a5fa"}];e.innerHTML=`
      <div class="blueprint-header" style="margin-bottom: 2rem;">
        <p style="font-size: 1.1rem; opacity: 0.8; margin-bottom: 1rem;">${this.data.mission}</p>
        <div class="meta-tags" style="display: flex; gap: 1rem; font-size: 0.9rem;">
             <span style="background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: 20px;">📅 ${this.data.moral_contract.duration_months} mois</span>
             <span style="background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: 20px;">🔥 Intensité: ${this.data.moral_contract.intensity}</span>
        </div>
      </div>

      <h3>Besoins du projet</h3>
      <div class="blueprint-grid">
        ${this.data.stack_requirements.map(s=>this.createReqCard(s)).join("")}
      </div>

      <div class="contributors-section" style="margin-top: 2rem; border-top: 1px solid var(--surface-border); padding-top: 1rem;">
        <small style="text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted);">Membres actifs</small>
        <div class="avatars" style="display: flex; margin-top: 0.5rem; gap: -10px;">
            ${t.map(s=>`
                <div title="${s.name}" style="
                    width: 32px; height: 32px; 
                    background: ${s.color}; 
                    border-radius: 50%; 
                    display: flex; align-items: center; justify-content: center; 
                    font-size: 0.8rem; font-weight: bold; 
                    border: 2px solid var(--bg-gradient-start);
                    margin-right: -8px;
                    cursor: help;
                ">${s.name[0]}</div>
            `).join("")}
            <div style="
                width: 32px; height: 32px; 
                background: #334155; 
                border-radius: 50%; 
                display: flex; align-items: center; justify-content: center; 
                font-size: 0.7rem; 
                border: 2px solid var(--bg-gradient-start);
                margin-right: -8px;
            ">+5</div>
        </div>
      </div>
    `}createReqCard(e){const t=e.status==="open",s=t?"open":"filled",n=t?"Recherche":"Pourvu";return`
      <div class="req-card ${s}">
        <div>
          <div style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.25rem;">${e.role}</div>
          <div style="font-size: 0.85rem; opacity: 0.7;">
            ${e.skills.join(" • ")}
          </div>
        </div>
        <div class="status-badge ${s}">
          ${n}
        </div>
      </div>
    `}}class C{constructor(e,t,s){this.containerId=e,this.kanban=t,this.onTaskMove=s}render(){const e=document.getElementById(this.containerId);if(!e)return;e.innerHTML="";const t=this.kanban.getBoard();["nextUp","inProgress","done"].forEach(n=>{const o=t[n]||[],c=document.createElement("div");c.className=`kanban-column col-${n}`;const d=document.createElement("h3");d.innerHTML=`${{nextUp:"À faire",inProgress:"En cours",done:"Terminé"}[n]} <span style="opacity:0.4; font-size:0.8em; margin-left:8px;">${o.length}</span>`,c.appendChild(d),o.forEach(l=>{const m=document.createElement("div");m.className="task-card";const r=l.assignee?`hsl(${l.assignee.length*40}, 70%, 60%)`:"#cbd5e1",a=l.assignee?l.assignee.substring(0,2).toUpperCase():"??";m.innerHTML=`
            <div class="task-header">
                <strong>${l.title}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 1rem;">
                <div title="Assignee: ${l.assignee}" style="
                    width: 24px; height: 24px; 
                    background: ${r}; 
                    border-radius: 50%; 
                    color: white;
                    font-size: 10px; 
                    display: flex; align-items: center; justify-content: center;
                    font-weight: bold;
                ">${a}</div>
                
                <div class="task-actions">
                    ${this.createMoveButtons(n)}
                </div>
            </div>
        `;const g=m.querySelector(".btn-prev"),p=m.querySelector(".btn-next");g&&g.addEventListener("click",()=>{this.moveTask(l,n,"prev")}),p&&p.addEventListener("click",()=>{this.moveTask(l,n,"next")}),c.appendChild(m)}),e.appendChild(c)})}createMoveButtons(e){let t="";return(e==="inProgress"||e==="done")&&(t+='<button class="btn-prev" aria-label="Reculer la tâche" title="Colonne précédente">←</button>'),(e==="nextUp"||e==="inProgress")&&(t+='<button class="btn-next" aria-label="Avancer la tâche" title="Colonne suivante">→</button>'),t}moveTask(e,t,s){const n=["nextUp","inProgress","done"];let c=n.indexOf(t);s==="next"?c++:c--,c>=0&&c<n.length&&(this.kanban.moveTask(e,t,n[c]),this.onTaskMove())}}function f(i,e){const t=[...new Set(e)];return t.length?t.filter(s=>i.includes(s)).length/t.length:0}class P{calculateScore(e,t){const s=f(e.skills,t.requiredSkills),n=f(e.availability,t.requiredHours);return t.requiredHours.length?t.requiredSkills.length?.6*s+.4*n:n:s}}const M=[{id:"Bois et palettes",requiredSkills:["Transport","Bricolage"],requiredHours:[0,1]},{id:"Plantation des bacs",requiredSkills:["Jardinage"],requiredHours:[2,3]},{id:"Budget du jardin",requiredSkills:["Gestion","Finance"],requiredHours:[4]}],b=["Jardinage","Transport","Bricolage","Gestion","Finance"],v=["Sam. 8–9 h","Sam. 9–10 h","Sam. 14–15 h","Sam. 15–16 h","Dim. 10–11 h"],y="common-ground.garden.schedule.v1";class A{containerId;constructor(e){this.containerId=e}render(){const e=document.getElementById(this.containerId);if(!e)return;let t=["s0","t2"];try{const d=JSON.parse(localStorage.getItem(y)||"null");Array.isArray(d)&&(t=d)}catch{}const s=(d,l)=>d.map((m,r)=>{const a=l+r;return`<label class="skill-checkbox"><input type="checkbox" value="${a}" ${t.includes(a)?"checked":""}>${m}</label>`}).join("");e.innerHTML=`<p>Quand peux-tu aider au jardin collectif ? Coche tes compétences et tes horaires pour comparer trois missions.</p>
      <div class="matcher-layout">
        <div><fieldset><legend>Je peux aider en…</legend>${s(b,"s")}</fieldset>
        <fieldset><legend>Je suis libre</legend>${s(v,"t")}</fieldset></div>
        <div><div id="mission-results" aria-live="polite" aria-atomic="true"></div>
        <p class="match-note">60 % pour les compétences requises et 40 % pour les heures couvertes. Les missions avec un créneau commun passent en premier.</p>
        <p class="match-note" id="match-storage"></p></div>
      </div>`;const n=new P,o=()=>{const d=Array.from(e.querySelectorAll("input:checked"),r=>r.value),l={id:"local",skills:b.filter((r,a)=>d.includes("s"+a)),availability:v.map((r,a)=>a).filter(r=>d.includes("t"+r))},m=M.map(r=>{const a=r.requiredHours.filter(p=>l.availability.includes(p)),g=r.requiredSkills.filter(p=>!l.skills.includes(p));return{job:r,common:a,missing:g,score:Math.round(100*n.calculateScore(l,r))}}).sort((r,a)=>+!!a.common.length-+!!r.common.length||a.score-r.score);return e.querySelector("#mission-results").innerHTML=m.map(({job:r,common:a,missing:g,score:p})=>`<article><strong>${r.id} · ${p} %</strong>
        <p>${a.length?"En commun · "+a.map(h=>v[h]).join(", "):"Aucun créneau commun"}</p>
        ${r.requiredHours.length>a.length?"<p>À couvrir · "+r.requiredHours.filter(h=>!a.includes(h)).map(h=>v[h]).join(", ")+"</p>":""}
        <p>${g.length?"Renfort · "+g.join(", "):"Toutes les compétences sont couvertes"}</p></article>`).join(""),d},c=e.querySelector("#match-storage");c.textContent="Simulation personnelle. Les choix restent sur cet appareil.",e.addEventListener("change",()=>{const d=o();try{localStorage.setItem(y,JSON.stringify(d))}catch{c.textContent="Stockage indisponible. Les choix restent dans cette page."}}),o()}}class E{constructor(e){this.containerId=e}render(){const e=document.getElementById(this.containerId);if(!e)return;const t=[{user:"Marie C.",action:"a rejoint le projet",time:"À l'instant",type:"join"},{user:"Thomas B.",action:'a terminé "Achat terreau"',time:"Il y a 2h",type:"task"},{user:"Lucas V.",action:"a partagé un fichier",time:"Il y a 4h",type:"file"},{user:"Sarah L.",action:'a commenté sur "Permis"',time:"Il y a 5h",type:"comment"},{user:"Système",action:'Nouvelle étape "Semis" débloquée',time:"Hier",type:"milestone"}];e.innerHTML=`
            <div style="margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between;">
                <h3 style="margin: 0; font-size: 1rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted);">Activité Récente</h3>
                <span style="width: 8px; height: 8px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 8px #22c55e;"></span>
            </div>
            <div class="activity-list" style="display: flex; flex-direction: column; gap: 1rem;">
                ${t.map(s=>this.createActivityItem(s)).join("")}
            </div>
        `}createActivityItem(e){return`
            <div class="activity-item" style="display: flex; gap: 0.75rem; align-items: flex-start; padding: 0.5rem; border-radius: 8px; transition: background 0.2s;">
                <div class="activity-icon" style="
                    width: 32px; height: 32px; 
                    background: rgba(255,255,255,0.05); 
                    border-radius: 50%; 
                    display: flex; align-items: center; justify-content: center;
                    font-size: 0.9rem;
                    color: ${this.getIconColor(e.type)};
                ">
                    ${this.getIcon(e.type)}
                </div>
                <div class="activity-content" style="flex: 1;">
                    <p style="margin: 0; font-size: 0.9rem;">
                        <strong style="color: #f1f5f9;">${e.user}</strong> ${e.action}
                    </p>
                    <small style="color: var(--text-muted); font-size: 0.75rem;">${e.time}</small>
                </div>
            </div>
        `}getIcon(e){switch(e){case"join":return"👋";case"task":return"✅";case"file":return"📂";case"comment":return"💬";case"milestone":return"🏆";default:return"•"}}getIconColor(e){switch(e){case"join":return"#f472b6";case"task":return"#4ade80";case"milestone":return"#fbbf24";default:return"#94a3b8"}}}document.querySelector("#app").innerHTML=`
  <header>
    <h1>Common Ground</h1>
    <p class="subtitle">Le GitHub des Passions</p>
    <nav id="project-nav" aria-label="Accès rapide">
      <a href="#blueprint-section">Projet</a><a href="#kanban-section">Tâches</a>
      <a href="#matcher-container">Disponibilités</a><a href="#activity-feed">Activité</a>
    </nav>
  </header>
  
  <main>
    <section id="blueprint-section">
      <div class="card">
        <h2>Le jardin partagé</h2>
        <div id="blueprint-content"></div>
      </div>
    </section>

    <section id="kanban-section">
      <div class="card" style="background: transparent; border: none; box-shadow: none; padding: 0;">
        <h2 style="padding-left: 0; border: none;">Tableau des tâches</h2>
        <div id="project-progress" role="status"></div>
        <div id="kanban-board" class="kanban-board">
          <!-- Components will be injected here -->
        </div>
      </div>
    </section>

    <section id="matcher-section">
      <div class="card">
        <h2>Trouver ma mission</h2>
        <div id="matcher-container">
          <!-- Components will be injected here -->
        </div>
      </div>
    </section>

    <section id="activity-section">
        <div class="card">
           <div id="activity-feed"></div>
        </div>
    </section>
  </main>
    
  <footer style="text-align: center; margin-top: 4rem; opacity: 0.5; font-size: 0.8rem;">
    <p>&copy; 2024 Common Ground. Built for the future.</p>
  </footer>
`;const O=new w("blueprint-content",L);O.render();const u=new S;u.addTask({id:1,title:"Valider les statuts asso",assignee:"Marie C."},"done");u.addTask({id:2,title:"Achat terreau (200L)",assignee:"Thomas B."},"done");u.addTask({id:3,title:"Design des plans des bacs",assignee:"Lucas V."},"inProgress");u.addTask({id:4,title:"Contacter la Mairie (permis)",assignee:"Sarah L."},"inProgress");u.addTask({id:5,title:"Récupérer palettes bois",assignee:"Marc D."},"nextUp");u.addTask({id:6,title:"Créer page Instagram",assignee:"Elise"},"nextUp");u.addTask({id:7,title:"Budget prévisionnel Q2",assignee:"Karim"},"nextUp");u.addTask({id:8,title:"Organiser apéro lancement",assignee:void 0},"nextUp");const x="common-ground:board:v1";try{const i=JSON.parse(localStorage.getItem(x)||"{}");for(const[e,t]of Object.entries(u.getBoard()))for(const s of[...t]){const n=i[s.id];n!==e&&["nextUp","inProgress","done"].includes(n)&&u.moveTask(s,e,n)}}catch{}function k(){const i=u.getBoard(),e=i.done.length+i.nextUp.length+i.inProgress.length,t=i.inProgress[0]||i.nextUp[0],s=document.createElement("progress");s.max=e||1,s.value=i.done.length,s.setAttribute("aria-label","Tâches terminées");const n=document.createElement("p");n.textContent=t?"Prochaine action · "+t.title+" — "+(t.assignee||"À attribuer"):"Toutes les tâches sont terminées.",document.getElementById("project-progress").replaceChildren(s," "+i.done.length+" / "+e+" terminées",n)}k();const T=new C("kanban-board",u,()=>{const i={};for(const[e,t]of Object.entries(u.getBoard()))for(const s of t)i[s.id]=e;try{localStorage.setItem(x,JSON.stringify(i))}catch{}k(),T.render()});T.render();const H=new A("matcher-container");H.render();const N=new E("activity-feed");N.render();
