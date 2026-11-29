<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

interface Task {
  id: number
  title: string
  completed: boolean
}

const completedTasks = ref<Task[]>([])
const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const response = await fetch('/tasks')
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const tasks: Task[] = await response.json()
    completedTasks.value = tasks.filter((task) => task.completed)
  } catch {
    errorMessage.value = 'Impossible de charger les tâches terminées.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main>
    <h1>Tâches terminées</h1>
    <RouterLink to="/">Toutes les tâches</RouterLink>

    <p v-if="isLoading">Chargement…</p>
    <p v-else-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p v-else-if="completedTasks.length === 0">Aucune tâche terminée.</p>
    <ul v-else>
      <li v-for="task in completedTasks" :key="task.id">{{ task.title }}</li>
    </ul>
  </main>
</template>

<style scoped>
main {
  max-width: 36rem;
  margin: 3rem auto;
  padding: 0 1rem;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  margin-bottom: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: white;
  overflow-wrap: anywhere;
}
</style>