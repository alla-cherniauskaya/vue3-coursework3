<template>
  <form class="card" @submit.prevent="submitForm">
    <h1>Создать новую задачу</h1>
    <div class="form-control">
      <label for="title">Название</label>
      <input type="text" v-model="title" id="title">
    </div>

    <div class="form-control">
      <label for="date">Дата дэдлайна</label>
      <input type="date" v-model="date" id="date">
    </div>

    <div class="form-control">
      <label for="description">Описание</label>
      <textarea id="description" v-model="description"></textarea>
    </div>

    <button type="submit" class="btn primary" :disabled="!isFormValid">Создать</button>
  </form>
</template>


<script>
 import {defineComponent, computed, ref} from 'vue'
 import {useRouter} from 'vue-router'
 import useFetch from '../services/useFetch'

 export default defineComponent({
    setup() {
      const router = useRouter()
      const {addData} = useFetch()
      const title = ref('')
      const date = ref(null)
      const description = ref('')
      const isFormValid = computed(() => {
        return !!title.value.length && !!date.value && !!description.value.length
      })
      
      const submitForm = async () => {
        if (isFormValid.value) {
          await addData({
            title: title.value,
            date: date.value,
            description: description.value,
            status: 'cancelled'
          })
          router.push('/')
        }
      }
   
      return {
        title, date, description,
        isFormValid,
        submitForm,
      }
    },
 })
</script>