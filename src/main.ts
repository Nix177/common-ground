import './style.css'
import { MicroKanban } from './MicroKanban'
import blueprint from './ProjectBlueprint.json'
import { BlueprintView } from './components/BlueprintView'
import { KanbanBoard } from './components/KanbanBoard'
import { MatcherSimulator } from './components/MatcherSimulator'
import { ActivityFeed } from './components/ActivityFeed'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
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
`

// 1. Initialize & Render Blueprint
const blueprintView = new BlueprintView('blueprint-content', blueprint);
blueprintView.render();

// 2. Initialize & Render Kanban
const kanban = new MicroKanban();
// Initial Data
// Initial Data
kanban.addTask({ id: 1, title: 'Valider les statuts asso', assignee: 'Marie C.' }, 'done');
kanban.addTask({ id: 2, title: 'Achat terreau (200L)', assignee: 'Thomas B.' }, 'done');
kanban.addTask({ id: 3, title: 'Design des plans des bacs', assignee: 'Lucas V.' }, 'inProgress');
kanban.addTask({ id: 4, title: 'Contacter la Mairie (permis)', assignee: 'Sarah L.' }, 'inProgress');
kanban.addTask({ id: 5, title: 'Récupérer palettes bois', assignee: 'Marc D.' }, 'nextUp');
kanban.addTask({ id: 6, title: 'Créer page Instagram', assignee: 'Elise' }, 'nextUp');
kanban.addTask({ id: 7, title: 'Budget prévisionnel Q2', assignee: 'Karim' }, 'nextUp');
kanban.addTask({ id: 8, title: 'Organiser apéro lancement', assignee: undefined }, 'nextUp');

// Record only the column of each known example task, never user HTML.
const storageKey = 'common-ground:board:v1';
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  for(const [from,tasks] of Object.entries(kanban.getBoard())){
    for(const task of [...tasks]){
      const to = saved[task.id];
      if(to !== from && ['nextUp','inProgress','done'].includes(to))
        kanban.moveTask(task, from as 'nextUp'|'inProgress'|'done', to);
    }
  }
} catch { /* Storage is optional in embedded previews. */ }

function reportProgress(){
  const board=kanban.getBoard();
  const total=board.done.length+board.nextUp.length+board.inProgress.length;
  const current=board.inProgress[0] || board.nextUp[0];
  const progress=document.createElement('progress');
  progress.max=total || 1;
  progress.value=board.done.length;
  progress.setAttribute('aria-label','Tâches terminées');
  const next=document.createElement('p');
  next.textContent=current ? 'Prochaine action · '+current.title+' — '+(current.assignee||'À attribuer') : 'Toutes les tâches sont terminées.';
  document.getElementById('project-progress')!.replaceChildren(progress, ' '+board.done.length+' / '+total+' terminées',next);
}
reportProgress();
const kanbanBoard = new KanbanBoard('kanban-board', kanban, () => {
  const positions:Record<string,string>={};
  for(const [column,tasks] of Object.entries(kanban.getBoard()))
    for(const task of tasks) positions[task.id]=column;
  try { localStorage.setItem(storageKey, JSON.stringify(positions)); } catch {}
  reportProgress();
  kanbanBoard.render();
});
kanbanBoard.render();

// 3. Initialize & Render Matcher Simulator
const matcherSim = new MatcherSimulator('matcher-container');
matcherSim.render();

// 4. Initialize & Render Activity Feed
const activityFeed = new ActivityFeed('activity-feed');
activityFeed.render();
