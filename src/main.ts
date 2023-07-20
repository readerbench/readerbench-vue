import { createApp } from 'vue';
import App from './App.vue';
import './registerServiceWorker';
import router from './router';
import store from './store';

import PrimeVue from 'primevue/config';
import Button from 'primevue/button';
import TieredMenu from 'primevue/tieredmenu';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Divider from 'primevue/divider';
import Checkbox from 'primevue/checkbox';
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Avatar from 'primevue/avatar';
import { httpInterceptor } from './services/http-interceptor';
import 'bulma/css/bulma.css';
import './assets/css/nucleo-icons.css';
import './assets/css/nucleo-svg.css';
import './assets/css/soft-design-system.css?v=1.0.9';

/* Required imports for PrimeVue Toast */
import Toast from 'primevue/toast';
import ToastService from 'primevue/toastservice';

import "primevue/resources/themes/saga-blue/theme.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";
import Dropdown from 'primevue/dropdown';
import Focustrap from 'primevue/focustrap';


import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

library.add(faFacebook);
library.add(faInstagram);
library.add(faTwitter);
library.add(faGithub);

httpInterceptor();

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .component('p-datatable', DataTable)
  .component('p-column', Column)
  .component('Button', Button)

  .component('TieredMenu', TieredMenu)
  .component('Avatar', Avatar)

  .component('DataTable', DataTable)
  .component('Column', Column)
  .component('Dropdown', Dropdown)
  .component('InputText', InputText)
  .component('Password', Password)
  .component('Divider', Divider)
  .component('Checkbox', Checkbox)

  // Required for PrimeVue Toast
  .component('Toast', Toast)
  .use(PrimeVue)
  .use(ToastService)
  .directive('focustrap', Focustrap)

  .use(store)
  .use(router)
  .mount('#app');
