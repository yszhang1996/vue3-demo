<template>
  <div class="date-range-view">
    <van-nav-bar title="日期范围选择" fixed placeholder />
    
    <div class="content">
      <div class="demo-section">
        <h3 class="section-title">基础用法</h3>
        <div class="demo-item">
          <YuiDateRangePicker v-model="dateRange1" />
        </div>
        <div class="result" v-if="dateRange1[0] && dateRange1[1]">
          选择结果: {{ formatDate(dateRange1[0]) }} 至 {{ formatDate(dateRange1[1]) }}
        </div>
      </div>

      <div class="demo-section">
        <h3 class="section-title">自定义占位符</h3>
        <div class="demo-item">
          <YuiDateRangePicker 
            v-model="dateRange2" 
            start-placeholder="入住日期"
            end-placeholder="离店日期"
          />
        </div>
        <div class="result" v-if="dateRange2[0] && dateRange2[1]">
          选择结果: {{ formatDate(dateRange2[0]) }} 至 {{ formatDate(dateRange2[1]) }}
        </div>
      </div>

      <div class="demo-section">
        <h3 class="section-title">自定义分隔符</h3>
        <div class="demo-item">
          <YuiDateRangePicker 
            v-model="dateRange3" 
            separator="~"
          />
        </div>
        <div class="result" v-if="dateRange3[0] && dateRange3[1]">
          选择结果: {{ formatDate(dateRange3[0]) }} ~ {{ formatDate(dateRange3[1]) }}
        </div>
      </div>

      <div class="demo-section">
        <h3 class="section-title">自定义日期范围</h3>
        <div class="demo-item">
          <YuiDateRangePicker 
            v-model="dateRange4" 
            :min-date="minDate"
            :max-date="maxDate"
          />
        </div>
        <div class="tips">
          可选范围: {{ formatDate(minDate) }} 至 {{ formatDate(maxDate) }}
        </div>
        <div class="result" v-if="dateRange4[0] && dateRange4[1]">
          选择结果: {{ formatDate(dateRange4[0]) }} 至 {{ formatDate(dateRange4[1]) }}
        </div>
      </div>

      <div class="demo-section">
        <h3 class="section-title">事件监听</h3>
        <div class="demo-item">
          <YuiDateRangePicker 
            v-model="dateRange5" 
            @confirm="onConfirm"
          />
        </div>
        <div class="result" v-if="confirmResult">
          确认结果: {{ confirmResult }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import dayjs from 'dayjs';
import { showToast } from 'vant';

const dateRange1 = ref<[Date | null, Date | null]>([null, null]);
const dateRange2 = ref<[Date | null, Date | null]>([null, null]);
const dateRange3 = ref<[Date | null, Date | null]>([null, null]);
const dateRange4 = ref<[Date | null, Date | null]>([null, null]);
const dateRange5 = ref<[Date | null, Date | null]>([null, null]);

const minDate = new Date(2024, 0, 1);
const maxDate = new Date(2024, 11, 31);

const confirmResult = ref('');

const formatDate = (date: Date | null) => {
  if (!date) return '';
  return dayjs(date).format('YYYY-MM-DD');
};

const onConfirm = (result: [Date | null, Date | null]) => {
  confirmResult.value = `${formatDate(result[0])} 至 ${formatDate(result[1])}`;
  showToast('日期选择已确认');
};
</script>

<style scoped>
.date-range-view {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.content {
  padding: 16px;
}

.demo-section {
  margin-bottom: 24px;
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  color: #323233;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #ebedf0;
}

.demo-item {
  margin-bottom: 12px;
}

.result {
  margin-top: 12px;
  padding: 12px;
  background-color: #f7f8fa;
  border-radius: 4px;
  font-size: 14px;
  color: #409eff;
  word-break: break-all;
}

.tips {
  margin-top: 8px;
  font-size: 12px;
  color: #969799;
}
</style>
