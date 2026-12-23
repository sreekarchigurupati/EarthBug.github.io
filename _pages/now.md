---
layout: page
title: Now
permalink: /now/
hide_title: true
---

{%- assign reading = site.data.reading -%}

<section class="page-hero">
  <div class="page-hero-main">
    <h1>Now</h1>
    <p class="lead">What I'm working on, reading, and paying attention to.</p>
  </div>
  <div class="page-hero-actions">
    <span class="tag-pill">Updated {{ site.time | date: "%B %Y" }}</span>
  </div>
</section>

<section class="band band--flush">
  <div class="now-grid">
    <div class="now-prose">
      <p>Working on <strong>language models for tractography</strong>, building on-device systems that turn plain-language anatomical queries into grounded white-matter streamlines.</p>
      <p>Also TA'ing a graduate medical imaging course and writing up notes on projects as they wrap up.</p>
      <p>Starting to think about <strong>what comes next after the PhD</strong>. Always glad to talk with academic labs and industry research teams working on neuroimaging, medical AI, or brain-inspired models.</p>
    </div>

    <aside class="now-panel">
      <div class="now-row" style="border-top:0;padding-top:0">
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
        <span class="v">A.R. Rahman, Kannae Kanmaniye</span>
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
