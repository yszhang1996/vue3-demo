<template>
  <div class="yui-date-range-picker">
    <div class="picker-input" @click="openPicker">
      <span class="picker-label" v-if="label">{{ label }}</span>
      <span class="picker-value" :class="{ placeholder: !displayValue }">
        {{ displayValue || placeholder }}
      </span>
      <van-icon name="calendar-o" class="picker-icon" />
    </div>
    <van-calendar
      v-model:show="showPicker"
      type="range"
      :title="title"
      :min-date="minDate"
      :max-date="maxDate"
      :default-date="defaultDate"
      :confirm-text="confirmText"
      :confirm-disabled-text="confirmDisabledText"
      :color="color"
      :allow-same-day="allowSameDay"
      :max-range="maxRange"
      :range-prompt="rangePrompt"
      :show-confirm="showConfirm"
      @confirm="onConfirm"
      @select="onSelect"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, PropType } from 'vue';
import { Calendar, Icon } from 'vant';
import 'vant/es/calendar/style';
import 'vant/es/icon/style';
import dayjs from 'dayjs';

export default defineComponent({
  name: 'YuiDateRangePicker',
  components: {
    [Calendar.name]: Calendar,
    [Icon.name]: Icon,
  },
  props: {
    modelValue: {
      type: Array as PropType<(Date | null)[]>,
      default: () => [null, null],
    },
    label: {
      type: String,
      default: '',
    },
    placeholder: {
      type: String,
      default: '请选择日期范围',
    },
    title: {
      type: String,
      default: '选择日期范围',
    },
    minDate: {
      type: Date as PropType<Date>,
      default: () => new Date(2020, 0, 1),
    },
    maxDate: {
      type: Date as PropType<Date>,
      default: () => new Date(2030, 11, 31),
    },
    confirmText: {
      type: String,
      default: '确定',
    },
    confirmDisabledText: {
      type: String,
      default: '请选择结束日期',
    },
    color: {
      type: String,
      default: '#409EFF',
    },
    allowSameDay: {
      type: Boolean,
      default: false,
    },
    maxRange: {
      type: Number,
      default: 0,
    },
    rangePrompt: {
      type: String,
      default: '',
    },
    showConfirm: {
      type: Boolean,
      default: true,
    },
    format: {
      type: String,
      default: 'YYYY-MM-DD',
    },
  },
  emits: ['update:modelValue', 'confirm', 'select', 'open', 'close'],
  setup(props, { emit, expose }) {
    const showPicker = ref(false);
    const selectedDates = ref<[Date | null, Date | null]>([null, null]);

    const defaultDate = computed(() => {
      if (props.modelValue && props.modelValue.length === 2) {
        return props.modelValue as [Date, Date];
      }
      return null;
    });

    const displayValue = computed(() => {
      const [start, end] = selectedDates.value;
      if (start && end) {
        return `${dayjs(start).format(props.format)} ~ ${dayjs(end).format(props.format)}`;
      }
      if (start) {
        return `${dayjs(start).format(props.format)} ~ 请选择结束日期`;
      }
      return '';
    });

    function openPicker() {
      showPicker.value = true;
      emit('open');
    }

    function closePicker() {
      showPicker.value = false;
      emit('close');
    }

    function onConfirm(values: Date[]) {
      const [start, end] = values;
      selectedDates.value = [start, end];
      showPicker.value = false;
      emit('update:modelValue', [start, end]);
      emit('confirm', [start, end]);
    }

    function onSelect(values: Date[]) {
      emit('select', values);
    }

    function reset() {
      selectedDates.value = [null, null];
      emit('update:modelValue', [null, null]);
    }

    expose({
      open: openPicker,
      close: closePicker,
      reset,
    });

    return {
      showPicker,
      selectedDates,
      defaultDate,
      displayValue,
      openPicker,
      closePicker,
      onConfirm,
      onSelect,
      reset,
    };
  },
});
</script>

<style scoped>
.yui-date-range-picker {
  width: 100%;
}

.picker-input {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 5px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.picker-input:hover {
  border-color: #409EFF;
}

.picker-label {
  flex-shrink: 0;
  margin-right: 12px;
  color: #606266;
  font-size: 14px;
}

.picker-value {
  flex: 1;
  color: #303133;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.picker-value.placeholder {
  color: #c0c4cc;
}

.picker-icon {
  flex-shrink: 0;
  margin-left: 8px;
  color: #c0c4cc;
  font-size: 16px;
}
</style>
