<template>
  <i :class="`${icon} text-${color} text-${size} ${customClass}`"></i>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Icon',
  props: {
    icon: { type: String, required: true },
    color: { type: String, default: 'gray-500' },
    size: { type: String, default: 'base' },
    customClass: { type: String, default: '' },
  },
})
</script>
