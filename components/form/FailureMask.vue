<template>
    <div v-if="visible" class="failure_mask">
        <div class="failure_wholemask">
            <!-- X close top right -->
            <button class="failure_close-btn" @click="onOk">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>
            <!-- Icon -->
            <div class="failure_icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.8">
                    <line x1="12" y1="5" x2="12" y2="13" stroke-linecap="round" />
                    <circle cx="12" cy="18" r="0.5" fill="currentColor" stroke-width="3" />
                </svg>
            </div>
            <!-- Text -->
            <div class="failure_text-wrap">
                <span class="failure_msg" v-html="message"></span>
            </div>

        </div>
    </div>
</template>

<script setup>
    defineProps({
        visible: { type: Boolean, default: false },
        message: { type: String, default: "Something went wrong." },
    });

    const emit = defineEmits(["close"]);
    const onOk = () => emit("close");

    defineOptions({ name: "FailureMask" });
</script>

<style scoped>
    .failure_mask {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.35);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .failure_wholemask {
        position: relative;
        display: flex;
        align-items: center;
        gap: 16px;
        width: 420px;
        max-width: 92vw;
        background: #fff;
        border-radius: 8px;
        padding: 22px 50px 22px 26px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        overflow: hidden;
        background-color: #fffcfc;
    }

    .failure_wholemask::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: #dc2626;
        border-radius: 0;
    }

    /* ── X close ── */
    .failure_close-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 27px;
        height: 27px;
        border: none;
        background: #f3f4f6;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #374151;
        transition: background 0.15s, color 0.15s;
        flex-shrink: 0;
    }

    .failure_close-btn:hover {
        background: #e5e7eb;
        color: #374151;
    }

    .failure_close-btn svg {
        width: 13px;
        height: 13px;
    }

    /* ── Red icon circle ── */
    .failure_icon-wrap {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: #fee2e2;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .failure_icon-wrap svg {
        width: 22px;
        height: 22px;
        stroke: #dc2626;
    }

    /* ── Text ── */
    .failure_text-wrap {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
    }

    .failure_msg {
        font-size: 14px;
        font-weight: 600;
        color: #b91c1c;
        line-height: 1.4;
    }
</style>