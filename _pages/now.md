---
layout: page
title: Now
permalink: /now/
hide_title: true
---

{%- assign reading = site.data.reading -%}

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Current Focus</p>
    <h1>Now</h1>
    <p class="lead">What I'm working on, reading, and paying attention to right now.</p>
  </div>
  <div class="page-hero-actions">
    <span class="tag-pill">Updated {{ site.time | date: "%B %Y" }}</span>
  </div>
</section>

<section class="band band--flush">
  <div class="now-grid">
    <div class="now-prose">
      <p>Deep in <strong>language models for tractography</strong>—building on-device systems that turn natural-language anatomical queries into grounded white-matter streamlines.</p>
      <p>On the side, <strong>TA'ing a graduate medical imaging course</strong>, writing up notes on projects as they ship, and refining this site into a cleaner record of research and builds.</p>
      <p>Preparing for a summer internship at a stealth AI startup developing <strong>alternatives to LLMs grounded in neuroscientific principles</strong>.</p>
    </div>

    <aside class="now-panel">
      <p class="now-panel-head">Current snapshot</p>
      <div class="now-row">
        <span class="k">Reading</span>
        <span class="v">
          {%- if reading.current and reading.current.size > 0 -%}
            {%- for b in reading.current -%}
              <a href="{{ b.url | default: '/reading/' }}"{% if b.url %} target="_blank" rel="noopener"{% endif %}>{{ b.title | escape }}</a>{% unless forloop.last %}<br>{% endunless %}
            {%- endfor -%}
          {%- else -%}
            <a href="{{ '/reading/' | relative_url }}">See reading shelf</a>
          {%- endif -%}
        </span>
      </div>
      <div class="now-row">
        <span class="k">Listening</span>
        <span class="v">A.R. Rahman — Kannae Kanmaniye</span>
      </div>
      <div class="now-row">
        <span class="k">Training</span>
        <span class="v">Qwen2.5-7B-Instruct / push-pull-legs</span>
      </div>
      <div class="now-row">
        <span class="k">Avoiding</span>
        <span class="v">Twitter, mostly</span>
      </div>
      <div class="now-row">
        <span class="k">Coffee</span>
        <span class="v">The Brothers Karamelzov latte</span>
      </div>
      <div class="now-row">
        <span class="k">Location</span>
        <span class="v">Bloomington, Indiana</span>
      </div>
    </aside>
  </div>
</section>
