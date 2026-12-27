<template>
  <div class="address-fields">
    <UiField label="省份">
      <input :value="province" @input="emitValue('province', $event.target.value)" />
    </UiField>
    <UiField label="城市">
      <input :value="city" @input="emitValue('city', $event.target.value)" />
    </UiField>
    <UiField label="区县">
      <input :value="county" @input="emitValue('county', $event.target.value)" />
    </UiField>
    <UiField label="详细地址">
      <input :value="addressDetail" placeholder="街道、门牌等详细地址" @input="emitValue('addressDetail', $event.target.value)" />
    </UiField>
  </div>
</template>

<script setup>
defineProps({
  province: {
    type: String,
    default: ''
  },
  city: {
    type: String,
    default: ''
  },
  county: {
    type: String,
    default: ''
  },
  addressDetail: {
    type: String,
    default: ''
  }
})

const emit = defineEmits([
  'update:province',
  'update:city',
  'update:county',
  'update:addressDetail'
])

function emitValue(field, value) {
  emit(`update:${field}`, value)
}
</script>
