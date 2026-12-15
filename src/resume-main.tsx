import React from 'react';
import ReactDOM from 'react-dom/client';
import './resume-base.css';
import './resume.css';

const roles = [
  { company: 'Yanmar Asia', role: 'Business Process Automation Intern', date: 'Nov 2026 – Feb 2027', points: [
    'Built a Microsoft Power Platform workflow for contract intake, review and signing, with centralised files, notifications and status updates.',
    'Created a Power Apps dashboard for General Administration to request missing information, review department replies, route agreements to legal counsel and prepare signing packages for the Managing Director.',
  ] },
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

const projects = [
  { name: 'StudySpot', tools: 'Vue 3 · Firebase Firestore · Leaflet', description: 'A campus map with real-time student reports on noise and crowd levels, plus search and filters for finding study spaces.', href: 'https://github.com/BT3103AppDev1/L1_Group_19' },
  { name: 'Company intelligence & peer benchmarking', tools: 'Python · Streamlit · scikit-learn · Plotly', description: 'Cleans company data, groups similar businesses with K-means, and compares peers through PCA views and radar charts.', href: 'https://github.com/wk142003/rowlet-regression' },
  { name: 'FreddyFazbytes', tools: 'Python · LLM prompt engineering · Model evaluation', description: 'A Google Maps review moderation pipeline with data cleaning, prompt experiments and evaluation against labelled reviews.', href: 'https://github.com/assistacat/FreddyFazbytes' },
];

function Resume() {
  return <>
    <a className="skip" href="#resume-content">Skip to résumé</a>
    <div className="field resume-page">
      <header className="sidebar"><a className="wordmark" href="/" aria-label="Ethan Ong, portfolio home">ethan ong<span className="wordmark-dot" /></a><nav aria-label="Page navigation"><a href="/">Back to portfolio</a><a href="/#projects">Projects</a><a href="/resume/" aria-current="page">Résumé</a></nav></header>
      <main id="resume-content" tabIndex={-1}>
        <div className="resume-heading"><div><h1>Ethan Ong</h1><p>Business Analytics · National University of Singapore</p><p className="resume-availability">Available full-time July–December 2027 for a NUS credit-bearing internship.</p></div><div className="resume-contact"><a href="mailto:ethanong@u.nus.edu">ethanong@u.nus.edu</a><a href="https://www.linkedin.com/in/ethanjohnong" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/assistacat" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>
        <div className="resume-columns">
          <div className="resume-main-column"><section className="resume-experience" aria-labelledby="resume-experience-title"><h2 id="resume-experience-title">Experience</h2>{roles.map(item => <article className="resume-role" key={item.company}><div className="resume-role-heading"><h3>{item.company}</h3><span>{item.date}</span></div><p className="resume-role-name">{item.role}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</section>
          <section className="resume-projects" id="resume-projects" aria-labelledby="resume-projects-title"><h2 id="resume-projects-title">Selected projects</h2>{projects.map(project => <article className="resume-project" key={project.name}><h3><a href={project.href} target="_blank" rel="noopener noreferrer">{project.name} <span aria-hidden="true">↗</span></a></h3><p>{project.description}</p><p className="resume-project-tools">{project.tools}</p></article>)}<a className="resume-all-projects" href="https://github.com/assistacat" target="_blank" rel="noopener noreferrer">More on GitHub ↗</a></section></div>
          <aside className="resume-facts">
            <section aria-labelledby="education-title"><h2 id="education-title">Education</h2><h3>National University of Singapore</h3><p>BSc in Business Analytics</p><p>Minor in Japanese Language Studies</p><p>GPA: 4.14 / 5.00</p><p className="resume-muted">Aug 2024 – Present<br />Expected graduation: May 2028</p></section>
            <section aria-labelledby="skills-title"><h2 id="skills-title">Technical skills</h2><dl><dt>Programming</dt><dd>Python, R, Java, MATLAB</dd><dt>Data &amp; visualisation</dt><dd>SQL, Power BI, Tableau, Excel</dd><dt>Automation &amp; apps</dt><dd>Power Automate, Power Apps, Microsoft Forms, SharePoint</dd><dt>Project technologies</dt><dd>Vue 3, Firebase Firestore, Leaflet, Streamlit, scikit-learn, Plotly</dd></dl></section>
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
