<script setup lang="ts">
import { ElBacktop } from 'element-plus'
import Menu from '@/components/Menu.vue'
import Footer from '@/components/Footer.vue'
import { } from '@/api/index'
</script>

<template>
  <div class="w-full min-h-100vh box-border font-DotGothic16 flex flex-col">
    <div class="sticky top-0 z-50">
      <Menu />
    </div>
    <div class=" flex-grow-1 flex justify-center">
      <RouterView />
      <el-backtop class="floating-btn" :right="12" :bottom="12" />
    </div>
    <Footer />
  </div>
</template>

<style scoped></style>
