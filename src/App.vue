<template>
  <div>
    <h1>你好，插件</h1>
    <input ref="refInput" type="text" value="测试">
    <button @click="handleOpen">创建文件</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { evalJSX } from '../plugins/csInterface/cep'
import { g_context } from "./api"

const refInput = ref<HTMLInputElement | null>(null)
const handleOpen = () => {
  evalJSX("createNewDoc", refInput.value!.value)
}

// g_context.user.status = 'notLoggedIn'
</script>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
