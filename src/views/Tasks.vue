<template>
  <h1 v-if="!tasks.length" class="text-white center">Задач пока нет</h1>
  <template v-else>
    <h3 class="text-white">Всего активных задач: {{activeTasksLength}}</h3>
    <div class="card"
         v-for="task in tasks" :key="task.id"
         @click="navigateToTask(task.id)">
      <h2 class="card-title">
        {{task.title}}
        <AppStatus :type="task.status" /> //'done' /'badge' 
      </h2>
      <p>
        <strong>
          <small>
            {{new Date(task.date).toLocaleDateString()}}
          </small>
        </strong>
      </p>
      <button class="btn primary">Посмотреть</button>
    </div>
  </template>
</template>

<script>
import {ref} from 'vue'
import AppStatus from '../components/AppStatus'
import useFetch from '../services/useFetch'
import {useRouter} from 'vue-router'

export default {
  components: {AppStatus},
  async setup() {
    const router = useRouter()
    const tasks = ref(null)
    try {
     const tasksRes = await useFetch().getData();
     tasks.value = ref(tasksRes)
      } catch(e) {
        console.error(e)
        }
    console.log(tasks);
    
    const activeTasksLength = tasks?.filter(task => task.status === 'active')?.length || 0;
    const navigateToTask = function(taskId) {
      router.push({
        path: '/task',
        params: {taskId}
      })
    }
    return {
      tasks, 
      activeTasksLength,
      navigateToTask
    }
  }
}
</script>
