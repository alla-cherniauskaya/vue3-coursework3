<template>
  <span :class="['badge', `${type}`]">{{ getStatusName(type) }}</span>
</template>
<script>
import {defineComponent} from 'vue'
export default defineComponent({
  props: {
    type: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const getStatusName = function(type) {
      switch (type) {
        case 'active':
          return 'Активен'
        case 'done':
          return 'Завершен'
        case 'cancelled':
          return 'Отменен'
        case 'onwork':
          return 'Выполняется'
        default:
          return 'Неизвестный статус'
      }
    }
    return {
      getStatusName
    }
  }
})
</script>
