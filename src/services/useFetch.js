import { ref } from 'vue';
import axios from 'axios'

export default function useFetch() {
  const url = 'https://vue-coursework3-c50dd-default-rtdb.europe-west1.firebasedatabase.app/tasks';
  
  const data = ref(null);
  // const error = ref(null);
  const loading = ref(true);

  async function getData() {
    loading.value = true;
    try {
      const response = await axios.get(url);
      const tasks = response.data && Object.keys(response.data).map(key => {
        return {
          id: key,
          ...response.data[key]
        }
      });
      // data.value = tasks;
      console.log(tasks);
      
      return tasks; 
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false;
    }
  }

  async function addData(newData) {
    loading.value = true;
    try {
      const response = await axios.post(url+'.json', newData);
      // data.value = response.json();
      const firebaseData = response.json();
      console.log(firebaseData);
  
      console.log(response);
      
      // return response.data;
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false; 
    }
  }

  return { addData, getData };
}