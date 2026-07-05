<template>
  <div class="demo-page min-h-full bg-gray-50 pb-safe_bottom">
    <van-nav-bar title="BaseList 列表" left-arrow fixed placeholder @click-left="$router.back()" />

    <div class="demo-content p-16">
      <div class="bg-white rounded-lg shadow-card overflow-hidden" style="height: 360px">
        <base-list
          :list="list"
          :loading="loading"
          :finished="finished"
          @load="loadMore"
          @refresh="onRefresh"
        >
          <template #default="{ list }">
            <van-cell v-for="item in list" :key="item.id" :title="item.title" :label="item.desc" />
          </template>
        </base-list>
      </div>

      <section class="mt-16">
        <h3 class="text-sm font-bold text-gray-700 mb-12">代码示例</h3>
        <pre class="code-block text-xs bg-gray-800 text-primary-300 p-16 rounded-lg overflow-x-auto">&lt;base-list
  :list=&quot;list&quot;
  :loading=&quot;loading&quot;
  :finished=&quot;finished&quot;
  @load=&quot;loadMore&quot;
  @refresh=&quot;onRefresh&quot;
&gt;
  &lt;template #default=&quot;{ list }&quot;&gt;
    &lt;van-cell
      v-for=&quot;item in list&quot;
      :key=&quot;item.id&quot;
      :title=&quot;item.title&quot;
    /&gt;
  &lt;/template&gt;
&lt;/base-list&gt;</pre>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const list = ref([])
const loading = ref(false)
const finished = ref(false)
let page = 1

function generateData(pageNum, size = 10) {
  return Array.from({ length: size }, (_, i) => ({
    id: `${pageNum}-${i}`,
    title: `列表项 ${(pageNum - 1) * size + i + 1}`,
    desc: '下拉刷新 / 滚动加载更多'
  }))
}

list.value = generateData(page)

function loadMore() {
  loading.value = true
  setTimeout(() => {
    if (page >= 3) {
      finished.value = true
    } else {
      page++
      list.value.push(...generateData(page))
    }
    loading.value = false
  }, 800)
}

function onRefresh() {
  page = 1
  finished.value = false
  list.value = generateData(page)
}
</script>

<style scoped>
.code-block {
  line-height: 1.6;
}
</style>
