<template v-if="!loading">
  <template v-if="tasks.length">
    <h3 class="text-white">Всего активных задач: {{activeTasksLength}}</h3>
    <div class="card"
         v-for="task in tasks" :key="task.id"
         @click="navigateToTask(task.id)">
      <h2 class="card-title">
        {{task.title}}
        <AppStatus :type="task.status" />
      </h2>
      <p>
        <strong>
          <small>
            {{new Date(task.date).toLocaleDateString('de-DE')}}
          </small>
        </strong>
      </p>
      <button class="btn primary">Посмотреть</button>
    </div>
  </template>
  <h1 v-cloak v-else class="text-white center">Задач пока нет</h1>

</template>

<script>
import {ref, onMounted, computed} from 'vue'
import AppStatus from '../components/AppStatus'
import useFetch from '../services/useFetch'
import {useRouter} from 'vue-router'
import {useStore} from 'vuex'

export default {
  components: {AppStatus},
  setup() {
    const router = useRouter()
    const tasks = ref([])
    const store = useStore()
    const loading = ref(true)
    const activeTasksLength = computed(() => store.getters.tasksNumberValue)

    const navigateToTask = function(taskId) {
      router.push({
        path: '/task/' + taskId,
        param: {
          task: JSON.stringify(tasks.value.find(task => task.id === taskId))
        }
      })
    }

    onMounted(async () => {
      try {
        const tasksRes = await useFetch().getData();
        store.commit('updateTaskNumber', {tasksNumber: tasksRes.length})
        tasks.value = tasksRes || []
        loading.value = false
      } catch (e) {
        console.error(e)
        loading.value = false
      }
    })

    return {
      tasks,
      activeTasksLength,
      loading,
      navigateToTask,
    }
  }
}
</script>
