---
layout: base
---

<section class="hero-grid">
  <div>
    <div class="hero-kicker">B.Tech CSE, IIT Bombay ’26</div>
    <h1>Sanchana Arun</h1>
    <p class="hero-bio">
      bio
    </p>
    <div class="btn-row">
      <a class="btn" href="/assets/cv.pdf" target="_blank" rel="noopener">Curriculum Vitae ↗</a>
      <a class="btn" href="https://github.com/sanchana-arun" target="_blank" rel="noopener">GitHub</a>
      <a class="btn" href="mailto:sanchanaarun21@gmail.com">Email</a>
      <a class="btn" href="https://linkedin.com/in/sanchana-arun" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>

  <div class="hero-photo-wrap">
    <div class="photo-placeholder">Photo</div>
  </div>
</section>

<section class="featured-project">
  <header class="project-header">
    <span class="project-tag">Featured Research</span>
    <h1>Powered Hip Prosthesis: Biomechanical &amp; Power Analysis</h1>
    <div class="project-links">
      <a href="https://github.com/sanchana-arun/prosthetic-joints-power-analysis" target="_blank" rel="noopener">GitHub Repo</a>
      <a href="{{ '/assets/docs/Power_Condumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Download PDF</a>
    </div>
  </header>

  <div class="project-media" style="width: 100%; margin: 1.5rem 0;">
    <video controls playsinline preload="metadata" style="width: 100%; max-width: 100%; height: auto; display: block; border-radius: 6px; background: #000;">
      <source src="{{ '/assets/videos/walk_video_3joints.mp4' | relative_url }}" type="video/mp4">
      Your browser does not support embedded videos.
      <a href="{{ '/assets/videos/walk_video_3joints.mp4' | relative_url }}">Download the video</a>.
    </video>
  </div>

  <!-- Abstract -->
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

  <div class="project-pdf" style="width: 100%; margin: 1.5rem 0;">
    <div class="pdf-header" style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.5rem;">
      <h2>Technical Report</h2>
      <a class="pdf-open-link" href="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Open in new tab ↗</a>
    </div>

    <object class="pdf-viewer"
            data="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}#view=FitH"
            type="application/pdf"
            style="width: 100%; height: 800px; display: block; border: 1px solid #d3cbb7; border-radius: 6px;">
      <div class="pdf-fallback">
        <p>Inline PDF viewing isn't supported on this browser.</p>
        <a href="{{ '/assets/docs/Power_Consumption_Analysis_Report.pdf' | relative_url }}" target="_blank" rel="noopener">Open the PDF report directly</a>
      </div>
    </object>
  </div>
  
</section>

<hr class="section-divider">

<h2 id="research">Research <span class="section-tag">Publications &amp; Preprints</span></h2>

<div class="pub-item">
  <div class="pub-meta">Manuscript in Preparation · IIT Bombay · 2026</div>
  <h3 class="pub-title">[Paper Title: To be decided]</h3>
  <div class="pub-authors"><strong>Sanchana Arun</strong>, []</div>
  <p class="pub-abstract">
    Abstract - coming soon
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
</article>

<h2 id="contact">Contact <span class="section-tag">Get in Touch</span></h2>

<div class="contact-box">
  <p>Something in contact box.</p>
  <div class="btn-row">
    <a class="btn" href="mailto:sanchanaarun21@gmail.com">sanchanaarun21@gmail.com</a>
    <a class="btn" href="https://github.com/sanchana-arun" target="_blank" rel="noopener">GitHub</a>
  </div>
</div>