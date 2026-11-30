<script setup>
import { ref } from 'vue'
import projects from './projects.js'

const activeProject = ref(null)

function clearActiveProject() {
  activeProject.value = null
}

function clearActiveProjectWhenFocusLeaves(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    clearActiveProject()
  }
}
</script>

<template>
  <div
    class="hover-members"
    data-idle-text="MY WORK"
    aria-label="Project hover showcase"
    @mouseleave="clearActiveProject"
    @focusout="clearActiveProjectWhenFocusLeaves"
  >
    <div class="hover-members-bg" aria-hidden="true">
      <span class="hover-members-label">MY WORK</span>
    </div>
    <div class="hover-members-row" :class="{ 'has-active': activeProject }">
      <a
        v-for="project in projects"
        :key="project.name"
        class="work-card"
        :class="{ 'is-active': activeProject && activeProject.name === project.name }"
        :href="project.href"
        :target="project.external ? '_blank' : null"
        :rel="project.external ? 'noopener noreferrer' : null"
        :data-work-name="project.name"
        :data-work-role="project.role"
        @mouseenter="activeProject = project"
        @focus="activeProject = project"
      >
        <img :src="project.image" :alt="`${project.name} project preview`" loading="lazy" decoding="async">
        <span class="work-card-title">{{ project.name }}</span>
      </a>
    </div>
    <div
      class="hover-members-detail"
      :class="{ 'hover-members-idle': !activeProject }"
      aria-live="polite"
    >
      <span class="hover-members-name">{{ activeProject ? activeProject.name : 'Hover to reveal' }}</span>
      <span class="hover-members-role">{{ activeProject ? activeProject.role : '' }}</span>
    </div>
  </div>
</template>
