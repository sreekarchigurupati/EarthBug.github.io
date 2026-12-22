---
layout: page
title: Blog
permalink: /archive/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Writing</p>
    <h1>Blog</h1>
    <p class="lead">Engineering notes, project write-ups, and travelogues.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn btn-sm" href="{{ '/categories/' | relative_url }}">Categories</a>
    <a class="btn btn-sm" href="{{ '/tags/' | relative_url }}">Tags</a>
    <a class="btn btn-sm" href="{{ '/feed.xml' | relative_url }}">RSS</a>
  </div>
</section>

{% include blog-list.html %}
