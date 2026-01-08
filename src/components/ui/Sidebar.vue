<template>
  <aside :class="`bg-${bgColor} text-${textColor} w-${width} h-${height} ${customClass}`">
    <slot />
  </aside>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Sidebar',
  props: {
    bgColor: { type: String, default: 'gray-100' },
    textColor: { type: String, default: 'black' },
    width: { type: [String, Number], default: 64 },
    height: { type: [String, Number], default: 'full' },
    customClass: { type: String, default: '' },
  },
})
</script>
