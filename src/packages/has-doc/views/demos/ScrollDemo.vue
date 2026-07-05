<template>
  <div class="demo-page min-h-full bg-gray-50 pb-safe_bottom">
    <van-nav-bar title="BaseScroll 滚动" left-arrow fixed placeholder @click-left="$router.back()" />

    <div class="demo-content p-16">
      <!-- 下拉刷新 + 上拉加载 -->
      <section class="mb-24">
        <h3 class="text-sm font-bold text-gray-700 mb-12">下拉刷新 / 上拉加载</h3>
        <div class="bg-white rounded-lg shadow-card overflow-hidden" style="height: 300px">
          <base-scroll
            ref="scrollRef"
            :pull-down-refresh="true"
            :pull-up-load="true"
            :scrollbar="true"
            @pulling-down="onPullDown"
            @pulling-up="onPullUp"
          >
            <van-cell v-for="item in list" :key="item.id" :title="item.title" :label="item.desc" />
          </base-scroll>
        </div>
      </section>

      <!-- 横向滚动 -->
      <section class="mb-24">
        <h3 class="text-sm font-bold text-gray-700 mb-12">横向滚动</h3>
        <div class="bg-white rounded-lg shadow-card overflow-hidden" style="height: 120px">
          <base-scroll direction="horizontal" :scrollbar="true">
            <div class="flex px-16 py-20 gap-12">
              <div
                v-for="i in 10"
                :key="i"
                class="flex-shrink-0 w-[80px] h-[80px] rounded-lg bg-primary-100 flex-center"
              >
                <span class="text-base text-primary-500">{{ i }}</span>
              </div>
            </div>
          </base-scroll>
        </div>
      </section>

      <section>
        <h3 class="text-sm font-bold text-gray-700 mb-12">代码示例</h3>
        <pre class="code-block text-xs bg-gray-800 text-primary-300 p-16 rounded-lg overflow-x-auto">&lt;base-scroll
  :pull-down-refresh=&quot;true&quot;
  :pull-up-load=&quot;true&quot;
  :scrollbar=&quot;true&quot;
  @pulling-down=&quot;onRefresh&quot;
  @pulling-up=&quot;onLoadMore&quot;
&gt;
  &lt;van-cell v-for=&quot;item in list&quot; :key=&quot;item.id&quot; :title=&quot;item.title&quot; /&gt;
&lt;/base-scroll&gt;

&lt;base-scroll direction=&quot;horizontal&quot;&gt;
  &lt;div class=&quot;flex&quot;&gt;...&lt;/div&gt;
&lt;/base-scroll&gt;</pre>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from 'vant'

const scrollRef = ref(null)
const list = ref(generateData(1))

function generateData(page, size = 8) {
  return Array.from({ length: size }, (_, i) => ({
    id: `${page}-${i}`,
    title: `列表项 ${(page - 1) * size + i + 1}`,
    desc: 'BetterScroll 滚动示例'
  }))
}

function onPullDown() {
  setTimeout(() => {
    list.value = generateData(1)
    scrollRef.value?.finishPullDown()
    scrollRef.value?.enablePullUp()
    showToast('刷新成功')
  }, 1000)
}

let page = 1
function onPullUp() {
  setTimeout(() => {
    if (page >= 3) {
      scrollRef.value?.finishPullUp(false)
    } else {
      page++
      list.value.push(...generateData(page))
      scrollRef.value?.finishPullUp(true)
    }
  }, 1000)
}
</script>

<style scoped>
.code-block {
  line-height: 1.6;
}
</style>
