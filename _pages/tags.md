---
layout: page
title: Tags
permalink: /tags/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Blog Index</p>
    <h1>Tags</h1>
    <p class="lead">Posts grouped by topic tag.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn btn-sm" href="{{ '/archive/' | relative_url }}">All posts</a>
    <a class="btn btn-sm" href="{{ '/categories/' | relative_url }}">Categories</a>
  </div>
</section>

{% include archives/by-taxonomy.html taxonomy="Tags" items=site.tags %}
