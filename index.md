---
layout: base
---

<style>
  /* Atkinson Hyperlegible was designed by the Braille Institute for low-vision readers. */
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

  .featured-project h1,
  .pub-item .pub-title {
    font-size: 1.75rem;
    font-weight: 800;
    margin: 0 0 0.75rem 0;
    line-height: 1.2;
  }
  .featured-project h2,
  .pub-item h2 {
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

  .section-divider {
    border: none;
    border-top: 2px dashed var(--line);
    opacity: 0.25;
    margin: 3rem 0 2.25rem 0;
  }

  .section-heading {
    font-size: 1.75rem;
    font-weight: 800;
    margin: 0 0 1.25rem 0;
    padding-bottom: 0.4rem;
    border-bottom: 2px solid var(--line);
  }

  .pub-item {
    background: #fff;
    border: 2px solid var(--line);
    border-radius: 4px;
    padding: 1.5rem 1.75rem;
    margin: 0 0 2.5rem 0;
    box-shadow: 5px 5px 0 var(--highlight);
  }

  .pub-meta {
    font-size: 0.92rem;
    font-style: italic;
    color: var(--muted);
    margin-bottom: 0.35rem;
  }

  .pub-title {
    font-size: 1.35rem;
    font-weight: 800;
    margin: 0 0 0.4rem 0;
    line-height: 1.25;
  }

  .pub-authors {
    font-size: 0.98rem;
    color: var(--muted);
    margin-bottom: 1rem;
  }

  .pub-authors strong {
    color: var(--ink);
  }

  .pub-abstract {
    background: #fffbe6;
    border-left: 4px solid var(--highlight);
    padding: 0.95rem 1.15rem;
    margin: 0 0 1.15rem 0;
    font-size: 0.97rem;
    line-height: 1.65;
    color: var(--ink);
  }

  .projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;
}

  .project-card {
    background: #fff;
    border: 2px solid var(--line);
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .project-card-media {
    height: 185px;
    border-bottom: 2px solid var(--line);
    background: #fffbe6;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .project-card-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .media-placeholder {
    font-size: 0.9rem;
    font-style: italic;
    color: var(--muted);
    border: 1.5px dashed var(--muted);
    padding: 0.5rem 1rem;
    border-radius: 4px;
  }

  .project-card-content {
    padding: 1.25rem 1.35rem 1.35rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .project-card-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }

  .project-card-header h3 {
    font-size: 1.25rem;
    font-weight: 800;
    margin: 0;
    line-height: 1.2;
  }

  .project-year {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--muted);
    white-space: nowrap;
  }

  .project-summary {
    font-size: 0.96rem;
    line-height: 1.6;
    margin: 0 0 0.75rem 0;
    color: var(--ink);
  }

  .project-bullets {
    margin: 0 0 1rem 0;
    padding-left: 1.2rem;
    font-size: 0.92rem;
    line-height: 1.55;
  }

  .project-bullets li {
    margin-bottom: 0.35rem;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 1rem;
  }

  .tag {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--ink);
    background: var(--paper);
    border: 1.5px solid var(--line);
    border-radius: 3px;
    padding: 0.15rem 0.5rem;
  }

  .project-card .btn-row {
    margin-top: auto;
    padding-top: 0.25rem;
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
    .featured-project,
    .pub-item {
      padding: 1.25rem;
    }
    .pdf-viewer {
      height: 480px;
    }
  }

     @media (max-width: 680px) {
    .projects-grid { grid-template-columns: 1fr; }
  }

  /* 2048 solver card */
  .solver-media {
    position: relative;
    height: 300px;
    background: #faf8ef;
  }

  .solver-frame {
    position: absolute;
    top: 0;
    left: 50%;
    width: 560px;
    height: 670px;
    border: 0;
    transform: translateX(-50%) scale(0.44);
    transform-origin: top center;
    pointer-events: none;
  }

  .solver-controls {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0 0 1rem 0;
  }

  .solver-label {
    font-size: 0.85rem;
    font-style: italic;
    color: var(--muted);
  }

 /* 2048 card: full-width row, text on the left, autoplayer on the right */
.project-card--split {
  grid-column: 1 / -1;
  flex-direction: row;
}

.project-card--split .project-card-content {
  order: 1;
  padding: 1.75rem 2rem;
  justify-content: flex-start;
}

.project-card--split .btn-row {
  margin-top: 0.75rem;
}
.project-card--split .solver-media {
  order: 2;
  flex: 0 0 460px;
  height: auto;
  min-height: 570px;
  border-bottom: none;
  border-left: 2px solid var(--line);
}

.project-card--split .solver-frame {
  top: 50%;
  transform: translate(-50%, -50%) scale(0.82);  /* 460 ÷ 560 */
  transform-origin: center center;
}

.project-card--split .solver-controls {
  margin: auto 0 0 0;      /* auto top margin pushes the row to the bottom */
  padding-top: 1rem;
}

.project-card--split .solver-controls .btn {
  background: var(--highlight);
  cursor: pointer;
}

/* The normal hover is also yellow, so switch to blue to keep a visible hover state */
.project-card--split .solver-controls .btn:hover {
  background: var(--blue);
  color: #fff !important;
}
@media (max-width: 680px) {
  .project-card--split {
    flex-direction: column;
  }
  .project-card--split .solver-media {
    order: -1;
    flex: none;
    width: 100%;
    height: 340px;
    min-height: 0;
    border-left: none;
    border-bottom: 2px solid var(--line);
  }
  .project-card--split .solver-frame {
    transform: translate(-50%, -50%) scale(0.5);
  }
}

html { scroll-behavior: smooth; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-top: none;
  border-bottom: 2px solid var(--line);
}

.site-header .site-title,
.site-header .site-title:visited,
.site-header .page-link {
  font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
  font-weight: 700;
  color: var(--ink);
}

#about, #current-work, #research, #projects, #side-projects {
  scroll-margin-top: 6rem;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

.featured-project,
.project-card {
  box-shadow: 5px 5px 0 var(--highlight);
}

</style>

<section class="hero-grid" id="about">
  <div>
    <div class="hero-kicker">B.Tech CSE, IIT Bombay ’26</div>
    <h1>Sanchana Arun</h1>
    <p class="hero-bio">
      Most technology is designed for an imagined average person. I'd rather build for the people it leaves out, and then keep going until it lets them (and me) do things no one expected a body to do. I'm a prosthetic user, and I've wanted to build my own limbs for as long as I can remember. I want limbs that learn how their wearer moves. I like low-level, close-to-the-hardware side of engineering and I want to make my way into biomechatronics.
    </p>
    <div class="btn-row">
      <a class="btn btn-primary" href="{{ '/assets/docs/cv.pdf' | relative_url }}" target="_blank" rel="noopener">Curriculum Vitae</a>
      <a class="btn" href="https://github.com/sanchana-arun" target="_blank" rel="noopener">GitHub</a>
      <a class="btn" href="mailto:sanchanaarun21@gmail.com">Email</a>
      <a class="btn" href="https://linkedin.com/in/sanchana-arun" target="_blank" rel="noopener">LinkedIn</a>
    </div>

    <div class="gait" aria-hidden="true">
      <span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span><span style="--i:3"></span>
      <span style="--i:4"></span><span style="--i:5"></span><span style="--i:6"></span><span style="--i:7"></span>
    </div>
    <p class="gait-caption">The eight phases of walking and I am trying to power them.</p>
  </div>

  <div class="hero-photo-wrap">
    <img class="hero-photo" src="{{ '/assets/images/profile.jpg' | relative_url }}" alt="Sanchana Arun">
  </div>
</section>


<section class="featured-project" id="current-work">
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
      Powered prosthetic knees and ankles have seen widespread research and commercial adoption, while powered hips have received virtually none. Prior literature suggests that one reason for this is that the hip needs a lot of mechanical power to move the whole leg, which makes battery use difficult. In this report, I conduct four simulation experiments on normal gait to analyse and understand the biomechanical conditions under which hip power spikes. I model two legs with three joints each (hip, knee and ankle) in MuJoCo and drive them through eight phases of the gait cycle using controllers written in C++. In the four experiments, I incrementally introduce more realistic loading like body weight on the stance foot, a forward force, an ankle torque during push off and horizontal force and repeat them under two different stiffness and damping settings. For each experiment, I measure the average mechanical power at every joint. I find that hip power is very sensitive to how the horizontal ground force is modelled. The goal of the experiments is to understand the hip power needs and to compare it against human gait benchmarks and what it might imply for building battery efficient hip prosthetics.
    </p>
  </div>

  <div class="project-media" style="width: 100%; margin: 1.5rem 0;">
  <video autoplay loop muted playsinline controls style="width: 100%; max-width: 100%; height: auto; display: block;">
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
  <div class="tags">
      <span class="tag">C++</span>
      <span class="tag">MuJoCo</span>
  </div>

</section>

<hr class="section-divider">

<section id="research">
  <h2 class="section-heading">Research <span class="section-tag">papers and preprints</span></h2>

  <article class="pub-item">
    <div class="pub-meta">Preprint · IIT Bombay · 2026</div>
    <h3 class="pub-title">Remembering Who to Trust: A Human-in-the-Loop File Access Approval System with an Adaptive Trust Model for Linux</h3>
    <div class="pub-authors"><strong>Sanchana Arun</strong> · Guided by Prof. Rushikesh K. Joshi</div>
    <div class="btn-row" style="margin-bottom: 1.15rem;">
      <a class="btn btn-sm" href="https://arxiv.org/abs/2612.33557" target="_blank" rel="noopener">arXiv</a>
      <a class="btn btn-sm" href="https://github.com/sanchana-arun/linux_kernel" target="_blank" rel="noopener">Code</a>
      <a class="btn btn-sm" href="{{ '/assets/trust-visualizer/visualization.html' | relative_url }}" target="_blank" rel="noopener">Visualizer</a>
    </div>
    <div class="project-abstract">
    <h2>Abstract</h2>
    <p>
      Most modern approaches towards Linux file access security try
      to take the human out of the loop. They load a policy and then
      never think about it again. This kind of static policy mechanism
      is efficient but also has its own weaknesses. In this paper, we ask
      what happens if, for a set of highly sensitive files, access requires
      approval from the administrator. The idea that we develop in this
      paper is that repeated human approval progressively build trust,
      whereas repeated human disapproval lowers it, requiring subsequent
      manual approvals to rebuild trust. In our model, an open() request
      on a protected file passes through a role based pre-filter, after which
      the calling process waits until an administrator either approves or
      denies it. Further, the model incorporates a learning mode, wherein,
      repeated manual approvals earn a window of automatic approval
      and repeated manual denials earn a window of automatic denial.
      These windows grow with continued trust or distrust up to defined
      upper bounds. The paper presents a systematic formulation and a
      prototype implementation of this model in the Linux 6.1 LTS kernel.
      The performance of the base model is compared against that of
      the learning model to show how approval fatigue drops as trust
      develops over time, and the prototype is evaluated to validate the
      formulation, bounds, and runtime overhead.
    </p>
    </div>
    <div class="project-pdf" style="width: 100%; margin: 1.5rem 0 0 0;">
      <div class="pdf-header">
        <h2>Preprint PDF</h2>
        <a class="pdf-open-link" href="{{ '/assets/docs/2612.33557v1.pdf' | relative_url }}" target="_blank" rel="noopener">Open in new tab</a>
      </div>
      <object class="pdf-viewer"
              data="{{ '/assets/docs/2612.33557v1.pdf' | relative_url }}#view=FitH"
              type="application/pdf">
        <div class="pdf-fallback">
          <p>Inline PDF viewing isn't supported on this browser.</p>
          <a href="{{ '/assets/docs/2612.33557v1.pdf' | relative_url }}" target="_blank" rel="noopener">Open the preprint directly</a>
        </div>
      </object>
    </div>
        <div class="tags" style="margin: 1.25rem 0 0 0;">
      <span class="tag">C</span>
      <span class="tag">Linux Kernel</span>
      <span class="tag">Systems Programming</span>
      <span class="tag">Access Control</span>
    </div>
  </article>
</section>


<hr class="section-divider">

<section id="projects">
  <h2 class="section-heading">Selected Projects</h2>

<section class="featured-project">
  <header class="project-header">
    <span class="project-tag">Hardware · Accessibility · 2026</span>
    <h1>Tactile Coding Console for Blind Learners</h1>
    <!-- <div class="project-links">
      <a href="https://github.com/sanchana-arun" target="_blank" rel="noopener">GitHub Repo</a>
      <a href="#">Technical Note</a>
    </div> -->
  </header>

  <div class="project-abstract">
    <h2>Description</h2>
    <p>
      In a team of two, we designed a tactile coding console for blind children and learners in the Global South. It is meant to teach algorithmic thinking while also letting them make music. The device is completely screen-free, does not need the internet, and is cheap to build, around $15–$20 in parts.
    </p>
    <p>
      The setup uses a few basic components: an ESP32 microcontroller, an RC522 RFID reader, RFID tags for the physical coding blocks and a speaker. To write a program, a user taps the blocks onto the scanner one by one and hits Run. The blocks cover sounds (<code>BEEP</code>, <code>DRUM</code>, <code>CLAP</code>, <code>PAUSE</code>), a state variable (<code>UP</code> and <code>DOWN</code> change a number that maps to notes on a two-octave scale), and control flow (<code>REPEAT</code>, <code>WHILE</code>, <code>IF</code>, <code>ELSE</code>, <code>END</code>).
    </p>
    <p>
      A parser checks the sequence, reads the program back out loud through the speaker and explains errors like a missing <code>END</code> block or a <code>WHILE</code> loop that never counts down. When it runs, short timing gaps between loops and branches make it possible to hear the structure of the code as the music plays.
    </p>
  </div>

  <div class="project-media">
    <iframe
      src="https://www.youtube-nocookie.com/embed/BdQmtxVpVkE"
      style="width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 8px;"
      title="Tactile Coding Console for Blind Learners — Demo Video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      loading="lazy"
      allowfullscreen>
    </iframe>
  </div>

  <div class="tags">
    <span class="tag">ESP32</span>
    <span class="tag">RFID</span>
    <span class="tag">Embedded C++</span>
    <span class="tag">Accessibility</span>
  </div>
</section>


<div class="projects-grid">
<article class="project-card">
  <div class="project-card-media">
    <svg viewBox="0 0 480 185" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img"
         aria-label="Boot flow: BIOS loads the bootloader, which reads the kernel from disk, loads a GDT, switches to 32-bit protected mode and hands off to a C kernel.">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#1b2430"/>
        </marker>
      </defs>
      <g font-family="'Atkinson Hyperlegible', system-ui, sans-serif" text-anchor="middle">
        <!-- mode labels -->
        <text x="121" y="40" font-size="11" font-style="italic" fill="#4a5568">16-bit real mode</text>
        <line x1="12" y1="48" x2="230" y2="48" stroke="#4a5568" stroke-width="1.5"/>
        <text x="365" y="40" font-size="11" font-style="italic" fill="#4a5568">32-bit protected mode</text>
        <line x1="256" y1="48" x2="474" y2="48" stroke="#4a5568" stroke-width="1.5"/>

        <!-- boxes -->
        <rect x="12" y="62" width="96" height="52" rx="4" fill="#fff" stroke="#1b2430" stroke-width="2"/>
        <text x="60" y="83" font-size="13" font-weight="700" fill="#1b2430">BIOS</text>
        <text x="60" y="101" font-size="10.5" fill="#4a5568">loads boot sector</text>

        <rect x="134" y="62" width="96" height="52" rx="4" fill="#fff" stroke="#1b2430" stroke-width="2"/>
        <text x="182" y="83" font-size="13" font-weight="700" fill="#1b2430">Bootloader</text>
        <text x="182" y="101" font-size="10.5" fill="#4a5568">disk read + verify</text>

        <rect x="256" y="62" width="96" height="52" rx="4" fill="#ffd84d" stroke="#1b2430" stroke-width="2"/>
        <text x="304" y="83" font-size="13" font-weight="700" fill="#1b2430">GDT</text>
        <text x="304" y="101" font-size="10.5" fill="#1b2430">mode switch</text>

        <rect x="378" y="62" width="96" height="52" rx="4" fill="#1f3fbf" stroke="#1b2430" stroke-width="2"/>
        <text x="426" y="83" font-size="13" font-weight="700" fill="#f7f8f6">C kernel</text>
        <text x="426" y="101" font-size="10.5" fill="#f7f8f6">boots, prints</text>

        <!-- arrows -->
        <line x1="108" y1="88" x2="132" y2="88" stroke="#1b2430" stroke-width="2" marker-end="url(#arr)"/>
        <line x1="230" y1="88" x2="254" y2="88" stroke="#1b2430" stroke-width="2" marker-end="url(#arr)"/>
        <line x1="352" y1="88" x2="376" y2="88" stroke="#1b2430" stroke-width="2" marker-end="url(#arr)"/>

        <!-- in progress -->
        <text x="240" y="152" font-size="11" font-style="italic" fill="#4a5568">next: keyboard input → command shell</text>
      </g>
    </svg>
  </div>

  <div class="project-card-content">
    <div class="project-card-header">
      <h3>x86 Operating System from Scratch</h3>
      <span class="project-year">2026 · ongoing</span>
    </div>
        <p class="project-summary">
      I'm building an x86 operating system from the first instruction up. The long-term goal is an open-source OS in Rust that is friendlier to beginners, such as natural-language semantics in place of command-line utilities. It's a side project I will work in personal capacity, and I'm happy if it takes decades. I like having something long-term, like an emotional support project XD.
    </p>
    <ul class="project-bullets">
      <li><strong>Done so far:</strong> a 16-bit bootloader that loads the kernel from disk via BIOS interrupts, with read verification and error handling; string printing in both real and protected mode; a Global Descriptor Table and the switch to 32-bit protected mode; handoff to a C kernel.</li>
      <li><strong>In progress:</strong> keyboard input and a basic command shell.</li>
    </ul>
    <div class="tags">
      <span class="tag">C</span>
      <span class="tag">x86</span>
      <span class="tag">QEMU</span>
      <span class="tag">GDB</span>
      <span class="tag">Make</span>
    </div>
    <div class="btn-row">
      <a class="btn btn-sm" href="https://github.com/sanchana-arun/custom-operating-system" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="project-card">
  <div class="project-card-media">
    <svg viewBox="0 0 480 185" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img"
          aria-label="Two routes from A to B on a grid. The shortest route, dashed, passes through a staircase. The accessible route, solid, goes around it via a ramp.">
      <defs>
        <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#1f3fbf"/>
        </marker>
      </defs>
      <g font-family="'Atkinson Hyperlegible', system-ui, sans-serif" text-anchor="middle">
        <!-- graph edges (the map) -->
        <g stroke="#4a5568" stroke-width="1.5" opacity="0.35">
          <line x1="50" y1="50" x2="150" y2="50"/><line x1="150" y1="50" x2="250" y2="50"/><line x1="250" y1="50" x2="350" y2="50"/><line x1="350" y1="50" x2="440" y2="50"/>
          <line x1="50" y1="95" x2="150" y2="95"/><line x1="150" y1="95" x2="250" y2="95"/><line x1="250" y1="95" x2="350" y2="95"/><line x1="350" y1="95" x2="440" y2="95"/>
          <line x1="50" y1="140" x2="150" y2="140"/><line x1="150" y1="140" x2="250" y2="140"/><line x1="250" y1="140" x2="350" y2="140"/><line x1="350" y1="140" x2="440" y2="140"/>
          <line x1="50" y1="50" x2="50" y2="140"/><line x1="150" y1="50" x2="150" y2="140"/><line x1="250" y1="50" x2="250" y2="140"/><line x1="350" y1="50" x2="350" y2="140"/><line x1="440" y1="50" x2="440" y2="140"/>
        </g>

        <!-- shortest route: dashed, goes straight through the stairs -->
        <path d="M50 95 L150 95 L250 95 L350 95 L440 95" fill="none" stroke="#1b2430" stroke-width="2.5" stroke-dasharray="6 5"/>

        <!-- stairs marker on the shortest route -->
        <g transform="translate(250 95)">
          <rect x="-24" y="-14" width="48" height="28" rx="3" fill="#ffd84d" stroke="#1b2430" stroke-width="2"/>
          <path d="M-14 8 H-6 V2 H2 V-4 H10 V-10" fill="none" stroke="#1b2430" stroke-width="2"/>
        </g>

        <!-- accessible route: solid blue, detours below via ramp -->
        <path d="M50 95 L150 95 L150 140 L250 140 L350 140 L350 95 L428 95" fill="none" stroke="#1f3fbf" stroke-width="4" stroke-linejoin="round" marker-end="url(#arr2)"/>

        <!-- ramp marker on the accessible route -->
        <g transform="translate(250 140)">
          <rect x="-24" y="-12" width="48" height="24" rx="3" fill="#fff" stroke="#1f3fbf" stroke-width="2"/>
          <path d="M-14 6 L14 -6 V6 Z" fill="#1f3fbf"/>
        </g>

        <!-- start and end -->
        <circle cx="50" cy="95" r="14" fill="#1b2430"/>
        <text x="50" y="100" font-size="14" font-weight="700" fill="#f7f8f6">A</text>
        <circle cx="440" cy="95" r="14" fill="#1b2430"/>
        <text x="440" y="100" font-size="14" font-weight="700" fill="#f7f8f6">B</text>

        <!-- legend -->
        <line x1="14" y1="16" x2="40" y2="16" stroke="#1b2430" stroke-width="2.5" stroke-dasharray="6 5"/>
        <text x="46" y="20" font-size="11" font-style="italic" fill="#4a5568" text-anchor="start">shortest (has stairs)</text>
        <line x1="200" y1="16" x2="226" y2="16" stroke="#1f3fbf" stroke-width="4"/>
        <text x="232" y="20" font-size="11" font-style="italic" fill="#4a5568" text-anchor="start">accessible route</text>
      </g>
    </svg>
  </div>

 <div class="project-card-content">
    <div class="project-card-header">
      <h3> Wheelchair Accessible Path Finder for IIT Bombay Campus</h3>
      <span class="project-year">2025</span>
    </div>
    <p class="project-summary">
      I built a web app for wheelchair users getting around the IIT Bombay campus. It maps accessible paths between campus buildings over OpenStreetMap. You can pick a start and a destination and it gives you a route with step-by-step directions. If a path is blocked, you can mark it and it routes around it.
    </p>
    <ul class="project-bullets">
      <li><strong>Approach:</strong> the campus walkways are stored in GeoJSON and rendered with Leaflet.js, with Dijkstra's algorithm running in the browser.</li>
      <li><strong>Outcome:</strong> a working campus router that outputs accessible paths between 34 campus buildings. This is still a work in progress.</li>
    </ul>
    <div class="tags">
      <span class="tag">JavaScript</span>
      <span class="tag">Leaflet</span>
      <span class="tag">GeoJSON</span>
      <span class="tag">Accessibility</span>
    </div>
    <div class="btn-row">
      <a class="btn btn-sm" href="https://github.com/sanchana-arun/accessible-path-finder" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

</div>

</section>  <!-- end of #projects -->

<hr class="section-divider">

<section id="side-projects">
  <h2 class="section-heading">Side Quests <span class="section-tag">built at 2 a.m. for no good reason</span></h2>



<article class="project-card project-card--split" id="project-2048">
  <div class="project-card-media solver-media">
    <iframe
      id="solver-2048-frame"
      class="solver-frame"
      src="{{ '/assets/2048-solver/index.html?embed=1' | relative_url }}"
      title="Live autonomous 2048 solver demo"
      loading="lazy"
      tabindex="-1"
      scrolling="no">
    </iframe>
  </div>

  <div class="project-card-content">
    <div class="project-card-header">
      <h3>2048 Autonomous Solver</h3>
      <!-- <span class="project-year">AI · Search</span> -->
    </div>
    <p class="project-summary">
      I really love the game 2048 and I forked <a href="https://github.com/gabrielecirulli/2048" target="_blank" rel="noopener">gabrielecirulli/2048</a> and added a simulation using the Expectimax algorithm so that it plays by itself. No deep reason, I just be doing whatever sometimes.
    </p>
    <ul class="project-bullets">
      <li><strong>Implementation:</strong> the solver lives entirely in <code>js/game_manager.js</code> and doesn't touch any other game logic.</li>
      <li><strong>Results:</strong> it reaches 2048 and has reached 4096 in testing.</li>
    </ul>
    <div class="btn-row">
      <a class="btn btn-sm" href="https://github.com/sanchana-arun/2048-solver" target="_blank" rel="noopener">Code</a>
      <a class="btn btn-sm" href="{{ '/assets/2048-solver/index.html' | relative_url }}" target="_blank" rel="noopener">Play Fullscreen</a>
    </div>
    <div class="solver-controls">
      <button type="button" class="btn btn-sm" id="solver-2048-toggle">Pause</button>
      <button type="button" class="btn btn-sm" id="solver-2048-replay">Replay</button>
      <span class="solver-label" id="solver-2048-label">Loading…</span>
    </div>
  </div>
</article>

<!-- <article class="project-card">
  <div class="project-card-media">
    <div class="media-placeholder">Image / GIF placeholder</div>
  </div>
  <div class="project-card-content">
    <div class="project-card-header">
      <h3>[Project 4 Title]</h3>
      <span class="project-year">2026</span>
    </div>
    <p class="project-summary">
      Summary
    </p>
    <ul class="project-bullets">
      <li><strong>Approach:</strong> [Coming soon]</li>
      <li><strong>Outcome:</strong> [Coming soon]</li>
    </ul>
    <div class="tags">
      <span class="tag">Tag 1</span>
      <span class="tag">Tag 2</span>
    </div>
    <div class="btn-row">
      <a class="btn btn-sm" href="#" target="_blank" rel="noopener">Code</a>
      <a class="btn btn-sm" href="#">Report</a>
    </div>
  </div>
</article> -->

</section>
<!-- </div> -->

<script>
  (function () {
    const frame = document.getElementById("solver-2048-frame");
    const toggleBtn = document.getElementById("solver-2048-toggle");
    const replayBtn = document.getElementById("solver-2048-replay");
    const label = document.getElementById("solver-2048-label");
    if (!frame) return;

    let visible = false;
    let ready = false;
    let userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function send(action) {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage(
          { type: "2048-control", action: action },
          window.location.origin
        );
      }
    }

    function apply() {
      const play = visible && !userPaused;
      if (ready) send(play ? "play" : "pause");
      label.textContent = userPaused ? "Paused" : (visible ? "Playing" : "Paused (off-screen)");
      toggleBtn.textContent = userPaused ? "Play" : "Pause";
    }

    // The game announces itself on every load, including after Replay
    window.addEventListener("message", (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === "2048-ready") {
        ready = true;
        apply();
      }
    });

    // Only run while the card is on screen
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      apply();
    }, { threshold: 0.35 }).observe(frame.parentElement);

    toggleBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      apply();
    });

    replayBtn.addEventListener("click", () => {
      userPaused = false;
      ready = false;
      label.textContent = "Restarting…";
      send("replay");   // reloads the game; it then sends "ready" and apply() runs
    });
  })();
</script>