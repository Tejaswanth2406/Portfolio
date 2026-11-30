<script setup>
const papers = [
  {
    title: 'Transcendence: A Computational and Philosophical Framework for Recursive Epistemic Self-Improvement',
    source: 'Zenodo',
    href: 'https://zenodo.org/records/21310377',
    featured: true,
  },
  {
    title: 'PIRIA: A Physics-Inspired Relational Intelligence Architecture for Trust-Bounded Cognitive Graph Systems',
    source: 'Academia.edu',
    href: 'https://www.academia.edu/170349228/PIRIA_A_Physics_Inspired_Relational_Intelligence_Architecture_for_Trust_Bounded_Cognitive_Graph_Systems',
    featured: false,
  },
  {
    title: 'Cognitive Architecture for Emergent Artificial Intelligence through Entropy-Guided Self-Optimization',
    source: 'Zenodo',
    href: 'https://zenodo.org/records/21282376',
    featured: false,
  },
]

const profiles = [
  {
    label: 'ORCID',
    href: 'https://orcid.org/my-orcid?orcid=0009-0009-1962-0377',
  },
  {
    label: 'OpenAIRE',
    href: 'https://explore.openaire.eu/my-orcid-links',
  },
  {
    label: 'Academia.edu',
    href: 'https://independent.academia.edu/TejaswanthSurisetty',
  },
]
</script>

<template>
  <div class="research-publications">
    <header class="research-publications__header">
      <p class="research-publications__eyebrow">Research output / Open access</p>
      <div class="research-publications__intro">
        <h2>
          Research<br>
          <span>Publications</span>
        </h2>
        <p>
          Technical papers and evidence-backed analysis on security, intelligent systems, and emerging technology.
        </p>
      </div>
    </header>

    <div class="research-publications__papers" aria-label="Selected publications">
      <article
        v-for="paper in papers"
        :key="paper.href"
        class="research-publications__paper"
        :class="{ 'research-publications__paper--featured': paper.featured }"
      >
        <p class="research-publications__source">{{ paper.source }}</p>
        <h3>{{ paper.title }}</h3>
        <a :href="paper.href" target="_blank" rel="noopener noreferrer">
          Read paper <span aria-hidden="true">↗</span>
        </a>
      </article>
    </div>

    <footer class="research-publications__footer">
      <nav class="research-publications__profiles" aria-label="Research profiles">
        <a
          v-for="profile in profiles"
          :key="profile.label"
          :href="profile.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ profile.label }} <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <a class="research-publications__archive" href="publications.html">
        Full publication directory <span aria-hidden="true">→</span>
      </a>
    </footer>
  </div>
</template>
