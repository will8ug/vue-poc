<script setup lang="ts">
import { onMounted, ref } from 'vue'

const pElementRef = ref<HTMLElement | null>(null)

onMounted(() => {
  pElementRef.value!.textContent = 'Hey there!'
  pElementRef.value!.className = 'highlighted'
})
</script>

<template>
  <p ref="pElementRef">Hello</p>
</template>

<style scoped>
.highlighted {
  color: blue;
}
</style>
