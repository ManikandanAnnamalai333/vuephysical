<template>
  <div class="form-header" :class="[variantClass, alignmentClass]" :style="containerStyle">
    {{ content }}
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    content: {
      type: String,
      default: 'Header Title'
    },
    variant: {
      type: String,
      default: 'default'
    },
    width: {
      type: String,
      default: '90%'
    },
    height: {
      type: String,
      default: 'auto'
    },
    headerAlign: {
      type: String,
      default: 'center'
    },
    textAlign: {
      type: String,
      default: 'left'
    }
  });

  const variantClass = computed(() => {
    return props.variant === 'prime' ? 'form-header-blue' : 'form-header-green';
  });

  const alignmentClass = computed(() => {
    if (props.headerAlign === 'left') return 'align-left';
    if (props.headerAlign === 'right') return 'align-right';
    return 'align-center'; // Default
  });

  const containerStyle = computed(() => ({
    width: props.width,
    height: props.height,
    textAlign: props.textAlign,
    display: 'flex',
    alignItems: 'center',
    justifyContent: props.textAlign === 'center' ? 'center' :
      props.textAlign === 'right' ? 'flex-end' : 'flex-start'
  }));
</script>

<style scoped>
  .form-header {
    padding: 10px 20px;
    color: white;
    font-family: "Jost", sans-serif;
    font-weight: 500;
    border-radius: 6px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    margin-top: 1%;
    margin-bottom: 1%;
  }

  /* Header Positioning */
  .align-center {
    margin-left: auto;
    margin-right: auto;
  }

  .align-left {
    margin-left: 0;
    margin-right: auto;
  }

  .align-right {
    margin-left: auto;
    margin-right: 0;
  }

  /* Variants */
  .form-header-green {
    background: linear-gradient(135deg, #1c355e, #00ae42);
    font-size: 1.5rem;
  }

  .form-header-blue {
    background: linear-gradient(135deg, #1c355e, #105cb4);
    font-size: 1.5rem;
  }
</style>