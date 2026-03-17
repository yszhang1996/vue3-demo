<template>
  <div class="range-page">
    <div class="demo-section">
      <h2>日期范围选择组件</h2>
      <div class="demo-item">
        <van-cell title="选择日期范围" :value="formatDateRange()" is-link @click="openPicker" />
        <DateRangePicker ref="pickerRef" v-model="dateRange" @close="onClose" />
      </div>
      <div class="result">
        <p>开始日期: {{ formatDate(dateRange[0]) }}</p>
        <p>结束日期: {{ formatDate(dateRange[1]) }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import dayjs from "dayjs";
import { defineComponent, ref } from "vue";
import DateRangePicker from "@/components/date-range-picker";
import { showToast } from "vant";

export default defineComponent({
  name: "RangeView",
  components: {
    DateRangePicker,
  },
  setup() {
    const pickerRef = ref();
    const dateRange = ref<[Date | null, Date | null]>([null, null]);

    const openPicker = () => {
      pickerRef.value?.open();
    };

    const onClose = (values: [Date | null, Date | null]) => {
      if (values && values[0] && values[1]) {
        showToast(`已选择: ${formatDate(values[0])} 至 ${formatDate(values[1])}`);
      }
    };

    const formatDate = (date: Date | null) => {
      if (!date) return "请选择";
      return dayjs(date).format("YYYY-MM-DD");
    };

    const formatDateRange = () => {
      if (!dateRange.value[0] || !dateRange.value[1]) {
        return "请选择日期范围";
      }
      return `${formatDate(dateRange.value[0])} 至 ${formatDate(dateRange.value[1])}`;
    };

    return {
      pickerRef,
      dateRange,
      openPicker,
      onClose,
      formatDate,
      formatDateRange,
    };
  },
});
</script>

<style scoped>
.range-page {
  padding: 20px;
}
.demo-section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
}
.demo-section h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 18px;
}
.result {
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 4px;
}
.result p {
  margin: 5px 0;
  color: #666;
}
</style>
