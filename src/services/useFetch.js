import { ref } from 'vue';
import axios from 'axios'

export default function useFetch() {
  const url = 'https://vue-coursework3-c50dd-default-rtdb.europe-west1.firebasedatabase.app/tasks.json';
  
  const data = ref(null);
  // const error = ref(null);
  const loading = ref(true);

  async function getData() {
    loading.value = true;
    try {
      const {response} = await axios.get(url);
      if(response) {
        const people = Object.keys(response.data).map(key => {
          return {
            id: key,
            ...response.data[key]
          }
        });
      }
      console.log(data.value);
      data.value = response.data;
      
      return response.data;
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false;
    }
  }

  async function addData(newData) {
    loading.value = true;
    try {
      const response = await axios.post(url, newData);
      data.value = response.data;
      return response.data;
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false; 
    }
  }

  return { addData, getData };
}