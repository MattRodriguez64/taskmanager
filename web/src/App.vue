<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Task } from './task'
import { RouterLink } from 'vue-router'


const tasksUrl = '/tasks'
// ref : valeur réactive, vue mettra à jour l'affichage automatiquement
// si la valeur change
const tasks = ref<Task[]>([])
const title = ref('')
const isReady = ref(false)
const isLoading = ref(false)
const isSaving = ref(false)
const errorMessage = ref('')
const editingId = ref<number | null>(null)
const editedTitle = ref('')


async function readApiError(response: Response, fallback: string) : Promise<string> {
  // fallback c'est le msg de secours
  // 
  if (response.status !== 400 && response.status !== 404) {
    return fallback
  }

  // On essaie de lire le JSON
  const body: { message?: unknown } | null =
    await response.json().catch(() => null)

  // On vérifie que le message est bien du texte
  if (typeof body?.message === 'string' && body.message.trim() !== '') {
    return body.message
  }

  return fallback
}

async function loadTasks() {
  if (isLoading.value) {
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  try {
    // Requetage HTTP : par défaut fecth fait un GET
    const response = await fetch(tasksUrl)

    if (!response.ok) {
      errorMessage.value = await readApiError(response, 'Impossible de charger les tâches.')
      return
    }

    tasks.value = await response.json()
    isReady.value = true
  } catch {
    errorMessage.value = 'Impossible de charger les tâches.'
  } finally {
    isLoading.value = false
  }
}
async function addTask() {
  const cleanTitle = title.value.trim()

  if (!isReady.value || isSaving.value) {
    return
  }

  if(cleanTitle === '') {
    errorMessage.value = 'Saisir un titre!'
    return
  }

  isSaving.value = true
  errorMessage.value = ''

  try {
    // on prépare la requête POST
    // JSON.stringify() : transforme les infos en JSON
    const response = await fetch(tasksUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: cleanTitle }),
    })

    if (!response.ok) {
      errorMessage.value = await readApiError(response, 'Impossible d’ajouter la tâche.')
      return
    }

    // On attend la réponse
    const savedTask: Task = await response.json()
    tasks.value.push(savedTask)
    title.value = ''
  } catch {
    errorMessage.value = 'Impossible d’ajouter la tâche.'
  } finally {
    isSaving.value = false
  }
}

function startEditing(task: Task) {
  editingId.value = task.id
  editedTitle.value = task.title
  errorMessage.value = ''
}

function closeEditor() {
  editingId.value = null
  errorMessage.value = ''
}

async function updateTask(
  id: number,
  changes: { title?: string; completed?: boolean },
) {
  if (isSaving.value) {
    return
  }

  if (changes.title === '') {
    errorMessage.value = 'Saisis un titre.'
    return
  }

  isSaving.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(`${tasksUrl}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    })

    if (!response.ok) {
      errorMessage.value = await readApiError(response, 'Impossible de modifier la tâche.')
      return
    }

    const updatedTask: Task = await response.json()
    // On crée une map avec les infos reçues
    tasks.value = tasks.value.map((task) => task.id === id ? updatedTask : task)

    if (editingId.value === id) {
      closeEditor()
    }
  } catch {
    errorMessage.value = 'Impossible de modifier la tâche.'
  } finally {
    isSaving.value = false
  }
}

async function deleteTask(id: number) {
  if (isSaving.value) {
    return
  }

  isSaving.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(`${tasksUrl}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      errorMessage.value = await readApiError(response, 'Impossible de supprimer la tâche.')
      return
    }

    // Conserve les lignes qui respectent les conditions du filter
    tasks.value = tasks.value.filter((task) => task.id !== id)
  } catch {
    errorMessage.value = 'Impossible de supprimer la tâche.'
  } finally {
    isSaving.value = false
  }
}


// lance loadTasks quand le composant s'affiche
onMounted(loadTasks)
</script>
// Dans template on va afficher les valeurs
<template>
  <main>
    <h1>TaskManager</h1>
    <RouterLink to="/terminees" class="secondary completed-button">
      Voir les tâches terminées
    </RouterLink>

    <form novalidate @submit.prevent="addTask">
      <!-- @submit : Ecoute l'envoie,
      // prevent : empeche le rechargement de la page
      // addTask : fonction crée dans la partie script qui nettoie le titre -->
      <label for="task-title">Nouvelle tâche</label>
      <div class="form-row">
        <!-- relie le champ title à la valeur rentrée -->
         <!-- :disabled permet de désactiver un élément selon une condition
          On attend que la liste soit chargée et on bloque pendant l'envoie d'un
          nouvel élément -->
        <input id="task-title" v-model="title" type="text" :disabled="isSaving" required />
        <button type="submit" :disabled="!isReady || isSaving">Ajouter</button>
      </div>
    </form>

    <!-- On affiche un message d'erreur si une erreur est levée-->
    <!-- <p v-if="errorMessage" role="alert">{{ errorMessage }}</p> -->
    <p v-if="isLoading">Chargement des tâches…</p>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>

    <button v-if="!isReady && !isLoading && errorMessage"
      type="button"
      class="secondary"
      @click="loadTasks">Réessayer</button>

    <p v-if="isReady && tasks.length === 0">Aucune tâche pour le moment.</p>

    <ul>
      <li v-for="task in tasks" :key="task.id">
        <!-- Affiche le formulaire pour la task sélectionnée -->
         <!-- novalidate permet à Vue de traiter l'envoie même si
          le champ est vide-->
        <form
          v-if="editingId === task.id"
          novalidate
          @submit.prevent="updateTask(task.id, { title: editedTitle.trim() })"
        >
          <label for="edited-title">Nouveau titre</label>
          <div class="form-row">
            <input
              id="edited-title"
              v-model="editedTitle"
              type="text"
              :disabled="isSaving"
              required
            />
            <button type="submit" :disabled="isSaving">Enregistrer</button>
            <!-- @click : On déclenche l'action au click-->
            <button
              type="button"
              class="secondary"
              :disabled="isSaving"
              @click="closeEditor"
            >
              Annuler
            </button>
          </div>
        </form>

        <!-- Affiche la ligne et ses boutons sinon-->
        <template v-else>
          <div class="task-summary">
            <span>{{ task.title }}</span>
            <small>{{ task.completed ? 'Terminée' : 'À faire' }}</small>
          </div>
          <div class="task-actions">
            <button
              type="button"
              class="secondary"
              :disabled="isSaving"
              @click="updateTask(task.id, { completed: !task.completed })"
            >
              {{ task.completed ? 'Remettre à faire' : 'Terminer' }}
            </button>
            <button
              type="button"
              class="secondary"
              :disabled="isSaving || editingId !== null"
              @click="startEditing(task)"
            >
              Renommer
            </button>
            <button
              type="button"
              class="danger"
              :disabled="isSaving"
              @click="deleteTask(task.id)"
            >
              Supprimer
            </button>
          </div>
        </template>
      </li>
    </ul>
  </main>
</template>

<style scoped>
:global(body) {
  margin: 0;
  background: #f4f6fa;
  color: #172238;
  font-family: system-ui, sans-serif;
}

main {
  max-width: 36rem;
  margin: 3rem auto;
  padding: 0 1rem;
}

form {
  display: grid;
  gap: 0.5rem;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

input,
button {
  padding: 0.65rem 0.85rem;
  border-radius: 0.5rem;
  font: inherit;
}

input {
  flex: 1 1 12rem;
  min-width: 0;
  border: 1px solid #7b879c;
}

button {
  border: 0;
  background: #1d4ed8;
  color: white;
  cursor: pointer;
}

ul {
  display: grid;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: white;
}

.task-summary,
.task-actions {
  display: flex;
  gap: 0.5rem;
}

.task-summary {
  justify-content: space-between;
}

.task-actions {
  flex-wrap: wrap;
}

.secondary {
  background: #e5ebf6;
  color: #172238;
}

.danger {
  background: #b91c1c;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

li span {
  overflow-wrap: anywhere;
}

small {
  flex-shrink: 0;
  color: #4b5563;
}

.completed-button {
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.5rem;
  text-decoration: none;
}

</style>
