---
layout: page
title: Ridiculous things in tech
permalink: /peeves/
hide_title: true
---

{%- assign entries = site.data.ridiculous -%}
{%- assign fixed_items = entries | where: "fixed", true -%}
{%- assign fixed_count = fixed_items | size -%}
{%- assign total_count = entries | size -%}
{%- assign unfixed_count = total_count | minus: fixed_count -%}

<section class="page-hero">
  <div class="page-hero-main">
    <h1>Ridiculous things in tech</h1>
    <p class="lead">Small software decisions that somehow shipped and never got fixed.</p>
  </div>
  {%- if entries and entries.size > 0 -%}
  <div class="page-hero-actions">
    <span class="ridic-status ridic-status--unfixed"><i aria-hidden="true"></i>{{ unfixed_count }} unfixed</span>
    {%- if fixed_count > 0 -%}
    <span class="ridic-status ridic-status--fixed"><i aria-hidden="true"></i>{{ fixed_count }} fixed</span>
    {%- endif -%}
  </div>
  {%- endif -%}
</section>

<section class="band band--flush">
  {%- if entries and entries.size > 0 -%}
  <ol class="ridic-list" reversed>
    {%- for item in entries -%}
    {%- assign idx = entries.size | minus: forloop.index0 -%}
    <li class="ridic-item{% if item.fixed == true %} ridic-item--fixed{% endif %}" data-spotlight>
      <div class="ridic-meta">
        <div class="ridic-meta-top">
          <span class="ridic-num">#{{ idx }}</span>
          {%- if item.fixed == true -%}
          <span class="ridic-status ridic-status--fixed"><i aria-hidden="true"></i>Fixed{% if item.fixed_date %} · {{ item.fixed_date | date: "%b %Y" }}{% endif %}</span>
          {%- else -%}
          <span class="ridic-status ridic-status--unfixed"><i aria-hidden="true"></i>Unfixed</span>
          {%- endif -%}
        </div>
        {%- if item.date -%}
        <time class="ridic-date" datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: "%b %-d, %Y" }}</time>
        {%- endif -%}
        {%- if item.tags and item.tags.size > 0 -%}
        <div class="ridic-tags">
          {%- for tag in item.tags -%}
          <span class="tag-pill">{{ tag | escape }}</span>
          {%- endfor -%}
        </div>
        {%- endif -%}
      </div>

      <div class="ridic-body">
        <div class="ridic-head">
          <h2>{{ item.title | escape }}</h2>
          {%- if item.keys and item.keys.size > 0 -%}
          <div class="kbd-combo" aria-label="Shortcut: {{ item.keys | join: ' + ' }}">
            {%- for k in item.keys -%}<kbd>{{ k | escape }}</kbd>{% unless forloop.last %}<span class="kbd-plus" aria-hidden="true">+</span>{% endunless %}{%- endfor -%}
          </div>
          {%- endif -%}
        </div>
        {%- if item.note -%}
        <div class="ridic-note">{{ item.note | markdownify }}</div>
        {%- endif -%}
        {%- if item.url -%}
        <a class="ridic-link" href="{{ item.url }}" target="_blank" rel="noopener">Reference ↗</a>
        {%- endif -%}
      </div>
    </li>
    {%- endfor -%}
  </ol>
  {%- else -%}
  <p class="book-empty">Nothing logged yet.</p>
  {%- endif -%}
</section>
