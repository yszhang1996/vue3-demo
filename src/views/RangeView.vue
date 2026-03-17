<template>
  <div class="range-view">
    <van-nav-bar title="日期范围选择" />
    
    <div class="demo-section">
      <h3 class="section-title">基础用法</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange1"
          label="日期范围"
          placeholder="请选择日期范围"
          @confirm="onConfirm1"
        />
      </div>
      <div class="result-text" v-if="dateRange1[0] && dateRange1[1]">
        已选择：{{ formatDateRange(dateRange1) }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">自定义颜色</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange2"
          label="自定义颜色"
          color="#07c160"
          @confirm="onConfirm2"
        />
      </div>
      <div class="result-text" v-if="dateRange2[0] && dateRange2[1]">
        已选择：{{ formatDateRange(dateRange2) }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">允许选择同一天</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange3"
          label="同一天"
          :allow-same-day="true"
          @confirm="onConfirm3"
        />
      </div>
      <div class="result-text" v-if="dateRange3[0] && dateRange3[1]">
        已选择：{{ formatDateRange(dateRange3) }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">限制最大范围（7天）</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange4"
          label="限制7天"
          :max-range="7"
          range-prompt="最多选择7天"
          @confirm="onConfirm4"
        />
      </div>
      <div class="result-text" v-if="dateRange4[0] && dateRange4[1]">
        已选择：{{ formatDateRange(dateRange4) }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">自定义日期格式</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange5"
          label="自定义格式"
          format="YYYY年MM月DD日"
          @confirm="onConfirm5"
        />
      </div>
      <div class="result-text" v-if="dateRange5[0] && dateRange5[1]">
        已选择：{{ formatDateRange(dateRange5, 'YYYY年MM月DD日') }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">无确认按钮</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          v-model="dateRange6"
          label="快速选择"
          :show-confirm="false"
          @confirm="onConfirm6"
        />
      </div>
      <div class="result-text" v-if="dateRange6[0] && dateRange6[1]">
        已选择：{{ formatDateRange(dateRange6) }}
      </div>
    </div>

    <div class="demo-section">
      <h3 class="section-title">操作按钮</h3>
      <div class="demo-item">
        <YuiDateRangePicker
          ref="pickerRef"
          v-model="dateRange7"
          label="手动控制"
        />
      </div>
      <div class="btn-group">
        <van-button type="primary" size="small" @click="openPicker">打开</van-button>
        <van-button type="default" size="small" @click="resetPicker">重置</van-button>
      </div>
      <div class="result-text" v-if="dateRange7[0] && dateRange7[1]">
        已选择：{{ formatDateRange(dateRange7) }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { NavBar, Button, showToast } from 'vant';
import 'vant/es/nav-bar/style';
import 'vant/es/button/style';
import dayjs from 'dayjs';

export default defineComponent({
  name: 'RangeView',
  components: {
    [NavBar.name]: NavBar,
    [Button.name]: Button,
  },
  setup() {
    const pickerRef = ref<{ open: () => void; reset: () => void } | null>(null);
    
    const dateRange1 = ref<(Date | null)[]>([null, null]);
    const dateRange2 = ref<(Date | null)[]>([null, null]);
    const dateRange3 = ref<(Date | null)[]>([null, null]);
    const dateRange4 = ref<(Date | null)[]>([null, null]);
    const dateRange5 = ref<(Date | null)[]>([null, null]);
    const dateRange6 = ref<(Date | null)[]>([null, null]);
    const dateRange7 = ref<(Date | null)[]>([null, null]);

    function formatDateRange(range: (Date | null)[], format = 'YYYY-MM-DD') {
      if (range[0] && range[1]) {
        return `${dayjs(range[0]).format(format)} ~ ${dayjs(range[1]).format(format)}`;
      }
      return '';
    }

    function onConfirm1(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values)}`);
    }

    function onConfirm2(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values)}`);
    }

    function onConfirm3(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values)}`);
    }

    function onConfirm4(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values)}`);
    }

    function onConfirm5(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values, 'YYYY年MM月DD日')}`);
    }

    function onConfirm6(values: (Date | null)[]) {
      showToast(`选择成功：${formatDateRange(values)}`);
    }

    function openPicker() {
      pickerRef.value?.open();
    }

    function resetPicker() {
      pickerRef.value?.reset();
      showToast('已重置');
    }

    return {
      pickerRef,
      dateRange1,
      dateRange2,
      dateRange3,
      dateRange4,
      dateRange5,
      dateRange6,
      dateRange7,
      formatDateRange,
      onConfirm1,
      onConfirm2,
      onConfirm3,
      onConfirm4,
      onConfirm5,
      onConfirm6,
      openPicker,
      resetPicker,
    };
  },
});
</script>

<style scoped>
.range-view {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 60px;
}

.demo-section {
  margin: 12px;
  padding: 12px;
  background-color: #fff;
  border-radius: 8px;
}

.section-title {
  margin: 0 0 12px 0;
  padding-bottom: 12px;
  font-size: 14px;
  color: #969799;
  border-bottom: 1px solid #ebedf0;
}

.demo-item {
  margin-bottom: 12px;
}

.result-text {
  margin-top: 12px;
  padding: 8px 12px;
  background-color: #f7f8fa;
  border-radius: 4px;
  font-size: 13px;
  color: #323233;
}

.btn-group {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
</style>
