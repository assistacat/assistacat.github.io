import { useState } from 'react';
const internshipSteps = [
  [
    ['Combine records', '131 leave files and employee shift calendars brought into one Python pipeline.'],
    ['Calculate attendance', 'Calculated monthly attendance ratios from leave and scheduled shifts.'],
    ['Prepare reporting', 'Prepared monthly figures for HR reporting in Power BI.'],
  ],
  [
    ['Submit', 'Employees record activities, such as external courses or career conversations, through Microsoft Forms.'],
    ['Manager verifies', 'Power Automate sends the submission to the employee’s manager for verification.'],
    ['Check progress', 'The tracking record updates after manager verification. Employees can check their progress in the Power Apps app I built.'],
  ],
];

export function WorkDiagram({ project }: { project: number }) {
  const [step, setStep] = useState(0);
  const steps = internshipSteps[project];
  return <div className="work-demo">
    <div className="work-demo-controls" role="group" aria-label={project === 0 ? 'Attendance pipeline stages' : 'Coaching workflow stages'}>
      {steps.map(([label], index) => <button key={label} type="button"
        aria-pressed={step === index} onClick={() => setStep(index)}><span className="step-indicator" aria-hidden="true">{index + 1}</span><span>{label}</span></button>)}
    </div>
    <div className="work-demo-readout"><span className="readout-icon" aria-hidden="true">↳</span><p className="work-demo-detail" aria-live="polite">{steps[step][1]}</p></div>
  </div>;
}


export function TrackerExample() {
  const [verified, setVerified] = useState(false);
  return (
    <figure className="tracker-example">
      <figcaption>Illustrative tracker · Fictional employee and activities</figcaption>
      <div className="tracker-scroll" tabIndex={0} role="region" aria-label="Example employee progress tracker">
        <table>
          <caption className="tracker-caption">Progress updates after manager verification</caption>
          <thead><tr>
            <th scope="col">Employee</th><th scope="col">Department</th>
            <th scope="col">Manager</th><th scope="col">External course</th>
            <th scope="col">Career conversation</th><th scope="col">Progress</th>
          </tr></thead>
          <tbody><tr>
            <th scope="row">Alex Tan</th><td>Sample department</td><td>Jamie Lee</td>
            <td><span className="tracker-status is-verified">Verified · 10 Dec</span></td>
            <td><span className={verified ? 'tracker-status is-verified' : 'tracker-status'}>
              {verified ? 'Verified · 12 Dec' : 'Awaiting verification'}
            </span></td>
            <td><div className="tracker-progress" aria-live="polite">
              <strong>{verified ? '100%' : '50%'}</strong>
              <progress max={100} value={verified ? 100 : 50} aria-label="Example employee progress" />
            </div></td>
          </tr></tbody>
        </table>
      </div>
      <div className="tracker-actions">
        <button type="button" disabled={verified} onClick={() => setVerified(true)}>
          {verified ? 'Activity verified' : 'Verify career conversation'}
        </button>
        {verified && <button type="button" className="tracker-reset" onClick={() => setVerified(false)}>Reset example</button>}
      </div>
      <p className="tracker-feedback" role="status">
        {verified
          ? 'Both activities are verified. The tracker updates progress to 100%.'
          : 'Act as the manager and verify the second activity to see progress update.'}
      </p>
    </figure>
  );
}

export function SubscriptionDemo() {
  const [detail, setDetail] = useState(false);
  return <div className="work-demo">
    <strong className="work-demo-stat">58,000+<span>subscriptions analysed</span></strong>
    <button className="work-detail-toggle" type="button" aria-expanded={detail} onClick={() => setDetail(!detail)}>
      Analysis focus <span aria-hidden="true">{detail ? '−' : '+'}</span>
    </button>
    {detail && <p className="work-demo-detail">Buying patterns across publications and school segments to inform B2B pricing and targeting.</p>}
  </div>;
}

