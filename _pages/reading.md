---
layout: page
title: Reading
permalink: /reading/
hide_title: true
---

{%- assign reading = site.data.reading -%}

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Library · Synced from Hardcover</p>
    <h1>Reading</h1>
    <p class="lead">What's open on the desk and what I've finished recently, synced automatically from <a href="https://hardcover.app" target="_blank" rel="noopener" style="color:var(--accent)">Hardcover</a>.</p>
  </div>
  {%- if reading.updated -%}
  <div class="page-hero-actions">
    <span class="tag-pill">Synced {{ reading.updated | date: "%b %-d, %Y" }}</span>
  </div>
  {%- endif -%}
</section>

<section class="band band--flush">
  <div class="band-head">
    <h2>Currently reading</h2>
    {%- if reading.current %}<span class="band-meta">{{ reading.current | size }} {% if reading.current.size == 1 %}book{% else %}books{% endif %}</span>{% endif -%}
  </div>
  {% include book-shelf.html books=reading.current empty="Between books at the moment." %}
</section>

<section class="band">
  <div class="band-head">
    <h2>Finished</h2>
    {%- if reading.read %}<span class="band-meta">{{ reading.read | size }} {% if reading.read.size == 1 %}book{% else %}books{% endif %}</span>{% endif -%}
  </div>
  {% include book-shelf.html books=reading.read empty="Nothing logged as finished yet." %}
</section>

{%- if reading.owned and reading.owned.size > 0 -%}
<section class="band">
  <div class="band-head">
    <h2>On the shelf</h2>
    <span class="band-meta">{{ reading.owned | size }} owned</span>
  </div>
  {% include book-shelf.html books=reading.owned empty="No copies logged as owned yet." %}
</section>
{%- endif -%}
