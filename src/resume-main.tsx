import React from 'react';
import ReactDOM from 'react-dom/client';
import './resume-base.css';
import './resume.css';

const roles = [
  { company: 'Murata Electronics Singapore', role: 'HR Data Analytics Intern', date: 'May – Aug 2026', points: [
    'Built an employee development and coaching system for 2,000+ employees using Microsoft Forms, Power Automate, SharePoint and Power Apps.',
    'Built a Python attendance pipeline combining 131 leave files, 86,000+ records and employee shift calendars for monthly Power BI reporting.',
    'Developed 2 new Power BI dashboard pages and enhanced 8 existing pages covering workforce planning, demographics, turnover, attendance and engagement.',
  ] },
  { company: 'TÜV SÜD', role: 'Global Marketing Intern', date: 'Jan – Apr 2026', points: [
    'Analysed global event performance using lead generation, conversion and engagement metrics to evaluate ROI and identify improvements.',
    'Researched potential events using attendance trends and strategic indicators to assess their fit with business objectives.',
  ] },
  { company: 'NUS Computing', role: 'BT2102 Data Management and Visualisation Teaching Assistant', date: 'Aug 2025 – Apr 2026', points: [
    'Evaluated SQL examination scripts and database schema assignments, with feedback on accuracy and functionality.',
    'Assessed final visualisation projects for analytical depth, clarity and data storytelling.',
  ] },
  { company: 'SPH Media', role: 'B2B Marketing Analytics Intern', date: 'May – Aug 2025', points: [
    'Analysed 58,000+ corporate subscription records in R and Tableau to inform publication discount pricing.',
    'Structured sales data for 300+ schools using customer tiering to support forecasting and campaign targeting.',
  ] },
];

function Resume() {
  return <>
    <a className="skip" href="#resume-content">Skip to résumé</a>
    <div className="field resume-page">
      <header className="sidebar"><a className="wordmark" href="/" aria-label="Ethan Ong, portfolio home">ethan ong<span className="wordmark-dot" /></a><nav aria-label="Page navigation"><a href="/">Back to portfolio</a><a href="/#projects">Projects</a><a href="/resume/" aria-current="page">Résumé</a></nav></header>
      <main id="resume-content" tabIndex={-1}>
        <div className="resume-heading"><div><h1>Ethan Ong</h1><p>Business Analytics · National University of Singapore</p></div><div className="resume-contact"><a href="mailto:ethanong@u.nus.edu">ethanong@u.nus.edu</a><a href="https://www.linkedin.com/in/ethanjohnong" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/assistacat" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>
        <div className="resume-columns">
          <section className="resume-experience" aria-labelledby="resume-experience-title"><h2 id="resume-experience-title">Experience</h2>{roles.map(item => <article className="resume-role" key={item.company}><div className="resume-role-heading"><h3>{item.company}</h3><span>{item.date}</span></div><p className="resume-role-name">{item.role}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</section>
          <aside className="resume-facts">
            <section aria-labelledby="education-title"><h2 id="education-title">Education</h2><h3>National University of Singapore</h3><p>BSc in Business Analytics</p><p>Minor in Japanese Language Studies</p><p className="resume-muted">Aug 2024 – Present</p></section>
            <section aria-labelledby="skills-title"><h2 id="skills-title">Technical skills</h2><dl><dt>Programming</dt><dd>Python, R, Java, MATLAB</dd><dt>Data &amp; visualisation</dt><dd>SQL, Power BI, Tableau, Excel</dd><dt>Automation &amp; apps</dt><dd>Power Automate, Power Apps, Microsoft Forms, SharePoint</dd></dl></section>
            <section aria-labelledby="coursework-title"><h2 id="coursework-title">Selected coursework</h2><p>Mining Web Data · Econometric Modelling · Data-Driven Marketing · Data Management &amp; Visualisation · Application Systems Development</p></section>
            <section aria-labelledby="competitions-title"><h2 id="competitions-title">Competitions</h2><p>NUS Datathon 2025 &amp; 2026<br />TikTok TechJam 2025</p></section>
          </aside>
        </div>
        <footer><a href="/">Back to my journal ↗</a><a href="/#projects">Explore my projects ↗</a></footer>
      </main>
    </div>
  </>;
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Resume /></React.StrictMode>);
