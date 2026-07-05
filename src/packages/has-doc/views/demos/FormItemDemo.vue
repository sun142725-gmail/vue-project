<template>
  <div class="demo-page flex flex-col h-screen bg-gray-50 overflow-hidden">
    <van-nav-bar title="BaseFormItem 表单项" left-arrow fixed placeholder @click-left="$router.back()" />

    <div class="demo-content flex-1 overflow-hidden min-h-0 p-16 pb-safe_bottom">
      <base-scroll>
        <div>
          <section class="mb-24">
            <h3 class="text-sm font-bold text-gray-700 mb-12">基础用法</h3>
            <div class="bg-white rounded-lg shadow-card overflow-hidden">
              <base-form-item
                v-model="form.name"
                label="用户名"
                placeholder="请输入用户名"
                :rules="[{ required: true, message: '请填写用户名' }]"
              />
              <base-form-item
                v-model="form.phone"
                label="手机号"
                type="tel"
                placeholder="请输入手机号"
                maxlength="11"
              >
                <template #button>
                  <base-button type="primary" size="small" @click="showToast('发送验证码')">
                    发送验证码
                  </base-button>
                </template>
              </base-form-item>
              <base-form-item
                v-model="form.remark"
                label="备注"
                type="textarea"
                placeholder="请输入备注"
                :autosize="{ minHeight: 60 }"
              />
            </div>
          </section>

          <section class="mb-24">
            <h3 class="text-sm font-bold text-gray-700 mb-12">当前数据</h3>
            <pre class="text-xs bg-white p-16 rounded-lg shadow-card">{{ JSON.stringify(form, null, 2) }}</pre>
          </section>

          <section>
            <h3 class="text-sm font-bold text-gray-700 mb-12">代码示例</h3>
            <pre class="code-block text-xs bg-gray-800 text-primary-300 p-16 rounded-lg whitespace-pre-wrap break-words">&lt;base-form-item
  v-model=&quot;form.name&quot;
  label=&quot;用户名&quot;
  placeholder=&quot;请输入用户名&quot;
  :rules=&quot;[{ required: true, message: '请填写用户名' }]"
/&gt;

&lt;base-form-item v-model=&quot;form.phone&quot; label=&quot;手机号&quot; type=&quot;tel&quot;&gt;
  &lt;template #button&gt;
    &lt;base-button size=&quot;small&quot;&gt;发送验证码&lt;/base-button&gt;
  &lt;/template&gt;
&lt;/base-form-item&gt;</pre>
          </section>
        </div>
      </base-scroll>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from 'vant'

const form = ref({
  name: '',
  phone: '',
  remark: ''
})
</script>

<style scoped>
.code-block {
  line-height: 1.6;
}
</style>
