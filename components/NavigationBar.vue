<template>
  <div class="nav-bar">
    <div class="nav-item" :class="{ 'active-tab': activeTab === 'personal' }" @click="navigateTo('/holder/1')">
      <i class="fas fa-user"></i>
      <span>Personal Details</span>
    </div>
    <div class="nav-item" :class="{ 'active-tab': activeTab === 'bank' }" @click="navigateTo('/bank')">
      <i class="fas fa-university"></i>
      <span>Bank Details</span>
    </div>
    <div class="nav-item" :class="{ 'active-tab': activeTab === 'nominee' }" @click="navigateTo('/nominee')">
      <i class="fas fa-users"></i>
      <span>Nominee Details</span>
    </div>
    <div class="nav-item" :class="{ 'active-tab': activeTab === 'coparceners' }" @click="navigateTo('/huf')">
      <i class="fas fa-sitemap"></i>
      <span>Coparceners Details</span>
    </div>
    <div class="nav-item" :class="{ 'active-tab': activeTab === 'confirm' }" @click="navigateTo('/confirm')">
      <i class="fas fa-check-circle"></i>
      <span>Final Confirm</span>
    </div>
    <div class="nav-item" @click="navigateTo('/session-expired')">
      <i class="fas fa-sign-out-alt"></i>
      <span>Logout</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
  activeTab: {
    type: String,
    default: ''
  }
});

const router = useRouter();

const navigateTo = (path) => {
  router.push(path);
};
</script>

<style scoped>
.nav-bar {
  display: flex;
  background-color: var(--color-surface);
  border-radius: 0.75rem;
  box-shadow: var(--shadow-md);
  padding: 0.5rem;
  overflow-x: auto;
  border: 1px solid var(--color-border-light);
  gap: 0.25rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--color-text-gray);
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
  flex: 1;
  justify-content: center;
  user-select: none;
}

.nav-item:hover {
  background-color: var(--color-background);
  color: var(--color-primary-action);
}

.active-tab {
  background-color: var(--color-primary-focus);
  color: var(--color-primary-action);
  font-weight: 600;
}

.active-tab i {
  color: var(--color-primary-action);
}

.nav-item i {
  font-size: 1.05rem;
}

@media (max-width: 768px) {
  .nav-item span {
    display: none;
  }
  .nav-item {
    padding: 0.75rem;
  }
}
</style>