import { createRouter, createWebHistory } from 'vue-router';
import AccountOpenLoginView from '../views/AccountOpenLoginView.vue';
import AccountOpenHolderView from '../views/AccountOpenHolderView.vue';
import AccountOpenBankView from '../views/AccountOpenBankView.vue';
import AccountOpenNomineeView from '../views/AccountOpenNomineeView.vue';
import AccountOpenHufView from '../views/AccountOpenHufView.vue';
import AccountOpenRejectView from '../views/AccountOpenRejectView.vue';
import AccountOpenConfirmView from '../views/AccountOpenConfirmView.vue';
import AccountOpenSuccessView from '../views/AccountOpenSuccessView.vue';
import SessionExpiredView from '../views/SessionExpiredView.vue';

const routes = [
  {
    path: '/',
    name: 'AccountOpenLogin',
    component: AccountOpenLoginView,
  },
  {
    path: '/holder/:id',
    name: 'AccountOpenHolder',
    component: AccountOpenHolderView,
    props: true,
  },
  {
    path: '/bank-details',
    name: 'AccountOpenBankDetails',
    component: AccountOpenBankView,
  },
  {
    path: '/nominee-details',
    name: 'AccountOpenNominee',
    component: AccountOpenNomineeView,
  },
  {
    path: '/huf-details',
    name: 'AccountOpenHUF',
    component: AccountOpenHufView,
  },
  {
    path: '/rejection-reason',
    name: 'AccountOpenRejectReason',
    component: AccountOpenRejectView,
  },
  {
    path: '/final-confirmation',
    name: 'AccountOpenFinalConfirmation',
    component: AccountOpenConfirmView,
  },
  {
    path: '/success',
    name: 'AccountOpenSuccess',
    component: AccountOpenSuccessView,
  },
  {
    path: '/session-expired',
    name: 'AccountOpenSessionExpired',
    component: SessionExpiredView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
