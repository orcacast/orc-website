const steps = [
  [
    'Share your brief',
    'Send a recording, product link or idea. Tell me who you want to reach and where the video will run.',
  ],
  [
    'Agree on scope',
    'I review your material and usage rights. We confirm the deliverables, fee and dates before payment.',
  ],
  [
    'Review the creative',
    'For ads, approve the script or shot plan first. For every project, review the first cuts and send one set of notes.',
  ],
  [
    'Download and post',
    'I deliver finished vertical videos by private link. You publish them on your own accounts.',
  ],
];

export default function ProcessSteps() {
  return (
    <section className="section process">
      <div className="wrap">
        <h2>How it works</h2>
        <ol>
          {steps.map(([title, body], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
