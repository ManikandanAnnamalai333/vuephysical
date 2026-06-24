<template>
  <div class="KycDetails">
    <div class="session-container">
      <div class="card">
        <div class="icon-circle">
          <i class="fas fa-lock"></i>
        </div>
        
        <h1 class="title">Your Session Has Expired</h1>
        
        <p class="message">
          It looks like you've been inactive for a while. For your security, we've logged you out.
        </p>
        
        <div class="sub-message">
          <a class="btn-primary" @click="kycRedirectClick" style="cursor: pointer;">
            <i class="fas fa-sign-in-alt"></i> Try again
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

const kycRedirectClick = () => {
  // Assuming AccountOpenLogin will be mapped to a route or is the path
  // In a full Vue app, you'd use Vue Router e.g., router.push('/AccountOpenLogin')
  window.location.href = "/AccountOpenLogin";
};

onMounted(() => {
  console.log('eKycSession mounted');
});
</script>

<style scoped>
.KycDetails {
  --primary-color: #007bff; /* A nice, energetic blue */
  --primary-hover: #0056b3;
  --background-color: #f7f9fc; /* Very light, soft background */
  --card-background: #ffffff;
  --text-color: #333;
  --sub-text-color: #6c757d;
  --icon-color: #ffc107; /* A friendly warning color (yellow/amber) */

  font-family: 'Poppins', sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  text-align: center;
  overflow: hidden; /* Prevent body scroll */
}

/* --- Card/Modal Styling (The Core UI) --- */
.session-container {
  padding: 20px;
}

.card {
  background: var(--card-background);
  padding: 40px 50px;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1); /* Soft, diffused shadow for elegance */
  max-width: 450px;
  width: 100%;
  transform: translateY(0);
  transition: transform 0.3s ease-out;
}

/* Marvelous Detail: Icon Circle */
.icon-circle {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background-color: rgba(255, 193, 7, 0.15); /* Light, transparent version of the icon color */
  color: var(--icon-color);
  font-size: 30px;
  margin-bottom: 25px;
  animation: pulse 1.5s infinite alternate; /* Subtle animation */
}

/* --- Text & Message Styling --- */
.title {
  font-weight: 800; /* Extra bold */
  color: var(--text-color);
  margin-top: 0;
  margin-bottom: 10px;
  font-size: 1.8rem;
}

.message {
  color: var(--sub-text-color);
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 5px;
}

.sub-message {
  font-size: 0.9rem;
  color: #495057;
  margin-bottom: 30px;
}

/* --- Button Styling --- */
.btn-primary, .btn-secondary {
  display: block;
  padding: 12px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s ease-in-out;
  margin-top: 15px;
  width: 100%;
  box-sizing: border-box; /* Include padding/border in element's total width/height */
}

/* Primary Button (The main action) */
.btn-primary {
  background-color: var(--primary-color);
  color: white;
  box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3); /* Button shadow for emphasis */
}

.btn-primary:hover {
  background-color: var(--primary-hover);
  box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);
  transform: translateY(-1px);
}

/* Secondary Button (A softer option) */
.btn-secondary {
  background-color: transparent;
  color: var(--sub-text-color);
  border: 1px solid var(--sub-text-color);
}

.btn-secondary:hover {
  color: var(--text-color);
  border-color: var(--text-color);
}

.btn-primary i {
  margin-right: 8px;
}

/* --- Keyframe Animation for the "Marvelous" touch --- */
@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(255, 193, 7, 0.4);
  }
  100% {
    transform: scale(1.02);
    box-shadow: 0 0 0 8px rgba(255, 193, 7, 0);
  }
}
</style>