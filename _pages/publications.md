---
layout: archive
title: "Publications"
permalink: /publications/
---

A complete list is on [Google Scholar](https://scholar.google.com/citations?user=0jB6ICsAAAAJ&hl=en).

\* equal contribution
{: .pub-note}

{% assign pubs_by_year = site.data.publications | group_by: "year" %}
<div class="pub-grid">
{% for group in pubs_by_year %}<h2 class="pub-grid__year">{% if group.name == "" or group.name == nil %}In press{% else %}{{ group.name }}{% endif %}</h2>{% for pub in group.items %}{% include publication-card.html pub=pub %}{% endfor %}{% endfor %}
</div>
