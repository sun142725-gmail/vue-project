# 公共组件库使用说明

组件统一放在 `src/components` 目录下，基于 `unplugin-vue-components` 自动按需注册，页面中直接使用标签即可，无需手动 `import`。

所有组件均以 `Base` 前缀命名，例如 `<base-button />`。

---

## BaseButton 按钮

基于 Vant Button 封装，增加防抖、loading 与禁用联动。

### Props

| 属性       | 类型      | 默认值    | 说明                       |
|------------|-----------|-----------|----------------------------|
| type       | string    | primary   | 同 Vant Button type        |
| size       | string    | normal    | 同 Vant Button size        |
| loading    | boolean   | false     | 加载状态，自动禁用点击     |
| disabled   | boolean   | false     | 禁用状态                   |
| block      | boolean   | false     | 块级按钮                   |
| round      | boolean   | true      | 圆角                       |
| plain      | boolean   | false     | 朴素按钮                   |
| color      | string    | ''        | 自定义颜色                 |
| debounce   | number    | 0         | 防抖间隔，单位 ms          |

### Events

| 事件   | 说明         |
|--------|--------------|
| click  | 点击事件     |

### 示例

```vue
<base-button type="primary" block @click="submit">
  提交
</base-button>

<base-button :debounce="500" @click="handleClick">
  防抖按钮
</base-button>
```

---

## BaseEmpty 空状态

用于列表无数据、页面异常等场景。

### Props

| 属性         | 类型              | 默认值       | 说明                  |
|--------------|-------------------|--------------|-----------------------|
| image        | string            | ''           | 自定义图片地址        |
| imageSize    | string / number   | 120          | 图片尺寸              |
| icon         | string            | warning-o    | Vant 图标名称         |
| iconSize     | string / number   | 64           | 图标大小              |
| iconColor    | string            | #c9cdd4      | 图标颜色              |
| description  | string            | 暂无数据     | 描述文字              |
| showButton   | boolean           | false        | 是否显示操作按钮      |
| buttonText   | string            | 重新加载     | 按钮文字              |

### Events

| 事件   | 说明             |
|--------|------------------|
| click  | 点击按钮事件     |

### 示例

```vue
<base-empty
  icon="warning-o"
  description="暂无订单"
  :show-button="true"
  button-text="去逛逛"
  @click="goHome"
/>
```

---

## BaseLoading 加载

支持局部加载与全屏遮罩。

### Props

| 属性    | 类型              | 默认值       | 说明                  |
|---------|-------------------|--------------|-----------------------|
| visible | boolean           | false        | 是否显示              |
| text    | string            | 加载中...    | 提示文字              |
| type    | string            | circular     | 加载图标类型          |
| size    | string / number   | 24           | 图标大小              |
| textSize| string / number   | 14           | 文字大小              |
| color   | string            | #0ea5e9      | 图标颜色              |
| fixed   | boolean           | false        | 是否全屏固定定位      |

### 示例

```vue
<!-- 局部 -->
<base-loading :visible="loading" text="正在加载..." />

<!-- 全屏 -->
<base-loading :visible="visible" fixed text="请稍候" />
```

---

## BaseModal 弹窗

基于 Vant Popup，统一确认/取消操作。

### Props

| 属性                 | 类型              | 默认值   | 说明                       |
|----------------------|-------------------|----------|----------------------------|
| modelValue           | boolean           | false    | 是否显示                   |
| title                | string            | ''       | 标题                       |
| width                | string / number   | 80%      | 宽度                       |
| maxWidth             | string / number   | 320      | 最大宽度                   |
| round                | boolean           | true     | 圆角                       |
| position             | string            | center   | 弹出位置                   |
| closeable            | boolean           | false    | 是否显示关闭图标           |
| closeOnClickOverlay  | boolean           | true     | 点击遮罩关闭               |
| showFooter           | boolean           | true     | 是否显示底部按钮           |
| showCancel           | boolean           | true     | 是否显示取消按钮           |
| cancelText           | string            | 取消     | 取消按钮文字               |
| confirmText          | string            | 确认     | 确认按钮文字               |
| confirmLoading       | boolean           | false    | 确认按钮 loading           |

### Events

| 事件                | 说明                     |
|---------------------|--------------------------|
| update:modelValue   | 双向绑定显示状态         |
| confirm             | 点击确认                 |
| cancel              | 点击取消                 |
| closed              | 动画结束关闭             |

### 示例

```vue
<base-modal v-model="visible" title="提示" @confirm="onConfirm">
  <p>弹窗内容</p>
</base-modal>
```

---

## BaseList 列表

下拉刷新 + 无限滚动加载，基于 Vant PullRefresh 与 List 封装。

### Props

| 属性            | 类型      | 默认值               | 说明                  |
|-----------------|-----------|----------------------|-----------------------|
| list            | array     | []                   | 数据列表              |
| loading         | boolean   | false                | 加载状态              |
| finished        | boolean   | false                | 是否已加载完成        |
| finishedText    | string    | 没有更多了           | 完成提示              |
| errorText       | string    | 请求失败，点击重新加载 | 错误提示             |
| immediateCheck  | boolean   | true                 | 是否立即检查滚动      |

### Events

| 事件                | 说明                     |
|---------------------|--------------------------|
| load                | 滚动到底部加载更多       |
| refresh             | 下拉刷新                 |
| update:loading      | 更新 loading 状态        |
| update:finished     | 更新 finished 状态       |

### Slots

| 插槽名    | 说明                       |
|-----------|----------------------------|
| default   | 列表内容，参数 { list }    |
| finished  | 自定义完成提示             |

### 示例

```vue
<base-list
  :list="list"
  :loading="loading"
  :finished="finished"
  @load="loadMore"
  @refresh="onRefresh"
>
  <template #default="{ list }">
    <van-cell v-for="item in list" :key="item.id" :title="item.title" />
  </template>
</base-list>
```

---

## BaseFormItem 表单项

基于 Vant Field 封装，统一输入框样式。

### Props

| 属性         | 类型              | 默认值     | 说明                  |
|--------------|-------------------|------------|-----------------------|
| modelValue   | string / number   | ''         | 绑定值                |
| label        | string            | ''         | 标签                  |
| placeholder  | string            | 请输入     | 占位符                |
| type         | string            | text       | 输入类型              |
| required     | boolean           | false      | 是否必填              |
| rules        | array             | []         | 校验规则              |
| readonly     | boolean           | false      | 只读                  |
| disabled     | boolean           | false      | 禁用                  |
| clearable    | boolean           | true       | 是否显示清除按钮      |
| maxlength    | string / number   | ''         | 最大长度              |
| rows         | string / number   | 1          | 行数                  |
| autosize     | boolean / object  | false      | 自适应高度            |
| labelAlign   | string            | left       | 标签对齐              |
| inputAlign   | string            | right      | 输入框对齐            |

### Events

| 事件                | 说明                     |
|---------------------|--------------------------|
| update:modelValue   | 输入事件                 |
| blur                | 失焦                     |
| focus               | 聚焦                     |

### Slots

| 插槽名    | 说明                       |
|-----------|----------------------------|
| leftIcon  | 左侧图标                   |
| rightIcon | 右侧图标                   |
| button    | 输入框尾部按钮             |

### 示例

```vue
<base-form-item
  v-model="form.name"
  label="用户名"
  placeholder="请输入用户名"
  :rules="[{ required: true, message: '请填写用户名' }]"
/>

<base-form-item v-model="form.phone" label="手机号" type="tel">
  <template #button>
    <base-button size="small">发送验证码</base-button>
  </template>
</base-form-item>
```

---

## BaseTag 标签

用于状态、标记、分类等场景。

### Props

| 属性       | 类型      | 默认值    | 说明                       |
|------------|-----------|-----------|----------------------------|
| type       | string    | primary   | 类型：primary / success / danger / warning / default |
| plain      | boolean   | false     | 是否空心                   |
| round      | boolean   | true      | 是否圆角                   |
| color      | string    | ''        | 自定义背景/边框色          |
| textColor  | string    | ''        | 自定义文字色               |

### 示例

```vue
<base-tag type="primary">标签</base-tag>
<base-tag type="success" plain>成功</base-tag>
<base-tag color="#7232dd" text-color="#7232dd">自定义</base-tag>
```

---

## BaseImage 图片

封装图片加载、等比占位、错误占位。

### Props

| 属性    | 类型              | 默认值   | 说明                  |
|---------|-------------------|----------|-----------------------|
| src     | string            | ''       | 图片地址              |
| alt     | string            | ''       | 替代文本              |
| width   | string / number   | ''       | 宽度                  |
| height  | string / number   | ''       | 高度                  |
| radius  | string / number   | 8        | 圆角                  |
| ratio   | string / number   | ''       | 宽高比，如 16/9       |

### 示例

```vue
<base-image src="https://xxx.jpg" width="100%" ratio="16/9" :radius="12" />
<base-image src="error.jpg" width="120" height="120" />
```

---

## BaseCard 卡片

通用卡片容器，支持标题、header/footer 插槽。

### Props

| 属性    | 类型      | 默认值   | 说明                  |
|---------|-----------|----------|-----------------------|
| title   | string    | ''       | 标题                  |
| icon    | boolean   | true     | 标题左侧是否显示色块  |
| shadow  | boolean   | true     | 是否显示阴影          |
| padding | boolean   | true     | 内容区是否留白        |

### Slots

| 插槽名    | 说明                       |
|-----------|----------------------------|
| default   | 内容                       |
| header    | 标题右侧自定义内容         |
| footer    | 底部                       |

### 示例

```vue
<base-card title="今日推荐">
  <p>卡片内容</p>
</base-card>

<base-card title="我的订单">
  <template #header>
    <span>查看全部</span>
  </template>
  <!-- 内容 -->
</base-card>
```
