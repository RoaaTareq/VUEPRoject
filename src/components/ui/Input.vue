<template>
    <input
    :type:"type"
    :placeholder="placeholder"
     :class="[
      `border border-${borderColor} rounded-${rounded} px-3 py-2 w-${width} h-${height}`,
      customClass
    ]"
    v-model="modelValue"
    
    />
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';


export default defineComponent({
    name: 'Input',
    props: {
        modelValue: String,
         placeholder: { type: String, default: '' },
    type: { type: String as PropType<'text' | 'number' | 'password'>, default: 'text' },
    width: { type: [String, Number], default: 'full' },
    height: { type: [String, Number], default: 10 },
    borderColor: { type: String, default: 'gray-300' },
    rounded: { type: Number, default: 2 },
    customClass: { type: String, default: '' },
    
    },
    emits: ['update:modelValue'],
    watch: {
        modelValue(value: string) {
        this.$emit('update:modelValue',value)
    }
}
})
</script>