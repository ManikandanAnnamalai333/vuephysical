<template>
    <div v-if="visible" class="mask">
        <!-- <div class="wholemask">

            <span class="close-icon" @click="close">✕</span>

            <div class="maskcontent">
                {{ message }}
            </div>

        </div> -->


        <div class="bold-alert">
            <div class="alert-accent-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path
                  d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                ></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </div>
    
            <div class="alert-body">
              <button class="toast-close2" @click="close">×</button>
              <div class="alert-main">
                <h3 class="alert-title">Alert</h3>
                <p class="alert-msg">   {{ message }}</p>
              </div>
            </div>
          </div>
    </div>
</template>

<script setup>
    defineProps({
        message: {
            type: String,
            default: ""
        },
        visible: {
            type: Boolean,
            default: false
        }
    });
    
    const emit = defineEmits(["close"]);
    
    const close = () => {
        emit("close");
    };
    
    defineOptions({
        name: "AlertMask"
    });
</script>

<style scoped>
    @import "@/components/base/project.css";

    .mask {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        /* backdrop-filter: blur(1px); */
        background-color: rgba(0, 0, 0, 0.15);
        z-index: 9999;
    }

    .wholemask {
        width: 22%;
        position: absolute;
        top: 25%;
        left: 39%;
        background-color: #fff;
        text-align: center;
        padding: 30px 20px 25px;
        border-radius: 10px;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        animation: zoomInCenter 0.3s ease-out forwards;
        position: relative;
    }

    @keyframes zoomInCenter {
        from {
            opacity: 0;
            transform: scale(0.6);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    .maskcontent {
        font-size: 16px;
        font-weight: 500;
        color: #223347;
    }

 
    .close-icon {
        position: absolute;
        top: 10px;
        right: 12px;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        color: #000000;
        transition: color 0.2s ease;
    }

    .close-icon:hover {
        color: #000;
    }
</style>