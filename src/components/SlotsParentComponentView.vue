<script setup lang="ts">
import SlotsChildComp from '@/components/SlotsChildComp.vue'
import { ref } from 'vue'

const msg = ref<string>('Message from parent component')
</script>

<template>
  <SlotsChildComp>{{ msg }}</SlotsChildComp>
</template>
