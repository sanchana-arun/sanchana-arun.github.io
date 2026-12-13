---
layout: base
---

<style>
  /* Atkinson Hyperlegible was designed by the Braille Institute for low-vision readers.
     Bricolage Grotesque gives the headings some character. */
  @import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap');

  :root {
    --paper: #f7f8f6;
    --ink: #1b2430;
    --muted: #4a5568;
    --blue: #1f3fbf;
    --highlight: #ffd84d;
    --line: #1b2430;
  }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
  }

  h1, h2, h3 {
    font-family: 'Bricolage Grotesque', 'Atkinson Hyperlegible', sans-serif;
    color: var(--ink);
    letter-spacing: -0.01em;
  }

  a { color: var(--blue); }

  a:focus-visible, .btn:focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
  }

  .section-tag {
    font-family: 'Atkinson Hyperlegible', sans-serif;
    font-size: 0.95rem;
    font-weight: 400;
    font-style: italic;
    text-transform: none;
    letter-spacing: 0;
    color: var(--muted);
    margin-left: 0.4rem;
  }

  /* --- Hero / About Section --- */

  .wrapper {
    max-width: 1030px !important;
    padding-left: 30px;
    padding-right: 30px;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 190px;
    gap: 2.25rem;
    align-items: center;
    margin: 1rem 0 2.75rem 0;
  }

  .hero-kicker {
    font-size: 0.95rem;
    color: var(--muted);
    margin-bottom: 0.25rem;
  }

  .hero-grid h1 {
    font-size: 3rem;
    font-weight: 800;
    margin: 0 0 0.75rem 0;
    line-height: 1.05;
  }

  .hero-bio {
    font-size: 1.12rem;
    line-height: 1.6;
    color: var(--ink);
    max-width: 34em;
    margin: 0 0 1.25rem 0;
  }

  .hero-photo-wrap {
    display: flex;
    justify-content: flex-end;
  }

  .hero-photo {
    width: 185px;
    height: 185px;
    object-fit: cover;
    border-radius: 4px;
    border: 2px solid var(--line);
    box-shadow: 7px 7px 0 var(--highlight);
    transform: rotate(2deg);
  }

  .gait {
    display: flex;
    gap: 0.5rem;
    margin-top: 1.5rem;
  }

  .gait span {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid var(--ink);
    background: var(--paper);
    animation: step 0.35s ease-out forwards;
    animation-delay: calc(var(--i) * 0.14s + 0.3s);
  }

  @keyframes step {
    to { background: var(--blue); border-color: var(--blue); }
  }

  .gait-caption {
    font-size: 0.88rem;
    font-style: italic;
    color: var(--muted);
    margin: 0.45rem 0 0 0;
  }

  /* --- Buttons --- */
  .btn-row, .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
    margin-top: 0.75rem;
  }

  .btn, .project-links a {
    display: inline-flex;
    align-items: center;
    padding: 0.4rem 0.9rem;
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--ink) !important;
    background: var(--paper);
    border: 2px solid var(--line);
    border-radius: 4px;
    box-shadow: 3px 3px 0 var(--line);
    text-decoration: none !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.1s ease;
  }

  .btn:hover, .project-links a:hover {
    background: var(--highlight);
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--line);
  }

  .btn-primary {
    background: var(--ink) !important;
    color: var(--paper) !important;
  }

  .btn-primary:hover {
    background: var(--blue) !important;
    color: #fff !important;
  }

  /* --- Featured Project --- */
  .featured-project {
    background: #fff;
    border: 2px solid var(--line);
    border-radius: 4px;
    padding: 1.75rem;
    margin: 2rem 0 3rem 0;
  }

  .project-tag {
    display: inline-block;
    font-size: 0.95rem;
    font-weight: 400;
    font-style: italic;
    color: var(--muted);
    margin-bottom: 0.4rem;
  }

  .featured-project h1 {
    font-size: 1.75rem;
    margin: 0 0 0.75rem 0;
    line-height: 1.2;
  }

  .featured-project h2 {
    font-size: 1.15rem;
    border-bottom: none;
    margin: 0 0 0.6rem 0;
  }

  .project-media {
    margin: 1.5rem 0;
  }

  .project-media video {
    width: 100%;
    max-width: 100%;
    height: auto;
    display: block;
    border-radius: 4px;
    background: #000;
    border: 2px solid var(--line);
  }

  .project-abstract {
    background: #fffbe6;
    border-left: 4px solid var(--highlight);
    padding: 1.15rem 1.35rem;
    margin: 1.5rem 0;
  }

  .project-abstract p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--ink);
    max-width: 44em;
  }

  .pdf-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.6rem;
  }

  .pdf-viewer {
    width: 100%;
    height: 760px;
    display: block;
    border: 2px solid var(--line);
    border-radius: 4px;
    background: #fff;
  }

  @media (prefers-reduced-motion: reduce) {
    .gait span {
      animation: none;
      background: var(--blue);
      border-color: var(--blue);
    }
    .btn, .project-links a { transition: none; }
  }

  @media (max-width: 680px) {
    .hero-grid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    .hero-grid h1 {
      font-size: 2.4rem;
    }
    .hero-photo-wrap {
      justify-content: flex-start;
      order: -1;
    }
    .hero-photo {
      width: 135px;
      height: 135px;
    }
    .featured-project {
      padding: 1.25rem;
    }
    .pdf-viewer {
      height: 480px;
    }
  }
</style>

<section class="hero-grid" id="about">
  <div>
    <div class="hero-kicker">B.Tech CSE, IIT Bombay ’26</div>
    <h1>Sanchana Arun</h1>
    <p class="hero-bio">
      I care about technology that works for the people it usually gets designed for last, if at all. I want to build a career building accessible technology, for myself and for others.
    </p>
    <div class="btn-row">
      <a class="btn btn-primary" href="{{ '/assets/cv.pdf' | relative_url }}" target="_blank" rel="noopener">Curriculum Vitae</a>
      <a class="btn" href="https://github.com/sanchana-arun" target="_blank" rel="noopener">GitHub</a>
      <a class="btn" href="mailto:sanchanaarun21@gmail.com">Email</a>
      <a class="btn" href="https://linkedin.com/in/sanchana-arun" target="_blank" rel="noopener">LinkedIn</a>
    </div>

    <div class="gait" aria-hidden="true">
      <span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span><span style="--i:3"></span>
      <span style="--i:4"></span><span style="--i:5"></span><span style="--i:6"></span><span style="--i:7"></span>
    </div>
    <p class="gait-caption">The eight phases of walking I spend most of my time simulating.</p>
  </div>

  <div class="hero-photo-wrap">
    <img class="hero-photo" src="{{ '/assets/images/profile.jpg' | relative_url }}" alt="Sanchana Arun">
  </div>
</section>


<section class="featured-project">
  <header class="project-header">
    <span class="project-tag">What I've been working on</span>
    <h1>Power Analysis of 3 Joints of a Human Leg with an Emphasis on Powering Prosthetic Hips</h1>
    <div class="project-links">
      <a href="https://github.com/sanchana-arun/prosthetic-joints-power-analysis" target="_blank" rel="noopener">GitHub Repo</a>
      <a href="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Download PDF</a>
    </div>
  </header>

  <div class="project-abstract">
    <h2>Abstract</h2>
    <p>
      Powered prosthetic knees and ankles have seen widespread research and commercial adoption,
      while powered hips have received virtually none. Prior literature suggests that one reason for this is
      that the hip needs a lot of mechanical power to move the whole leg, which makes battery use difficult.
      In this report, I conduct four simulation experiments on normal gait to analyse and understand the
      biomechanical conditions under which hip power spikes. I model two legs with three joints each (hip,
      knee and ankle) in MuJoCo and drive them through eight phases of the gait cycle using controllers
      written in C++. In the four experiments, I incrementally introduce more realistic loading like body
      weight on the stance foot, a forward force, an ankle torque during push off and horizontal force and
      repeat them under two different stiffness and damping settings. For each experiment, I measure the
      average mechanical power at every joint. I find that hip power is very sensitive to how the horizontal
      ground force is modelled. The goal of the experiments is to understand the hip power needs and to
      compare it against human gait benchmarks and what it might imply for building battery efficient hip
      prosthetics.
    </p>
  </div>

  <div class="project-media" style="width: 100%; margin: 1.5rem 0;">
    <video controls playsinline preload="metadata" style="width: 100%; max-width: 100%; height: auto; display: block;">
      <source src="{{ '/assets/videos/walk_video_3joints.mp4' | relative_url }}" type="video/mp4">
      Your browser does not support embedded videos.
      <a href="{{ '/assets/videos/walk_video_3joints.mp4' | relative_url }}">Download the video</a>.
    </video>
  </div>


  <div class="project-pdf" style="width: 100%; margin: 1.5rem 0;">
    <div class="pdf-header">
      <h2>Technical Report</h2>
      <a class="pdf-open-link" href="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Open in new tab</a>
    </div>

    <object class="pdf-viewer"
            data="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}#view=FitH"
            type="application/pdf">
      <div class="pdf-fallback">
        <p>Inline PDF viewing isn't supported on this browser.</p>
        <a href="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Open the PDF report directly</a>
      </div>
    </object>
  </div>

</section>
<!-- 
<hr class="section-divider">

<h2 id="research">Research <span class="section-tag">papers and preprints</span></h2>

<div class="pub-item">
  <div class="pub-meta">Manuscript in preparation, IIT Bombay, 2026</div>
  <h3 class="pub-title">[Paper Title: To be decided]</h3>
  <div class="pub-authors"><strong>Sanchana Arun</strong>, []</div>
  <p class="pub-abstract">
    Abstract coming soon.
  </p>
  <div class="btn-row">
    <a class="btn btn-sm" href="#">Preprint [PDF]</a>
    <a class="btn btn-sm" href="https://github.com/sanchana-arun/linux_kernel" target="_blank" rel="noopener">Code</a>
  </div>
</div>

<h2 id="projects">Selected Projects</h2>

<article class="project-card">
  <div class="project-media">
    <div class="media-osl">image</div>
  </div>
  <div class="project-content">
    <div class="project-header">
      <h3>OSL</h3>
      <span class="project-year">2026</span>
    </div>
    <p class="project-summary">
      Project details
    </p>
    <ul class="project-bullets">
      <li><strong>Architecture:</strong> [Coming soon]</li>
    </ul>
    <div class="tags">
      <span class="tag">Biomechatronics</span>
    </div>
    <div class="btn-row">
      <a class="btn btn-sm" href="https://github.com/sanchana-arun" target="_blank" rel="noopener">Code</a>
      <a class="btn btn-sm" href="#">Technical Note</a>
    </div>
  </div>
</article> -->