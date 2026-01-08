<template>
  <nav :class="`bg-${bgColor} text-${textColor} py-${paddingY} px-${paddingX}`">
    <slot />
  </nav>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Nav',
  props: {
    bgColor: { type: String, default: 'white' },
    textColor: { type: String, default: 'black' },
    paddingX: { type: Number, default: 4 },
    paddingY: { type: Number, default: 2 },
  },
})
</script>
