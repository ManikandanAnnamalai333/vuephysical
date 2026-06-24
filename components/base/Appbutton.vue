<template>
  <button :type="type" class="btn-common" :class="variant" :style="customStyles" @click="$emit('click')">
    <i v-if="icon && iconPosition === 'left'" :class="icon"></i>

    <span v-if="label">{{ label }}</span>

    <i v-if="icon && iconPosition === 'right'" :class="icon"></i>
  </button>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    label: String,
    variant: String,
    icon: String,
    iconPosition: {
      type: String,
      default: "left",
    },
    type: {
      type: String,
      default: "button",
    },
    bg: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "",
    }
  });

  // Define emits
  defineEmits(['click']);

  // Logic for dynamic styles
  const customStyles = computed(() => {
    const styles = {};
    if (props.bg) styles.backgroundColor = props.bg;
    if (props.color) styles.color = props.color;
    return styles;
  });
</script>
<style scoped>
  @import "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";

  .btn-common {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    padding: 0 18px;
    font-family: 'Jost';
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.2s ease;
    background: var(--s0);
    width: max-content;
    margin: 5px 0;
  }

  /* ICON spacing */
  .btn-common i {
    font-size: 14px;
  }

  .btn-common span {
    margin: 0 6px;
  }

  /* focus highlight */
  .btn-common:focus,
  .btn-common:active {
    outline: none;
    box-shadow: 0 0 0 3px rgba(135, 206, 250, 0.7);
    border-color: #2b4595;
  }

  /* hover */
  .btn-common:hover {
    filter: brightness(1.05);
  }

  /* ===== variants ===== */

  .btn-curved-green {
    color: white;
    background: linear-gradient(to right, #0a3d34, #009e4f);
    border-radius: 15px;
    outline: none;
    border: none;
  }

  .btn-pill-green {
    color: white;
    background: #00a651;
    border-radius: 30px;
    padding: 0 25px;
  }

  .btn-gradient-purple {
    color: white;
    background: linear-gradient(to right, #6a79ce, #8c53ad);
    border-radius: 8px;
  }

  .btn-pill-light {
    color: #2c406e;
    background: #e8efff;
    border-radius: 20px;
  }

  .btn-navy-search {
    color: white;
    background: #1e3a5f;
    border-radius: 8px 8px 8px 8px;
  }

  .btn-navy-asymmetric {
    color: white;
    background: #2b4595;
    border-radius: 12px 2px 12px 2px;
  }

  .btn-navy-submit {
    color: white;
    background: #1c355e;
    border-radius: 6px;
    height: 45px;
  }

  .btn-navy-submit:hover {
    background-color: #2980b9;
    border-color: #2980b9;
    transform: translateY(-2px);
  }

  .btn-next-glow {
    color: white;
    background: #0056d2;
    border-radius: 8px;
    border: 2px solid #87cefa;
  }

  .btn-fix-app {
    color: white;
    background: #4361ee;
    border-radius: 6px;
  }

  .btn-green-save {
    color: white;
    background: #00ad45;
    border-radius: 6px;
  }

  .btn-outline-filter {
    color: #0d6efd;
    border: 1.2px solid #0d6efd;
    background: white;
    border-radius: 8px;
  }

  .btn-outline-clear {
    color: #555;
    border: 1.2px solid #6c757d;
    background: white;
    border-radius: 8px;
  }

  .btn-view-outline {
    color: #1e3a5f;
    border: 1.5px solid #1e3a5f;
    background: white;
    border-radius: 6px;
  }

  /* ===== ICON ONLY BUTTONS ===== */

  .btn-icon-only {
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 6px;
  }

  .btn-action-square {
    width: 40px;
    height: 40px;
    padding: 0;
    background: #3b82f6;
    color: white;
    border-radius: 8px;
  }

  .btn-action-square-pro {
    width: 40px;
    height: 40px;
    padding: 0;
    background: #1c355e;
    color: white;
    border-radius: 8px;
  }

  .btn-round-undo {
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid #1e3a5f;
    color: #1e3a5f;
  }

  .btn-outline-gray-card {
    color: #666;
    background: white;
    border: 1px solid #ced4da;
    border-radius: 6px;
  }

  .btn-teal {
    background: #0f8f83;
    color: white;
    border-radius: 6px;
  }

  .btn-save {
    background: #2f6fb2;
    color: white;
    border-radius: 6px;
  }

  .btn-update {
    background: #4caf50;
    color: white;
    border-radius: 6px;
  }

  .btn-cancel {
    background: #2d8bd3;
    color: white;
    border-radius: 6px;
  }

  .outline {
    background-color: transparent;
    border: 1px solid #1a2b4b;
    border-radius: 6px;
    color: #6c757d;
    gap: 8px;
    height: 45px;
    background-color: #fff;
  }

  /* Hover effect to make it interactive */
  .outline:hover {
    border-color: #1a2b4b;
    /* Darker blue from the icon */
    color: #1a2b4b;
    background-color: #f8f9fa;
  }

  /* Ensure the icon inherits the color */
  .outline i {
    color: #1a2b4b;
    /* Dark blue for the arrow */
    font-size: 18px;
    /* Adjust icon size */
  }

  .submit {
    background-color: #27ae60;
    /* Vibrant green background */
    color: #ffffff;
    /* White text */
    border: none;
    border-radius: 6px;
    /* Slightly more rounded than the previous one */
    padding: 0 24px;
    /* More horizontal padding */
    /* Bold text to match the image */
    gap: 10px;
    /* Space between the paper plane and text */
    box-shadow: 0 4px 12px rgba(39, 174, 96, 0.2);
    /* Optional soft green glow */
    border: none;
    height: 45px;

  }

  .submit i {
    color: #1c355e;
    font-size: 14px;
    transform: rotate(-10deg);
  }

  .submit:hover {
    background-color: #219150;
    transform: translateY(-1px);
  }

  /* --- CANCEL VARIANT --- */
  .cancel {
    background: ghostwhite;
    /* Soft light-grey background */
    border: 1px solid #e5e7eb;
    /* Very subtle border */
    border-radius: 6px;
    color: #4b5563;
    /* Dark grey text */
    font-weight: 500;
    height: 48px;
  }

  /* Red icon for the cancel variant */
  .cancel i.fa {
    color: #4b5563;
    font-size: 15px;
  }

  /* Hover state: switches to a soft red background */
  .cancel:hover {
    background-color: #e5e7eb;
    /* Darker grey on hover */
    border-color: #d1d5db;
    color: #1f2937;
    /* Text darkens slightly */
  }

  .cancel:hover i.fa {
    color: #1f2937;
  }
</style>