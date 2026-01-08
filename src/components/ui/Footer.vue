<template>
  <footer :class="`bg-${bgColor} text-${textColor} py-${paddingY} px-${paddingX}`">
    <slot />
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Footer',
  props: {
    bgColor: { type: String, default: 'gray-800' },
    textColor: { type: String, default: 'white' },
    paddingX: { type: Number, default: 4 },
    paddingY: { type: Number, default: 4 },
  },
})
</script>
