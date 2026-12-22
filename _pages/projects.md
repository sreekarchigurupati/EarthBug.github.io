---
layout: page
title: Projects
permalink: /projects/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Work &amp; Open Source</p>
    <h1>Projects</h1>
    <p class="lead">Neuroimaging algorithms, interactive tools, open-source infrastructure, and side builds.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn" href="https://github.com/sreekarchigurupati" target="_blank" rel="noopener">GitHub ↗</a>
    <a class="btn" href="{{ '/publications/' | relative_url }}">Publications →</a>
  </div>
</section>

<section class="band band--flush">
  <div class="band-head">
    <h2>Interactive showcases</h2>
    <span class="band-meta">3 Featured Builds</span>
  </div>

  <div class="showcase-grid">
    <a class="showcase-card" href="{{ '/sucor/' | relative_url }}">
      <div class="showcase-media showcase-media--contain">
        <span class="showcase-badge">arXiv 2026 · MRI</span>
        <img src="{{ '/assets/sucor/img/proof/corrected.webp' | relative_url }}" alt="SuCor corrected diffusion MRI slice">
      </div>
      <div class="showcase-body">
        <div class="showcase-head">
          <h3 class="showcase-title">SuCor</h3>
          <span class="showcase-arrow" aria-hidden="true">↗</span>
        </div>
        <p class="showcase-desc">Susceptibility distortion correction via parameter-free optimal transport—25 seconds instead of 9 minutes, with an interactive slice wipe viewer.</p>
        <div class="showcase-tags">
          <span class="tag-pill">Optimal Transport</span>
          <span class="tag-pill">MRI</span>
          <span class="tag-pill">Python</span>
        </div>
      </div>
    </a>

    <a class="showcase-card" href="{{ '/clairvoyant/' | relative_url }}">
      <div class="showcase-media">
        <span class="showcase-badge">v0.2.0 · MIT</span>
        <img src="{{ '/assets/clairvoyant/demo-poster.jpg' | relative_url }}" alt="Clairvoyant running on smart glasses">
      </div>
      <div class="showcase-body">
        <div class="showcase-head">
          <h3 class="showcase-title">Clairvoyant</h3>
          <span class="showcase-arrow" aria-hidden="true">↗</span>
        </div>
        <p class="showcase-desc">Monitor running Claude Code sessions and approve tool permissions from smart glasses over a local relay or Tailscale Funnel.</p>
        <div class="showcase-tags">
          <span class="tag-pill">Android</span>
          <span class="tag-pill">Node / TS</span>
          <span class="tag-pill">Claude Code</span>
        </div>
      </div>
    </a>

    <a class="showcase-card" href="{{ '/bundlemind/' | relative_url }}">
      <div class="showcase-media">
        <span class="showcase-badge">BRAIN 2026 · Local LLM</span>
        <img src="{{ '/assets/bundlemind/poster.webp' | relative_url }}" alt="BundleMind tractography selection flythrough">
      </div>
      <div class="showcase-body">
        <div class="showcase-head">
          <h3 class="showcase-title">BundleMind</h3>
          <span class="showcase-arrow" aria-hidden="true">↗</span>
        </div>
        <p class="showcase-desc">Ask for a white-matter pathway in plain language and render anatomically grounded streamlines fully on-device.</p>
        <div class="showcase-tags">
          <span class="tag-pill">Tractography</span>
          <span class="tag-pill">On-Device LLM</span>
          <span class="tag-pill">DIPY / FURY</span>
        </div>
      </div>
    </a>
  </div>
</section>

<section class="band">
  <div class="band-head">
    <h2>Research &amp; engineering index</h2>
    <span class="band-meta">6 Additional Projects</span>
  </div>

  <div class="project-table">
    <a class="project-row" href="https://github.com/dipy/dipy" target="_blank" rel="noopener">
      <h3 class="project-name">DIPY</h3>
      <p class="project-sub">Core contributor &amp; GSoC mentor for Diffusion Imaging in Python—3D/4D comparison viewer, distortion correction, and neuroimaging tooling.</p>
      <div class="project-right">
        <span class="tag-pill">Python</span>
        <span class="tag-pill">FURY</span>
        <span class="tag-pill">Open Source</span>
        <span class="project-ext" aria-hidden="true">↗</span>
      </div>
    </a>

    <div class="project-row">
      <h3 class="project-name">Generalizable Brain MRI</h3>
      <p class="project-sub">Unified representations across parcellation, stroke detection, and segmentation—supported by the Jose Blakeley PhD Summer Research Award.</p>
      <div class="project-right">
        <span class="tag-pill">PyTorch</span>
        <span class="tag-pill">Foundation Models</span>
        <span class="tag-pill">MRI</span>
      </div>
    </div>

    <div class="project-row">
      <h3 class="project-name">Catastrophic Forgetting in LLMs</h3>
      <p class="project-sub">Investigating lightweight experience replay and LoRA schedules to retain prior reasoning performance after domain fine-tuning.</p>
      <div class="project-right">
        <span class="tag-pill">LLaMA</span>
        <span class="tag-pill">LoRA</span>
        <span class="tag-pill">Continual Learning</span>
      </div>
    </div>

    <div class="project-row">
      <h3 class="project-name">XMetal</h3>
      <p class="project-sub">Experimental X11 server for macOS backed by Apple Metal and GLX translation.</p>
      <div class="project-right">
        <span class="tag-pill">Rust</span>
        <span class="tag-pill">Metal</span>
        <span class="tag-pill">GLX</span>
      </div>
    </div>

    <div class="project-row">
      <h3 class="project-name">Adaptive Object Tracking</h3>
      <p class="project-sub">Field-tested visual tracking pipeline for agricultural environments using adaptive SVM updating in C++.</p>
      <div class="project-right">
        <span class="tag-pill">OpenCV</span>
        <span class="tag-pill">SVM</span>
        <span class="tag-pill">C++</span>
      </div>
    </div>

    <div class="project-row">
      <h3 class="project-name">Raga Detection</h3>
      <p class="project-sub">Music information retrieval pipeline classifying Carnatic ragas from microtonal pitch contours.</p>
      <div class="project-right">
        <span class="tag-pill">Audio</span>
        <span class="tag-pill">MIR</span>
        <span class="tag-pill">SVM</span>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="band-head">
    <h2>Live from GitHub</h2>
    <span class="band-meta">Recently updated public repositories</span>
  </div>
  <div id="github-repos" class="gh-grid" data-user="sreekarchigurupati" data-limit="6"></div>
</section>
