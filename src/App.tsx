import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { projectEntries } from './projectEntries';
import { TrackerExample, WorkDiagram, SubscriptionDemo } from './WorkExamples';
const JapanMap = lazy(() => import('./JapanMap'));
const featured = [
  { name: 'StudySpot', kind: 'Web application', title: 'Find a study space before walking across campus.', description: 'A campus map with live noise and crowd reports from students. Search locations and filter by noise level.', tools: 'Vue 3 · Firebase · Leaflet', href: 'https://github.com/BT3103AppDev1/L1_Group_19' },
  { name: 'Employee development tracker', kind: 'Murata internship', title: 'From an employee submission to verified progress.', description: 'I taught myself Power Automate and built the workflow, permissions and employee progress app. HR kept using it after the handover.', tools: 'Power Automate · Power Apps · SharePoint', href: '/resume/' },
];

function WorkflowDemo() {
  const [verified, setVerified] = useState(false);
  return <div className="workflow-demo" data-verified={verified}>
    <div className="workflow-note">Illustrative workflow · fictional employee</div>
    <ol className="workflow-path">{[['Employee submits', 'Microsoft Forms'], ['Manager verifies', 'Power Automate'], ['Progress updates', 'Power Apps']].map(([step, tool]) => <li key={step}><span className="path-dot" aria-hidden="true" /><strong>{step}</strong><small>{tool}</small></li>)}</ol>
    <div className="workflow-person"><span>Alex Tan <small>{verified ? '2' : '1'} of 2 activities verified</small></span><strong>{verified ? '100%' : '50%'}</strong></div>
    <progress max={100} value={verified ? 100 : 50} aria-label="Example employee progress" />
    <button type="button" className="verify" onClick={() => setVerified(!verified)}>{verified ? 'Reset example' : 'Verify second activity'}<span aria-hidden="true">{verified ? '↺' : '→'}</span></button>
    <p className="workflow-status" role="status">{verified ? 'Manager verified. Progress updated automatically.' : 'Try the manager verification step.'}</p>
  </div>;
}

function WorkNotes() {
  return <details className="work-notes"><summary>Read my Murata notes <span aria-hidden="true">+</span></summary><div className="notes-content">
    <h3>I picked up Power Automate. Then built the whole workflow.</h3>
    <p>HR asked me to digitise progress tracking for a new employee development scheme. Employees could complete activities such as external courses or career conversations with their managers.</p>
    <p>I came across Power Automate and decided to give it a go because it connected with the Microsoft tools the company already used. I taught myself as I built.</p>
    <p>Getting the logic right was the hardest part. I built it brick by brick, like a puzzle. I also built a Power Apps app so employees could check their own progress.</p>
    <p>I worked through SharePoint permissions so managers could see their teams’ submissions and HR could see everyone’s. Before leaving, I documented the flow and showed HR how to use and maintain it.</p>
    <p>What I’m most proud of is that I learnt the tools myself, built the whole workflow, and HR kept using it after the handover.</p>
    <TrackerExample />
    <details className="supporting-note"><summary>Another piece of work: attendance reporting</summary><p>I combined 131 leave files and employee shift calendars in a Python pipeline for monthly Power BI reporting.</p><WorkDiagram project={0} /></details>
    <details className="supporting-note"><summary>At SPH Media: subscription analysis</summary><p>I analysed 58,000+ subscriptions in R and Tableau to help the B2B team understand buying patterns.</p><SubscriptionDemo /></details>
  </div></details>;
}

export default function Home() {
  const [project, setProject] = useState(0);
  const [mapOpen, setMapOpen] = useState(() => window.location.hash === '#japan');
  const projectButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const japan = useRef<HTMLDetailsElement>(null);
  const current = featured[project];
  useEffect(() => {
    const followHash = () => {
      if (window.location.hash === '#japan') {
        setMapOpen(true);
        if (japan.current) window.scrollTo({ top: japan.current.getBoundingClientRect().top + window.scrollY - 24, behavior: 'instant' });
      }
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="bench-page" id="top">
      <header className="bench-nav"><a href="#top" aria-label="Ethan Ong, home">Ethan Ong</a><span>Business Analytics / NUS</span><nav aria-label="Portfolio navigation"><a href="/resume/">Résumé ↗</a><a href="mailto:ethanong@u.nus.edu">Email ↗</a></nav></header>
      <main id="main" tabIndex={-1}>
        <section className="bench-intro" id="home" aria-labelledby="intro-title"><div><h1 id="intro-title">Data tools.<br />Useful applications.</h1><p>I’m Ethan. I build things for people to use, from HR workflows to a campus study map.</p></div><div className="bench-availability"><span>Next internship</span><strong>July–December 2027</strong><p>Full-time · NUS credit-bearing</p><a href="https://github.com/assistacat" target="_blank" rel="noopener noreferrer">Browse GitHub ↗</a></div></section>
        <div id="work" className="jump-anchor" /><section className="workbench" id="projects" aria-labelledby="bench-title">
          <aside className="bench-selector"><h2 id="bench-title">Open a project</h2><div role="group" aria-label="Choose featured project" onKeyDown={event => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            const next = (project + 1) % featured.length;
            setProject(next);
            projectButtons.current[next]?.focus();
          }}>{featured.map((item, index) => <button key={item.name} ref={element => { projectButtons.current[index] = element; }} type="button" className="bench-project" aria-pressed={project === index} aria-controls="artifact-panel" onClick={() => setProject(index)}><span className="selection-light" aria-hidden="true" /><span><strong>{item.name}</strong><small>{item.kind}</small></span><span aria-hidden="true">↗</span></button>)}</div><div className="bench-more"><a href="https://github.com/wk142003/rowlet-regression" target="_blank" rel="noopener noreferrer">Company peer comparisons ↗</a><span>Python · Streamlit · scikit-learn</span></div></aside>
          <div className="bench-artifact" id="artifact-panel" role="region" aria-label={current.name}>
            <div className="artifact-bar"><span>{current.name}</span><span>{project === 0 ? 'Running app screenshot' : 'Illustrative workflow'}</span></div>
            <div className="artifact-stage">{project === 0 ? <img className="real-screenshot" src="/studyspot.png" alt="StudySpot app: campus map with search, filters and study locations" fetchPriority="high" /> : <WorkflowDemo />}</div>
            <div className="artifact-description"><div><h3>{current.title}</h3><p>{current.description}</p><span className="project-tools">{current.tools}</span></div><a className="artifact-link" href={current.href} target={project === 0 ? '_blank' : undefined} rel={project === 0 ? 'noopener noreferrer' : undefined}>{project === 0 ? 'Open repository ↗' : 'Read experience ↗'}</a></div>
            {project === 1 && <WorkNotes />}
          </div>
        </section>
        <div className="bench-experience" id="experience"><strong>Experience</strong><span>Yanmar Asia</span><span>Murata</span><span>TÜV SÜD</span><span>SPH Media</span><span>NUS Computing</span><a href="/resume/">Roles &amp; dates ↗</a></div>
        <details className="more-projects"><summary>More projects <span aria-hidden="true">+</span></summary><div className="more-project-list">{projectEntries.filter(item => item.name !== 'StudySpot').map(item => <article key={item.name}><h3>{item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name} ↗</a> : item.name}</h3><p>{item.description}</p><span>{item.skills}</span></article>)}</div></details>
        <section className="personal-corner" id="about" aria-label="Outside work"><div className="personal-intro"><img src="/ethan-ong.jpg" alt="Ethan on a rocky coastline" loading="lazy" /><div><h2>Outside work</h2><p>I minor in Japanese Language Studies. I enjoy planning trips, watching anime, and making room for music.</p></div></div><div className="personal-links">
          <details id="japan" ref={japan} open={mapOpen} onToggle={event => setMapOpen(event.currentTarget.open)}><summary>Japan <span aria-hidden="true">↗</span></summary>{mapOpen && <div className="personal-detail"><Suspense fallback={<p role="status">Loading the Japan map…</p>}><JapanMap sectionId="japan-atlas" /></Suspense></div>}</details>
          <details><summary>Music <span aria-hidden="true">↗</span></summary><div className="music-note"><p>A listening shelf is next. My Spotify connection is still being set up.</p></div></details>
        </div></section>
      </main>
      <footer id="contact"><span>Ethan Ong · Singapore</span><div><a href="https://www.linkedin.com/in/ethanjohnong" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/assistacat" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="mailto:ethanong@u.nus.edu">Email ↗</a></div></footer>
    </div>
  </>;
}
