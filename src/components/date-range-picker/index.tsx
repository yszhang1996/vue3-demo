import { defineComponent, ref } from 'vue';
import { Calendar } from 'vant';
import 'vant/es/calendar/style';

export default defineComponent({
  props: {
    modelValue: {
      type: Array,
      default: () => [],
    },
  },
  setup(_props, { emit, expose }) {
    const showPicker = ref(false);
    const dateRange = ref<[Date | null, Date | null]>([null, null]);

    function confirm(value: Date | Date[]) {
      showPicker.value = false;
      if (Array.isArray(value)) {
        dateRange.value = value as [Date, Date];
      }
      emit('close', dateRange.value);
      emit('update:modelValue', dateRange.value);
    }

    function cancel() {
      showPicker.value = false;
      emit('close', dateRange.value);
    }

    function open() {
      showPicker.value = true;
    }

    function close() {
      showPicker.value = false;
    }

    expose({ open, close });

    return () => (
      <Calendar
        v-model={[showPicker.value, 'show']}
        title="选择日期范围"
        type="range"
        default-date={dateRange.value}
        onConfirm={confirm}
        onCancel={cancel}
        onClose={close}
      />
    );
  },
});
