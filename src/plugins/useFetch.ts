import { ref } from 'vue'
import axios from 'axios'

export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const error = ref(null)

  const fetchData = async () => {
    try {
      const response = await axios.get<T>(url)
      data.value = response.data
    } catch (err: any) {
      error.value = err
    }
  }

  return { data, error, fetchData }
}
