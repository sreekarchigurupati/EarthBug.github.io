---
title: "Talks"
layout: page
permalink: /talks/
hide_title: true
---

<section class="page-hero">
  <div class="page-hero-main">
    <p class="eyebrow">Speaking &amp; Workshops</p>
    <h1>Talks</h1>
    <p class="lead">Conference presentations, DIPY workshop sessions, and reading-group lectures.</p>
  </div>
  <div class="page-hero-actions">
    <a class="btn" href="{{ '/publications/' | relative_url }}">Publications →</a>
  </div>
</section>

{% assign talks_by_year = site.talks | sort: "date" | reverse | group_by_exp: "talk", "talk.date | date: '%Y'" %}
{% for year in talks_by_year %}
<section class="talks-year-group">
  <h2 class="talks-year">{{ year.name }}</h2>
  <div class="talks-grid">
    {% for talk in year.items %}
    <article class="talk-card{% unless talk.image %} talk-card--no-thumb{% endunless %}">
      {% if talk.image %}
      {% if talk.link.url %}
      <a class="talk-thumb" href="{{ talk.link.url }}"{% if talk.link.url contains '://' %} target="_blank" rel="noopener"{% endif %} aria-label="{{ talk.title | escape }}">
        <img src="{{ '/assets/imgs/talks/' | append: talk.image | relative_url }}" alt="{{ talk.title | escape }}" loading="lazy" />
      </a>
      {% else %}
      <div class="talk-thumb">
        <img src="{{ '/assets/imgs/talks/' | append: talk.image | relative_url }}" alt="{{ talk.title | escape }}" loading="lazy" />
      </div>
      {% endif %}
      {% endif %}
      <div class="talk-body">
        <p class="talk-venue">{{ talk.location }} · {{ talk.date | date: "%b %-d, %Y" }}</p>
        <h3 class="talk-title">{{ talk.title }}</h3>
        {% if talk.description %}<p class="talk-desc">{{ talk.description }}</p>{% endif %}
        {% if talk.link.url %}
        <div class="talk-actions">
          <a class="btn btn-sm" href="{{ talk.link.url }}"{% if talk.link.url contains '://' %} target="_blank" rel="noopener"{% endif %}>{{ talk.link.display | default: "Slides" }}{% if talk.link.url contains '://' %} ↗{% endif %}</a>
        </div>
        {% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
</section>
{% endfor %}
