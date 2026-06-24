<template>
    <div v-if="visible" class="success_mask">
        <div class="success_wholemask">
            <!-- X close top right -->
            <button class="success_close-btn" @click="onOk">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>
            <!-- Icon -->
            <div class="success_icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            </div>
            <!-- Text -->
            <div class="success_text-wrap">
                <span class="success_msg" v-html="message"></span>
                <!-- <span v-if="refNo" class="success_ref">Ref No : {{ refNo }}</span> -->
            </div>
            <div class="success_action-wrap">
                <slot name="actions" />
            </div>
        </div>
    </div>
</template>

<script setup>
    defineProps({
        visible: { type: Boolean, default: false },
        message: { type: String, default: "Saved successfully." },
        refNo: { type: [String, Number], default: null },
    });

    const emit = defineEmits(["close"]);
    const onOk = () => emit("close");

    defineOptions({ name: "SuccessMask" });
</script>

<style scoped>
    .success_mask {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.35);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .success_wholemask {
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
        background-color: #f7fef9;
    }

    .success_wholemask::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: #16a34a;
        border-radius: 0;
    }

    /* ── X close ── */
    .success_close-btn {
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

    .success_close-btn:hover {
        background: #e5e7eb;
        color: #374151;
    }

    .success_close-btn svg {
        width: 13px;
        height: 13px;
    }

    /* ── Green icon circle ── */
    .success_icon-wrap {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: #dcfce7;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .success_icon-wrap svg {
        width: 22px;
        height: 22px;
        stroke: #16a34a;
    }

    /* ── Text ── */
    .success_text-wrap {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
    }

    .success_msg {
        font-size: 14px;
        font-weight: 600;
        color: #15803d;
        line-height: 1.4;
    }

    .success_ref {
        font-size: 13px;
        font-weight: 700;
        color: #166534;
        letter-spacing: 0.03em;
    }
</style>