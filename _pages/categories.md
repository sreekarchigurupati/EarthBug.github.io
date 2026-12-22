---
layout: page
title: Categories
permalink: /categories/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Blog Index</p>
    <h1>Categories</h1>
    <p class="lead">Posts grouped by category.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn btn-sm" href="{{ '/archive/' | relative_url }}">All posts</a>
    <a class="btn btn-sm" href="{{ '/tags/' | relative_url }}">Tags</a>
  </div>
</section>

{% include archives/by-taxonomy.html taxonomy="Categories" items=site.categories %}
