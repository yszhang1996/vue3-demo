<template>
  <div class="date-range-picker">
    <div class="date-range-input" @click="showPicker = true">
      <div class="date-display" :class="{ 'is-placeholder': !startDate }">
        {{ startDate ? formatDate(startDate) : startPlaceholder }}
      </div>
      <span class="separator">{{ separator }}</span>
      <div class="date-display" :class="{ 'is-placeholder': !endDate }">
        {{ endDate ? formatDate(endDate) : endPlaceholder }}
      </div>
    </div>

    <van-popup v-model:show="showPicker" position="bottom" round>
      <div class="picker-header">
        <span class="cancel-btn" @click="showPicker = false">取消</span>
        <span class="title">{{ title }}</span>
        <span class="confirm-btn" @click="onConfirm">确定</span>
      </div>
      <div class="picker-content">
        <div class="picker-tabs">
          <div
            class="picker-tab"
            :class="{ active: activeTab === 'start' }"
            @click="activeTab = 'start'"
          >
            <span class="tab-label">开始日期</span>
            <span class="tab-value">{{ tempStartDate ? formatDate(tempStartDate) : '请选择' }}</span>
          </div>
          <div
            class="picker-tab"
            :class="{ active: activeTab === 'end' }"
            @click="activeTab = 'end'"
          >
            <span class="tab-label">结束日期</span>
            <span class="tab-value">{{ tempEndDate ? formatDate(tempEndDate) : '请选择' }}</span>
          </div>
        </div>
        <van-date-picker
          v-model="currentDate"
          :title="activeTab === 'start' ? '选择开始日期' : '选择结束日期'"
          :min-date="minDate"
          :max-date="maxDate"
          @change="onDateChange"
        />
      </div>
    </van-popup>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch } from 'vue';
import dayjs from 'dayjs';

export default defineComponent({
  name: 'YuiDateRangePicker',
  props: {
    modelValue: {
      type: Array as () => [Date | null, Date | null],
      default: () => [null, null] as [Date | null, Date | null],
    },
    title: {
      type: String,
      default: '选择日期范围',
    },
    startPlaceholder: {
      type: String,
      default: '开始日期',
    },
    endPlaceholder: {
      type: String,
      default: '结束日期',
    },
    separator: {
      type: String,
      default: '至',
    },
    minDate: {
      type: Date,
      default: () => new Date(2010, 0, 1),
    },
    maxDate: {
      type: Date,
      default: () => new Date(2030, 11, 31),
    },
    format: {
      type: String,
      default: 'YYYY-MM-DD',
    },
  },
  emits: ['update:modelValue', 'confirm', 'cancel'],
  setup(props, { emit }) {
    const showPicker = ref(false);
    const activeTab = ref<'start' | 'end'>('start');

    const startDate = computed(() => props.modelValue[0]);
    const endDate = computed(() => props.modelValue[1]);

    const tempStartDate = ref<Date | null>(startDate.value);
    const tempEndDate = ref<Date | null>(endDate.value);

    watch(showPicker, (val) => {
      if (val) {
        tempStartDate.value = startDate.value;
        tempEndDate.value = endDate.value;
        activeTab.value = 'start';
      }
    });

    const currentDate = computed({
      get: () => {
        const date = activeTab.value === 'start' ? tempStartDate.value : tempEndDate.value;
        if (date) {
          return [date.getFullYear(), date.getMonth() + 1, date.getDate()];
        }
        const now = new Date();
        return [now.getFullYear(), now.getMonth() + 1, now.getDate()];
      },
      set: (val: number[]) => {
        const newDate = new Date(val[0], val[1] - 1, val[2]);
        if (activeTab.value === 'start') {
          tempStartDate.value = newDate;
          if (tempEndDate.value && newDate > tempEndDate.value) {
            tempEndDate.value = null;
          }
        } else {
          if (tempStartDate.value && newDate < tempStartDate.value) {
            tempStartDate.value = newDate;
          }
          tempEndDate.value = newDate;
        }
      },
    });

    const onDateChange = ({ selectedValues }: { selectedValues: number[] }) => {
      const newDate = new Date(selectedValues[0], selectedValues[1] - 1, selectedValues[2]);
      if (activeTab.value === 'start') {
        tempStartDate.value = newDate;
        if (tempEndDate.value && newDate > tempEndDate.value) {
          tempEndDate.value = null;
        }
      } else {
        if (tempStartDate.value && newDate < tempStartDate.value) {
          tempStartDate.value = newDate;
        }
        tempEndDate.value = newDate;
      }
    };

    const onConfirm = () => {
      const result: [Date | null, Date | null] = [tempStartDate.value, tempEndDate.value];
      emit('update:modelValue', result);
      emit('confirm', result);
      showPicker.value = false;
    };

    const formatDate = (date: Date) => {
      return dayjs(date).format(props.format);
    };

    return {
      showPicker,
      activeTab,
      startDate,
      endDate,
      tempStartDate,
      tempEndDate,
      currentDate,
      onDateChange,
      onConfirm,
      formatDate,
    };
  },
});
</script>

<style scoped>
.date-range-picker {
  width: 100%;
}

.date-range-input {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 15px;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.date-range-input:hover {
  border-color: #409eff;
}

.date-display {
  flex: 1;
  text-align: center;
  font-size: 14px;
  color: #606266;
}

.date-display.is-placeholder {
  color: #c0c4cc;
}

.separator {
  margin: 0 10px;
  color: #909399;
  font-size: 14px;
}

.picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #ebedf0;
}

.cancel-btn {
  font-size: 14px;
  color: #969799;
  cursor: pointer;
}

.confirm-btn {
  font-size: 14px;
  color: #409eff;
  cursor: pointer;
}

.title {
  font-size: 16px;
  font-weight: 500;
  color: #323233;
}

.picker-tabs {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #ebedf0;
}

.picker-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 0;
  cursor: pointer;
  position: relative;
}

.picker-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 2px;
  background-color: #409eff;
}

.tab-label {
  font-size: 12px;
  color: #969799;
  margin-bottom: 4px;
}

.tab-value {
  font-size: 14px;
  color: #323233;
}

.picker-tab.active .tab-value {
  color: #409eff;
}
</style>
