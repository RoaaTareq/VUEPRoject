<template>
  <img
    :src="src"
    :alt="alt"
    :class="`rounded-${rounded} w-${width} h-${height} ${customClass}`"
  />
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Image',
  props: {
    src: { type: String, required: true },
    alt: { type: String, default: '' },
    width: { type: [String, Number], default: 'auto' },
    height: { type: [String, Number], default: 'auto' },
    rounded: { type: Number, default: 0 },
    customClass: { type: String, default: '' },
  },
})
</script>
