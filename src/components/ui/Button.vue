<template>
  <button
    :class="[
      `px-${paddingX} py-${paddingY} rounded-${rounded}`,
      `bg-${bgColor} text-${textColor}`,
      `w-${width} h-${height}`,
      customClass
    ]"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  name: 'Button',
  props: {
    bgColor: { type: String, default: 'blue-500' },
    textColor: { type: String, default: 'white' },
    paddingX: { type: Number, default: 4 },
    paddingY: { type: Number, default: 2 },
    rounded: { type: Number, default: 2 },
    width: { type: [String, Number] as PropType<string | number>, default: 'auto' },
    height: { type: [String, Number] as PropType<string | number>, default: 'auto' },
    customClass: { type: String, default: '' },
    onClick: {
      type: Function as PropType<(event: MouseEvent) => void>, // ← correct type
      required: false,
    },
  },
})
</script>

