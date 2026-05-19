<script setup lang="ts">
import { ref } from 'vue'
import ChildComp from '@/components/ChildComp.vue'

const greeting = ref('Message from parent component')
</script>

<template>
  <ChildComp :msg="greeting" />
</template>
