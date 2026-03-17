import { App } from 'vue'
import Button from './Button.vue';
import Select from './Select.vue';
import DateRangePicker from './DateRangePicker.vue';

const install = function (app: App<Element>): void {
  app.component('YuiButton', Button)
  app.component('YuiSelect', Select)
  app.component('YuiDateRangePicker', DateRangePicker)
}

export default install