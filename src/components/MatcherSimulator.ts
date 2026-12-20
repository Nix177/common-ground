import { AvailabilityMatcher, type User, type Task } from '../AvailabilityMatcher';

const missions = [
  {id:'Bois et palettes', requiredSkills:['Transport','Bricolage'],requiredHours:[0,1]},
  {id:'Plantation des bacs', requiredSkills:['Jardinage'],requiredHours:[2,3]},
  {id:'Budget du jardin', requiredSkills:['Gestion','Finance'],requiredHours:[4]}
];
const skills = ['Jardinage','Transport','Bricolage','Gestion','Finance'];
const hours = ['Sam. 8–9 h','Sam. 9–10 h','Sam. 14–15 h','Sam. 15–16 h','Dim. 10–11 h'];
const storeKey='common-ground.garden.schedule.v1';

export class MatcherSimulator {
  private containerId:string;
  constructor(containerId:string){this.containerId=containerId}

  render() {
    const root=document.getElementById(this.containerId);
    if(!root)return;
    let initial=['s0','t2'];
    try {
      const saved=JSON.parse(localStorage.getItem(storeKey) || 'null');
      if(Array.isArray(saved))initial=saved;
    } catch { /* Storage may be disabled. */ }
    const inputs=(items:string[],prefix:string)=>items.map((name,i)=>{
      const id=prefix+i;
      return `<label class="skill-checkbox"><input type="checkbox" value="${id}" ${initial.includes(id)?'checked':''}>${name}</label>`;
    }).join('');
    root.innerHTML=`<p>Quand peux-tu aider au jardin collectif ? Coche tes compétences et tes horaires pour comparer trois missions.</p>
      <div class="matcher-layout">
        <div><fieldset><legend>Je peux aider en…</legend>${inputs(skills,'s')}</fieldset>
        <fieldset><legend>Je suis libre</legend>${inputs(hours,'t')}</fieldset></div>
        <div><div id="mission-results" aria-live="polite" aria-atomic="true"></div>
        <p class="match-note">60 % pour les compétences requises et 40 % pour les heures couvertes. Les missions avec un créneau commun passent en premier.</p>
        <p class="match-note" id="match-storage"></p></div>
      </div>`;
    const matcher=new AvailabilityMatcher();
    const renderResults=()=>{
      const ids=Array.from(root.querySelectorAll<HTMLInputElement>('input:checked'),input=>input.value);
      const volunteer:User={id:'local',skills:skills.filter((_,i)=>ids.includes('s'+i)),availability:hours.map((_,i)=>i).filter(i=>ids.includes('t'+i))};
      const scored=missions.map((job:Task)=>{
        const common=job.requiredHours.filter(i=>volunteer.availability.includes(i));
        const missing=job.requiredSkills.filter(s=>!volunteer.skills.includes(s));
        return {job,common,missing,score:Math.round(100*matcher.calculateScore(volunteer,job))};
      }).sort((a,b)=>Number(!!b.common.length)-Number(!!a.common.length)||b.score-a.score);
      root.querySelector('#mission-results')!.innerHTML=scored.map(({job,common,missing,score})=>
        `<article><strong>${job.id} · ${score} %</strong>
        <p>${common.length ? 'En commun · '+common.map(i=>hours[i]).join(', ') : 'Aucun créneau commun'}</p>
        ${job.requiredHours.length>common.length?'<p>À couvrir · '+job.requiredHours.filter(i=>!common.includes(i)).map(i=>hours[i]).join(', ')+'</p>':''}
        <p>${missing.length?'Renfort · '+missing.join(', '):'Toutes les compétences sont couvertes'}</p></article>`
      ).join('');
      return ids;
    };
    const info=root.querySelector('#match-storage')!;
    info.textContent='Simulation personnelle. Les choix restent sur cet appareil.';
    root.addEventListener('change',()=>{
      const ids=renderResults();
      try{localStorage.setItem(storeKey,JSON.stringify(ids))}
      catch{info.textContent='Stockage indisponible. Les choix restent dans cette page.'}
    });
    renderResults();
  }
}
