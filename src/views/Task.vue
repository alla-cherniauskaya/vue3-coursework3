<template>
  <div class="card" v-if="task && !loadingData" v-cloak>
    <h2>{{task.title}}</h2>
    <p><strong>Статус</strong>: <AppStatus :type="task.status" /></p>
    <p><strong>Дедлайн</strong>: {{ new Date(task.date).toLocaleDateString('de-DE') }}</p>
    <p><strong>Описание</strong>: {{task.description}}</p>
    <div>
      <button class="btn" @click="setStatus('onwork')">Взять в работу</button>
      <button class="btn primary" @click="setStatus('done')">Завершить</button>
      <button class="btn danger" @click="setStatus('cancelled')">Отменить</button>
    </div>
  </div>
  <h3 class="text-white center" v-else-if="!loadingData && !task" v-cloak>
    Задачи с id = <strong>{{$route.params.taskId}}</strong> нет.
  </h3>
</template>

<script>
import AppStatus from '../components/AppStatus'
import {defineComponent, ref, onMounted} from 'vue'
import {useRoute} from 'vue-router'
import useFetch from '../services/useFetch'

export default defineComponent({
  setup() {
    const task = ref(null)
    const route = useRoute()
    const loadingData = ref(true)

    async function setStatus(status) {
      task.value.status = status
      await useFetch().updateData(task.value.id, task.value)
    }

    onMounted(async () => {
      const data = await useFetch().getData()
      task.value = data.find(task => task.id === route.params.taskId)
      loadingData.value = false          
    })
      return {
        task, loadingData, setStatus
      }
  
  },
  components: {AppStatus}
})
</script>
