---
layout: page
title: Projects
permalink: /projects/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <h1>Projects</h1>
    <p class="lead">Neuroimaging algorithms, interactive demos, open-source infrastructure, and side projects.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn" href="https://github.com/sreekarchigurupati" target="_blank" rel="noopener">GitHub ↗</a>
    <a class="btn" href="{{ '/publications/' | relative_url }}">Publications →</a>
  </div>
</section>

<section class="band band--flush">
  <div class="band-head">
    <h2>Interactive showcases</h2>
  </div>

  <div class="spread-stack">
    <article class="spread">
      <a class="spread-media wipe-stage" data-wipe href="{{ '/sucor/' | relative_url }}" aria-label="SuCor interactive MRI distortion correction showcase">
        <img src="{{ '/assets/sucor/img/proof/distorted.webp' | relative_url }}" alt="Distorted diffusion MRI slice">
        <img class="wipe-after" src="{{ '/assets/sucor/img/proof/corrected.webp' | relative_url }}" alt="SuCor corrected diffusion MRI slice">
        <span class="wipe-rule" aria-hidden="true"></span>
        <span class="wipe-label wipe-label--l">Distorted</span>
        <span class="wipe-label wipe-label--r">SuCor</span>
      </a>
      <div class="spread-info">
        <div class="spread-index">
          <span>SuCor</span>
          <span>Optimal Transport · MRI</span>
        </div>
        <h3 class="spread-title"><a href="{{ '/sucor/' | relative_url }}">Undistort EPI in seconds.</a></h3>
        <p class="spread-desc">Closed-form optimal transport turns an opposite-PE b0 pair into an undistorted image and B0 fieldmap in seconds instead of minutes, with an interactive slice wipe viewer.</p>
        <div class="spread-cta">
          <a class="btn btn-primary" href="{{ '/sucor/' | relative_url }}">Open viewer →</a>
          <a class="btn" href="https://arxiv.org/abs/2603.16758" target="_blank" rel="noopener">arXiv ↗</a>
        </div>
      </div>
    </article>

    <article class="spread spread--reverse">
      <a class="spread-media" href="{{ '/bundlemind/' | relative_url }}" aria-label="BundleMind tractography showcase">
        <span class="spread-media-tag">BRAIN 2026 · On-Device</span>
        <video data-ambient-video muted loop playsinline preload="metadata" poster="{{ '/assets/bundlemind/poster.webp' | relative_url }}">
          <source src="{{ '/assets/bundlemind/demo.mp4' | relative_url }}" type="video/mp4">
        </video>
      </a>
      <div class="spread-info">
        <div class="spread-index">
          <span>BundleMind</span>
          <span>Tractography · Local LLM</span>
        </div>
        <h3 class="spread-title"><a href="{{ '/bundlemind/' | relative_url }}">Ask for a pathway, get streamlines.</a></h3>
        <p class="spread-desc">Ask for a white-matter pathway in plain language and render anatomically grounded streamlines locally, with no manual ROIs or cloud cluster.</p>
        <div class="spread-cta">
          <a class="btn btn-primary" href="{{ '/bundlemind/' | relative_url }}">Explore flythrough →</a>
        </div>
      </div>
    </article>

    <article class="spread">
      <a class="spread-media" href="{{ '/clairvoyant/' | relative_url }}" aria-label="Clairvoyant smart-glasses showcase">
        <span class="spread-media-tag">v0.2.0 · MIT</span>
        <video data-ambient-video muted loop playsinline preload="metadata" poster="{{ '/assets/clairvoyant/demo-poster.jpg' | relative_url }}">
          <source src="{{ '/assets/clairvoyant/demo.mp4' | relative_url }}" type="video/mp4">
        </video>
      </a>
      <div class="spread-info">
        <div class="spread-index">
          <span>Clairvoyant</span>
          <span>Android · Smart Glasses</span>
        </div>
        <h3 class="spread-title"><a href="{{ '/clairvoyant/' | relative_url }}">Approve Claude Code with a glance.</a></h3>
        <p class="spread-desc">Monitor running Claude Code sessions and approve tool permissions from smart glasses over a local LAN relay or Tailscale Funnel.</p>
        <div class="spread-cta">
          <a class="btn btn-primary" href="{{ '/clairvoyant/' | relative_url }}">View project →</a>
          <a class="btn" href="https://github.com/sreekarchigurupati/clairvoyant" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="band">
  <div class="band-head">
    <h2>Other projects</h2>
  </div>

  <div class="project-table">
    <a class="project-row" data-spotlight href="https://github.com/dipy/dipy" target="_blank" rel="noopener">
      <h3 class="project-name">DIPY</h3>
      <p class="project-sub">Core contributor and GSoC mentor for Diffusion Imaging in Python, including a 3D/4D volume comparison viewer and distortion correction tools.</p>
      <div class="project-right">
        <span class="tag-pill">Python</span>
        <span class="tag-pill">FURY</span>
        <span class="tag-pill">Open Source</span>
        <span class="project-ext" aria-hidden="true">↗</span>
      </div>
    </a>

    <div class="project-row" data-spotlight>
      <h3 class="project-name">Generalizable Brain MRI</h3>
      <p class="project-sub">Unified representations across parcellation, stroke detection, and segmentation, supported by the Jose Blakeley PhD Summer Research Award.</p>
      <div class="project-right">
        <span class="tag-pill">PyTorch</span>
        <span class="tag-pill">Foundation Models</span>
        <span class="tag-pill">MRI</span>
      </div>
    </div>

    <div class="project-row" data-spotlight>
      <h3 class="project-name">Catastrophic Forgetting in LLMs</h3>
      <p class="project-sub">Investigating lightweight experience replay and LoRA schedules to retain prior reasoning performance after domain fine-tuning.</p>
      <div class="project-right">
        <span class="tag-pill">LLaMA</span>
        <span class="tag-pill">LoRA</span>
        <span class="tag-pill">Continual Learning</span>
      </div>
    </div>

    <div class="project-row" data-spotlight>
      <h3 class="project-name">XMetal</h3>
      <p class="project-sub">Experimental X11 server for macOS backed by Apple Metal and GLX translation.</p>
      <div class="project-right">
        <span class="tag-pill">Rust</span>
        <span class="tag-pill">Metal</span>
        <span class="tag-pill">GLX</span>
      </div>
    </div>

    <div class="project-row" data-spotlight>
      <h3 class="project-name">Adaptive Object Tracking</h3>
      <p class="project-sub">Field-tested visual tracking pipeline for agricultural environments using adaptive SVM updating in C++.</p>
      <div class="project-right">
        <span class="tag-pill">OpenCV</span>
        <span class="tag-pill">SVM</span>
        <span class="tag-pill">C++</span>
      </div>
    </div>

    <div class="project-row" data-spotlight>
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
    <h2>GitHub</h2>
    <span class="band-meta">Recently updated</span>
  </div>
  <div id="github-repos" class="gh-grid" data-user="sreekarchigurupati" data-limit="6"></div>
</section>
