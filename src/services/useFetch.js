import axios from 'axios'

export default function useFetch() {
  const url = 'https://vue-coursework3-c50dd-default-rtdb.europe-west1.firebasedatabase.app/tasks';
  // const error = ref(null);

  async function getData() {
    try {
      const response = await axios.get(url+'.json', {headers: {'Access-Control-Allow-Origin':"*"}});
      const tasks = response.data && Object.keys(response.data).map(key => {
        return {
          id: key,
          ...response.data[key]
        }
      });
      return tasks; 
    } catch (e) {
      console.error(e)
    }
  }

  async function addData(newData) {
    try {
      const response = await axios.post(url+'.json', newData);
      return response.data;
    } catch (e) {
      console.error(e)
    }
  }

  async function updateData(id, data) {
    try {
      const response = await axios.put(`${url}/${id}.json`, data);
      return response.data;
    } catch (e) {
      console.error(e)
    } 
  }

  return { addData, getData, updateData };
}