import '../styles/about.scss';
import '../styles/hint.scss';
import { initPageTransitions, playEnterTransition } from './transitions';
import { initProximityGrid } from './proximity-grid';
import { renderTools } from './tools-data';
import { renderProjects } from './projects-data';
import { renderArticles, initArticleRow } from './articles-data';
import { renderExperience } from './experience-data';
import { initExperienceTimeline } from './experience-timeline';
import { initMascot } from './mascot';

initPageTransitions();
playEnterTransition();

const experienceEl = document.getElementById('experienceTimeline');
renderExperience(experienceEl);
initExperienceTimeline(experienceEl);

renderArticles(document.getElementById('articlesList'));
initArticleRow(document.getElementById('articles'));

renderProjects(document.getElementById('projectsList'));

const stage = document.getElementById('proximityStage');
renderTools(stage);
initProximityGrid(stage);

initMascot(document.getElementById('pageMascot'), {
  directions: './mascots/prisha-directions.webp',
  reactions: './mascots/prisha-reactions.webp',
});
