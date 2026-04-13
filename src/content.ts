export function injectContent(root: HTMLElement): void {
  root.innerHTML = `

<div class="slide active" data-slide="0">
  <div class="slide-body layout-cover">
    <div class="page-header-h1">
      <p class="title">Technical Proposal</p>
      <p class="subtitle">Dubai Land Department</p>
    </div>
    <div class="slide-footer">
      <p>The Datum / Méridien</p>
      <p>2025</p>
      <p>Excellence Journey &amp; Interactive Dashboards</p>
    </div>
  </div>
</div>

<div class="slide" data-slide="1">
  <div class="slide-body layout-sidebar" style="gap:60px">
    <div class="col-left-604" style="justify-content:flex-start;padding-top:4px"><div class="page-header-h4"><p class="title">Table of Contents</p></div></div>
    <div class="col-right" style="display:flex;flex-direction:column;gap:16px;padding-top:8px">
      <div class="text-list-row"><span class="number">01</span><span class="label">About Us</span></div>
      <div class="text-list-row"><span class="number">02</span><span class="label">Why Us</span></div>
      <div class="text-list-row"><span class="number">03</span><span class="label">Executive Summary</span></div>
      <div class="text-list-row sub-item"><span class="number">3.1</span><span class="label">Interactive Data-Driven Storytelling</span></div>
      <div class="text-list-row"><span class="number">04</span><span class="label">Scope of Work</span></div>
      <div class="text-list-row sub-item"><span class="number">4.1</span><span class="label">Deliverables</span></div>
      <div class="text-list-row sub-item"><span class="number">4.2</span><span class="label">Assumptions &amp; Exclusions</span></div>
      <div class="text-list-row"><span class="number">05</span><span class="label">Project Management</span></div>
      <div class="text-list-row sub-item"><span class="number">5.1</span><span class="label">Methodology &amp; Timeline</span></div>
      <div class="text-list-row sub-item"><span class="number">5.2</span><span class="label">Milestones &amp; Deliverables</span></div>
      <div class="text-list-row"><span class="number">06</span><span class="label">Project Team</span></div>
      <div class="text-list-row"><span class="number">07</span><span class="label">References &amp; Case Studies</span></div>
      <div class="text-list-row"><span class="number">08</span><span class="label">Commercial Part</span></div>
      <div class="text-list-row"><span class="number">09</span><span class="label">Project Compliance</span></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="2"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">01</p><p class="title">About Us</p></div><span class="section-num">01</span></div></div>

<div class="slide" data-slide="3">
  <div class="slide-body layout-sidebar-wide">
    <div class="col-left-604" style="gap:40px;justify-content:flex-start">
      <div class="page-header-h4"><p class="subtitle">The Datum</p><p class="title">Redefining Audience Engagement</p></div>
      <div class="badge-group"><span class="badge">Digital Twins</span><span class="badge">AI Assistant</span><span class="badge">Storytelling</span></div>
      <p class="body-text-small" style="margin-top:auto">Delivered through Méridien — our platform for innovative data representation.</p>
    </div>
    <div class="col-right">
      <div class="content-panel" style="gap:28px;padding:36px 48px">
        <p class="body-text" style="color:var(--color-primary)">The Datum redefines target audience engagement through our wide portfolio of services, including digital twins, AI assistant, spatial data storytelling, and scrollytelling experiences.</p>
        <div class="bullet-list">
          <div class="bullet-item">Scrollytelling — interactive web design where content dynamically unfolds as users scroll</div>
          <div class="bullet-item">Visual Intelligence — advanced analytics transforming raw data into compelling insights</div>
          <div class="bullet-item">Dynamic data visualizations, interactive maps, and immersive reconstructions</div>
          <div class="bullet-item">Cross-cultural, multilingual storytelling powered by cutting-edge AI</div>
          <div class="bullet-item">AI-enabled reports that elevate user experience and understanding</div>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="slide" data-slide="4">
  <div class="slide-body layout-column" style="gap:68px">
    <div class="page-header-h2"><p class="caption">Recognition</p><p class="title">Global Awards &amp;</p><p class="subtitle">Featured Publications</p></div>
    <div class="text-block-list">
      <div class="text-block-row"><div class="tb-title">Awards</div><div class="tb-description">Information is Beautiful, Horizon Interactive, and SIGMA Awards</div></div>
      <div class="text-block-row"><div class="tb-title">Featured In</div><div class="tb-description">The New York Times, Financial Times, BBC, and The Guardian</div></div>
      <div class="text-block-row"><div class="tb-title">Expertise</div><div class="tb-description">Decades of expertise in Smart Cities, Culture, visual journalism, interactive design</div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="5"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">02</p><p class="title">Why Us</p></div><span class="section-num">02</span></div></div>

<div class="slide" data-slide="6">
  <div class="slide-body layout-sidebar">
    <div class="col-left-608" style="gap:32px;justify-content:flex-start">
      <div class="page-header-h2" style="padding:0"><p class="caption">Our Approach</p><p class="title">Innovative Solutions</p><p class="subtitle">for Dubai Land</p></div>
      <div class="badge-group"><span class="badge">Scrollytelling</span><span class="badge">Data Viz</span></div>
      <p class="body-text" style="margin-top:20px">Our scope is designed in alignment with Dubai Land Department to propose an innovative solution adopting the latest digital storytelling approach.</p>
    </div>
    <div class="col-right">
      <div class="grid-rows-3" style="gap:16px">
        <div class="row" style="gap:16px"><div class="text-card"><div class="card-header"><span class="category">Design</span><span class="card-title">Visual Identity System</span></div><p class="card-description">Cohesive design aligned with corporate brand guidelines</p></div><div class="text-card"><div class="card-header"><span class="category">Data</span><span class="card-title">KPI Dashboards</span></div><p class="card-description">Professional infographic panels communicating data impactfully</p></div></div>
        <div class="row" style="gap:16px"><div class="text-card"><div class="card-header"><span class="category">Interactive</span><span class="card-title">Live Digital Screens</span></div><p class="card-description">Interactive screens with live dashboard functionality</p></div><div class="text-card"><div class="card-header"><span class="category">Story</span><span class="card-title">Excellence Journey</span></div><p class="card-description">Narrative-driven format presenting the journey distinctively</p></div></div>
        <div class="row" style="gap:16px"><div class="text-card"><div class="card-header"><span class="category">UX/UI</span><span class="card-title">Deep Expertise</span></div><p class="card-description">Digital storytelling, data visualization, and systems integration</p></div><div class="text-card"><div class="card-header"><span class="category">Quality</span><span class="card-title">Precision &amp; Beauty</span></div><p class="card-description">Aesthetically distinguished and functionally precise solutions</p></div></div>
      </div>
    </div>
  </div>
</div>

<div class="slide" data-slide="7"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">03</p><p class="title">Executive Summary</p></div><span class="section-num">03</span></div></div>

<div class="slide" data-slide="8">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">Two Digital Products</p><p class="title">Our Proposal Delivers</p></div>
    <div class="grid-cols-2" style="flex:1">
      <div class="content-panel" style="justify-content:flex-start;gap:32px"><span style="font-size:var(--h2);line-height:var(--lh-h2);color:var(--color-muted)">01</span><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Interactive Data-Driven Storytelling Experience</p><p class="body-text">A web-based narrative combining editorial storytelling, infographic panels, and data visualizations into a cohesive scrollable page.</p></div>
      <div class="content-panel" style="justify-content:flex-start;gap:32px"><span style="font-size:var(--h2);line-height:var(--lh-h2);color:var(--color-muted)">02</span><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Interactive Live Dashboards</p><p class="body-text">A set of interactive live dashboards providing real-time access to performance indicators and explorable data views.</p></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="9">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">3.1 — Interactive Storytelling</p><p class="title">Three Pillars of Excellence</p></div>
    <div class="grid-cols-3" style="flex:1">
      <div class="content-panel" style="gap:24px"><span class="badge" style="align-self:flex-start">Design &amp; UX</span><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Design Excellence &amp; User Experience</p><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary)">Professional visual identity reflecting corporate brand</p></div>
      <div class="content-panel" style="gap:24px"><span class="badge" style="align-self:flex-start">Narrative</span><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Storytelling &amp; Success Journey</p><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary)">Narrative-driven format presenting milestones and achievements</p></div>
      <div class="content-panel" style="gap:24px"><span class="badge" style="align-self:flex-start">Data</span><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Data Visualization &amp; Infographics</p><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary)">Charts, diagrams, graphs, and simplified data presentation</p></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="10"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">04</p><p class="title">Scope of Work</p></div><span class="section-num">04</span></div></div>

<div class="slide" data-slide="11">
  <div class="slide-body layout-sidebar-wide">
    <div class="col-left-604" style="gap:20px;justify-content:flex-start"><div class="page-header-h4"><p class="subtitle">Scope Overview</p><p class="title">Digital Display Solution</p></div><p class="body-text" style="margin-top:20px">Datum shall supply, install, and configure commercial-grade digital screens as part of the integrated excellence display solution.</p></div>
    <div class="col-right"><div class="content-panel" style="gap:32px"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Installation Scope</p><div class="bullet-list"><div class="bullet-item">4 Digital Kiosks installed at approved locations</div><div class="bullet-item">Each screen auto-launches application after restart</div><div class="bullet-item">Handover documentation delivered</div><div class="bullet-item">Training completed for operational staff</div></div><div style="margin-top:16px;padding:20px 24px;background:var(--color-subtle);border-radius:var(--radius-card)"><p style="font-size:var(--text-md);line-height:var(--lh-md);color:var(--color-muted);margin-bottom:8px">Optional</p><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary)">3-sided holographic display (Dreamoc HD3.2)</p></div></div></div>
  </div>
</div>

<div class="slide" data-slide="12">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">4.1 — Deliverables</p><p class="title">Project Main Deliverables</p></div>
    <div class="grid-cols-3" style="flex:1;gap:24px">
      <div class="content-panel" style="gap:24px"><div style="display:flex;align-items:center;gap:16px"><span style="font-size:var(--h2);line-height:var(--lh-h2);color:var(--color-muted)">01</span><span style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Design &amp; Content</span></div><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Narrative Framework</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Content Mapping</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Visual Concept</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Visual Design</div></div></div>
      <div class="content-panel" style="gap:24px"><div style="display:flex;align-items:center;gap:16px"><span style="font-size:var(--h2);line-height:var(--lh-h2);color:var(--color-muted)">02</span><span style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Development</span></div><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Front-end Development</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Internal Testing</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Digital Kiosk Installation</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Dashboard &amp; Infographics</div></div></div>
      <div class="content-panel" style="gap:24px"><div style="display:flex;align-items:center;gap:16px"><span style="font-size:var(--h2);line-height:var(--lh-h2);color:var(--color-muted)">03</span><span style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Sign-Off</span></div><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">User Acceptance Testing</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Final Review</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Documentation</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Project Closure</div></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="13">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">4.1 — Hardware</p><p class="title">Hardware Deliverables</p></div>
    <div class="grid-cols-2" style="flex:1;gap:24px">
      <div class="content-panel" style="gap:28px"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Digital Kiosks</p><div style="display:flex;align-items:baseline;gap:12px"><span style="font-size:80px;line-height:1;color:var(--color-primary)">4</span><span style="font-size:var(--text-xl);line-height:var(--lh-xl);color:var(--color-secondary)">units</span></div><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">55 Inch Stand Alone Display</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Android PC, 4K Resolution</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">High End Case</div></div></div>
      <div class="content-panel" style="gap:28px"><div style="display:flex;align-items:center;gap:12px"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Hologram Solution</p><span class="badge" style="font-size:14px;height:36px;padding:8px 16px">Optional</span></div><div style="display:flex;align-items:baseline;gap:12px"><span style="font-size:80px;line-height:1;color:var(--color-primary)">1</span><span style="font-size:var(--text-xl);line-height:var(--lh-xl);color:var(--color-secondary)">unit</span></div><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Dreamoc HD3.2, 3-sided holographic</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">High quality 3mm glass optic</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">HDMI input for interactivity</div></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="14">
  <div class="slide-body layout-sidebar-wide">
    <div class="col-left-604" style="gap:20px;justify-content:flex-start"><div class="page-header-h4"><p class="subtitle">4.2</p><p class="title">Assumptions &amp; Exclusions</p></div></div>
    <div class="col-right" style="display:flex;flex-direction:column;gap:24px">
      <div class="content-panel" style="gap:20px;flex:1"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Assumptions</p><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Data provided by client in structured digital formats</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Client provides timely access to data sources and systems</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Brand guidelines and KPI definitions provided before design phase</div></div></div>
      <div class="content-panel" style="gap:20px;flex:1"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Exclusions</p><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">All content inputs supplied by the client</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Client provides domain, hosting, and IT infrastructure</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Installation locations provide power, mounting, network</div></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="15"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">05</p><p class="title">Project Management</p></div><span class="section-num">05</span></div></div>

<div class="slide" data-slide="16">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">5.1 — Methodology</p><p class="title">Delivery Approach</p></div>
    <div class="grid-cols-2" style="flex:1;gap:24px">
      <div class="content-panel" style="gap:24px"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">PMI-Aligned Methodology</p><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Dedicated Project Manager</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Joint kick-off meeting</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Project Workbook: Action, Risk, Issues Registers</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Regular status meetings</div></div></div>
      <div class="content-panel" style="gap:24px"><p style="font-size:var(--h4);line-height:var(--lh-h4);color:var(--color-primary)">Hybrid Waterfall–Agile</p><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary)">Stage-Gate framework combined with Agile practices.</p><div class="bullet-list" style="gap:8px"><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Discovery Phase → Statement of Work</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Collaborative workshops for requirements</div><div class="bullet-item" style="font-size:var(--h6);line-height:var(--lh-h6)">Agile sprints for development</div></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="17">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">5.2 — Timeline</p><p class="title">14-Week Delivery Plan</p></div>
    <div style="flex:1;display:flex;flex-direction:column;gap:32px">
      <div class="text-block-list" style="gap:40px">
        <div class="text-block-row"><div class="tb-title">Phase 1 — Planning</div><div class="tb-description">Project initiation, kick-off, objectives alignment</div></div>
        <div class="text-block-row"><div class="tb-title">Phase 2 — Design</div><div class="tb-description">Content preparation, narrative framework, visual concepts</div></div>
        <div class="text-block-row"><div class="tb-title">Phase 3 — Development</div><div class="tb-description">Platform build using Agile sprints, dashboard integration</div></div>
        <div class="text-block-row"><div class="tb-title">Phase 4 — Testing</div><div class="tb-description">Quality assurance, system stability, UAT</div></div>
        <div class="text-block-row"><div class="tb-title">Phase 5 — Deployment</div><div class="tb-description">Production deployment, training, handover, closure</div></div>
      </div>
      <div style="padding:0 2px"><div class="timeline-bar"><div class="timeline-segment seg-planning" style="flex:2"></div><div class="timeline-segment seg-design" style="flex:3"></div><div class="timeline-segment seg-dev" style="flex:5"></div><div class="timeline-segment seg-testing" style="flex:2"></div><div class="timeline-segment seg-deployment" style="flex:2"></div></div><div style="display:flex;justify-content:space-between;margin-top:8px"><span style="font-size:var(--text-xs);color:var(--color-muted)">Week 1</span><span style="font-size:var(--text-xs);color:var(--color-muted)">Week 6</span><span style="font-size:var(--text-xs);color:var(--color-muted)">Week 14</span></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="18"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">06</p><p class="title">Project Team</p></div><span class="section-num">06</span></div></div>

<div class="slide" data-slide="19">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">Dedicated Team</p><p class="title">Our Experts</p></div>
    <div style="flex:1;gap:24px;display:flex">
      <div class="text-card" style="align-items:center;text-align:center;padding:36px 20px;flex:1"><div class="team-avatar">PM</div><span class="card-title" style="margin-top:16px">Project Manager</span><p class="card-description">Planning, risk management, communication</p></div>
      <div class="text-card" style="align-items:center;text-align:center;padding:36px 20px;flex:1"><div class="team-avatar">UX</div><span class="card-title" style="margin-top:16px">UX/UI Designer</span><p class="card-description">Visual identity, user experience</p></div>
      <div class="text-card" style="align-items:center;text-align:center;padding:36px 20px;flex:1"><div class="team-avatar">FE</div><span class="card-title" style="margin-top:16px">Front-End Dev</span><p class="card-description">Web development, interactive elements</p></div>
      <div class="text-card" style="align-items:center;text-align:center;padding:36px 20px;flex:1"><div class="team-avatar">DV</div><span class="card-title" style="margin-top:16px">Data Viz</span><p class="card-description">Dashboards, infographics, KPI visualization</p></div>
      <div class="text-card" style="align-items:center;text-align:center;padding:36px 20px;flex:1"><div class="team-avatar">QA</div><span class="card-title" style="margin-top:16px">QA Engineer</span><p class="card-description">Quality assurance, testing, validation</p></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="20"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">07</p><p class="title">References &amp;</p><p class="subtitle">Case Studies</p></div><span class="section-num">07</span></div></div>

<div class="slide" data-slide="21">
  <div class="slide-body layout-column" style="gap:32px">
    <div class="page-header-h2"><p class="caption">Global References</p><p class="title">Our Portfolio</p></div>
    <div class="grid-rows-2" style="flex:1">
      <div class="row"><div class="case-card"><div class="case-image"></div><div class="case-content"><span class="case-location">Dubai, UAE</span><span class="case-title">Traditional House of UAE</span><p class="case-desc">Heritage representation of Old Dubai with 3D immersive experience</p></div></div><div class="case-card"><div class="case-image"></div><div class="case-content"><span class="case-location">Riyadh, KSA</span><span class="case-title">Hajj &amp; Umrah Reporting</span><p class="case-desc">Big data representation aligned with Saudi Vision 2030</p></div></div><div class="case-card"><div class="case-image"></div><div class="case-content"><span class="case-location">Kuwait</span><span class="case-title">Zain Group Annual Report</span><p class="case-desc">Interactive live reports and dynamic KPI dashboards</p></div></div></div>
      <div class="row"><div class="case-card"><div class="case-image"></div><div class="case-content"><span class="case-location">Cairo, Egypt</span><span class="case-title">Ramesses the Great</span><p class="case-desc">Immersive storytelling of Egypt's ancient civilization</p></div></div><div class="case-card"><div class="case-image"></div><div class="case-content"><span class="case-location">KSA</span><span class="case-title">WEDO Inspection</span><p class="case-desc">Interactive reports and dynamic dashboards for operations</p></div></div><div class="case-card" style="background:none;border:2px dashed var(--color-muted);border-radius:var(--radius-card)"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px"><span style="font-size:var(--text-xl);line-height:var(--lh-xl);color:var(--color-muted)">Featured Projects</span><p style="font-size:var(--h6);line-height:var(--lh-h6);color:var(--color-secondary);text-align:center">Union Atlas, Built Traditions &amp; Ramesses Odyssey</p></div></div></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="22"><div class="slide-body layout-cover"><div class="page-header-h2"><p class="caption">08</p><p class="title">Commercial Part</p></div><span class="section-num">08</span></div></div>

<div class="slide" data-slide="23">
  <div class="slide-body layout-column" style="gap:48px">
    <div class="page-header-h2"><p class="caption">Financials</p><p class="title">Commercial Structure</p></div>
    <div style="flex:1;gap:24px;display:flex">
      <div class="text-card" style="gap:20px;flex:1"><div class="card-header"><span class="category">7.1</span><span class="card-title">Bill of Quantity</span></div><p class="card-description">Detailed breakdown of all items and quantities</p></div>
      <div class="text-card" style="gap:20px;flex:1"><div class="card-header"><span class="category">7.2</span><span class="card-title">Quotation</span></div><p class="card-description">Comprehensive pricing for all deliverables</p></div>
      <div class="text-card" style="gap:20px;flex:1"><div class="card-header"><span class="category">7.3</span><span class="card-title">Payment Milestone</span></div><p class="card-description">Milestone-linked payment schedule</p></div>
      <div class="text-card" style="gap:20px;flex:1"><div class="card-header"><span class="category">7.4</span><span class="card-title">Payment Terms</span></div><p class="card-description">Terms and conditions of payment</p></div>
    </div>
  </div>
</div>

<div class="slide" data-slide="24">
  <div class="slide-body layout-column" style="gap:36px">
    <div class="page-header-h2"><p class="caption">09</p><p class="title">Project Compliance</p></div>
    <div class="content-panel" style="flex:1;padding:32px 48px;gap:0">
      <table class="compliance-table"><thead><tr><th>#</th><th>Item</th><th>Status</th><th>Comment</th></tr></thead><tbody>
        <tr><td>1</td><td>Infographic-style panels reflecting corporate identity</td><td class="check">Yes</td><td>Client to provide data</td></tr>
        <tr><td>2</td><td>Interactive digital design — charts, diagrams</td><td class="check">Yes</td><td>Client to provide data</td></tr>
        <tr><td>3</td><td>KPI Dashboard</td><td class="check">Yes</td><td>Client to provide KPI list</td></tr>
        <tr><td>4</td><td>Digital Interactive Screen</td><td class="check">Yes</td><td>Client to provide specs</td></tr>
        <tr><td>5</td><td>Excellence Journey presentation</td><td class="check">Yes</td><td>Client to provide data</td></tr>
        <tr><td>6</td><td>Automatic scrolling for results</td><td class="check">Yes</td><td>—</td></tr>
      </tbody></table>
    </div>
  </div>
</div>

<div class="slide" data-slide="25">
  <div class="slide-body" style="flex-direction:column;justify-content:center;align-items:flex-start">
    <div class="quote-full" style="max-width:1400px"><span class="muted">We transform </span><span class="highlight">complex data into visually engaging narratives</span><span class="muted"> that reflect the organization's </span><span class="highlight">corporate identity and strategic milestones</span><span class="muted"> while providing an </span><span class="highlight">immersive and informative</span><span class="muted"> visitor experience.</span></div>
  </div>
</div>

<div class="slide" data-slide="26">
  <div class="slide-body" style="flex-direction:column;justify-content:space-between">
    <div class="page-header-h1"><p class="title">Thank you!</p></div>
    <div style="display:flex;flex-direction:column;gap:4px"><p class="contact-label">Contact us</p><p class="contact-info">info@thedatum.ai</p><p class="contact-info">www.thedatum.ai</p></div>
  </div>
</div>

  `
}
