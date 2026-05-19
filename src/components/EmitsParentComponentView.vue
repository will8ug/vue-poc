<script setup lang="ts">
import { ref } from 'vue'
import EmitsChildComp from '@/components/EmitsChildComp.vue'

const childMsg = ref('No child message yet')
</script>

<template>
  <EmitsChildComp @response="(msg) => childMsg = msg"/>
  <p>{{ childMsg }}</p>
</template>
