<template>
  <div class="home">
    <h1>Welcome to Home</h1>
    <Button bgColor="green-500" width="32" height="10" @click="handleClick">
  Save
</Button>

  </div>
</template>

<script lang="ts">
import Button from '@/components/ui/Button.vue';
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'HomeView',
    components: { Button },
   methods: {
    handleClick() {
        console.log('Done');
    }
}

})
</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}
</style>
