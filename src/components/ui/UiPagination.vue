<template>
  <nav v-if="total > 0" class="pagination" aria-label="分页">
    <span>共 {{ total }} 条，第 {{ page }} / {{ totalPages }} 页</span>
    <div>
      <UiButton :disabled="page <= 1" @click="$emit('change', page - 1)">上一页</UiButton>
      <UiButton :disabled="page >= totalPages" @click="$emit('change', page + 1)">下一页</UiButton>
    </div>
  </nav>
</template>

<script setup>
import UiButton from './UiButton.vue'

defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  total: { type: Number, required: true }
})

defineEmits(['change'])
</script>
