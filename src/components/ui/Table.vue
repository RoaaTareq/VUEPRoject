<template>
  <table :class="`table-auto w-full border-collapse ${customClass}`">
    <thead>
      <tr>
        <th v-for="col in columns" :key="col" class="border px-4 py-2">{{ col }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, i) in data" :key="i" class="hover:bg-gray-100">
        <td v-for="col in columns" :key="col" class="border px-4 py-2">{{ row[col] }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  name: 'Table',
  props: {
    columns: { type: Array as PropType<string[]>, required: true },
    data: { type: Array as PropType<Record<string, any>[]>, required: true },
    customClass: { type: String, default: '' },
  },
})
</script>
