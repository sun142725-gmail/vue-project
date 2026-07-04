<template>
  <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
    <van-list
      v-model:loading="innerLoading"
      :finished="finished"
      :finished-text="finishedText"
      :error-text="errorText"
      :immediate-check="immediateCheck"
      @load="onLoad"
    >
      <slot :list="list" />
      <template #finished>
        <slot name="finished">
          <div class="py-16 text-center text-gray-400 text-xs">{{ finishedText }}</div>
        </slot>
      </template>
    </van-list>
  </van-pull-refresh>
</template>

<script setup>
const props = defineProps({
  list: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  finished: { type: Boolean, default: false },
  finishedText: { type: String, default: '没有更多了' },
  errorText: { type: String, default: '请求失败，点击重新加载' },
  immediateCheck: { type: Boolean, default: true }
})

const emit = defineEmits(['load', 'refresh', 'update:loading', 'update:finished'])

const refreshing = ref(false)

const innerLoading = computed({
  get: () => props.loading,
  set: (val) => emit('update:loading', val)
})

function onLoad() {
  emit('load')
}

async function onRefresh() {
  emit('update:finished', false)
  emit('refresh')
  refreshing.value = false
}
</script>
