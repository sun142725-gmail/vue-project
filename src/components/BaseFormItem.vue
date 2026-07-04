<template>
  <van-field
    class="base-form-item"
    :model-value="modelValue"
    :label="label"
    :placeholder="placeholder"
    :type="type"
    :required="required"
    :rules="rules"
    :readonly="readonly"
    :disabled="disabled"
    :clearable="clearable"
    :maxlength="maxlength"
    :rows="rows"
    :autosize="autosize"
    :label-align="labelAlign"
    :input-align="inputAlign"
    @update:model-value="emit('update:modelValue', $event)"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  >
    <template v-if="$slots.leftIcon" #left-icon>
      <slot name="leftIcon" />
    </template>
    <template v-if="$slots.rightIcon" #right-icon>
      <slot name="rightIcon" />
    </template>
    <template v-if="$slots.button" #button>
      <slot name="button" />
    </template>
  </van-field>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '请输入' },
  type: { type: String, default: 'text' },
  required: { type: Boolean, default: false },
  rules: { type: Array, default: () => [] },
  readonly: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  clearable: { type: Boolean, default: true },
  maxlength: { type: [String, Number], default: '' },
  rows: { type: [String, Number], default: 1 },
  autosize: { type: [Boolean, Object], default: false },
  labelAlign: { type: String, default: 'left' },
  inputAlign: { type: String, default: 'right' }
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus'])
</script>
