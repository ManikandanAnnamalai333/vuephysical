<template>
    <div class="uploader">
        <input ref="fileInput" type="file" :accept="computedAccept" class="hidden" @change="onFileChange" />

        <div class="upload-bar" @click="fileInput.click()">

            <!-- small file icon on the left -->
            <div class="file-icon-area">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                </svg>
            </div>

            <div class="left-sep"></div>

            <span class="filename" :class="{ placeholder: !file }">
                {{ file ? file.name : 'No file chosen' }}
            </span>

            <button v-if="file" class="clear-btn" @click.stop="clearFile" title="Remove">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"
                    stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>

            <button class="browse-btn">
                <svg width="20" height="20" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="6" width="44" height="42" rx="7" fill="#312e81" />
                    <rect x="0" y="5" width="44" height="42" rx="7" fill="#4338ca" />
                    <rect x="0" y="5" width="44" height="10" rx="7" fill="#818cf8" opacity="0.35" />
                    <rect x="8" y="2" width="28" height="22" rx="3" fill="#e0e7ff" />
                    <rect x="12" y="0" width="28" height="22" rx="3" fill="white" />
                    <rect x="15" y="6" width="20" height="3" rx="1.5" fill="#6366f1" />
                    <rect x="15" y="12" width="20" height="3" rx="1.5" fill="#6366f1" />
                    <rect x="15" y="18" width="13" height="3" rx="1.5" fill="#6366f1" opacity="0.6" />
                    <rect x="0" y="18" width="44" height="32" rx="6" fill="#312e81" />
                    <path d="M0 18 L0 13 Q0 11 3 11 L17 11 L21 18 Z" fill="#312e81" />
                    <path d="M0 26 Q0 22 4 22 L50 22 Q54 22 54 26 L52 46 Q52 50 47 50 L4 50 Q0 50 0 46 Z"
                        fill="#818cf8" />
                    <path d="M1 26 Q1 23 5 23 L49 23 Q53 23 53 26 L52 28 Q52 25 48 25 L5 25 Q2 25 2 28 Z" fill="#c7d2fe"
                        opacity="0.45" />
                    <path d="M4 49 Q0 49 0 46 L0 44 Q0 47 4 47 L47 47 Q51 47 52 44 L52 46 Q52 50 47 50 Z" fill="#312e81"
                        opacity="0.4" />
                </svg>
                Browse
            </button>
        </div>

        <div v-if="FileFormatVisible && parsedFormats.length" class="allowed-row">
            Allowed: {{ parsedFormats.map(f => f.toUpperCase()).join(', ') }} (Max {{ displayLimit }})
        </div>

        <Transition name="err">
            <p v-if="error" class="error">{{ error }}</p>
        </Transition>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
    modelValue: { type: File, default: null },  
    accept: { type: String, default: '' },
    maxFileSize: { type: String, default: '10mb' },
    FileFormatVisible: { type: Boolean, default: true },
});

const emit = defineEmits(['upload', 'update:modelValue']);  

defineExpose({ getFile, clearFile, browseFocus, hasFile });


const fileInput = ref(null);
const file = ref(null);
const error = ref(null);

function hasFile() { return file.value !== null; }

// Parses "500kb", "2mb", "2MB", or plain "10" (defaults to MB)
const parsed = computed(() => {
    const raw = String(props.maxFileSize).trim().toLowerCase();
    const match = raw.match(/^(\d+(?:\.\d+)?)\s*(kb|mb)?$/);
    if (!match) return { bytes: 10 * 1024 * 1024, label: '10MB' };
    const num = parseFloat(match[1]);
    const unit = match[2] || 'mb';
    if (unit === 'kb') return { bytes: num * 1024, label: `${num}KB` };
    return { bytes: num * 1024 * 1024, label: `${num}MB` };
});

const displayLimit = computed(() => parsed.value.label);

const parsedFormats = computed(() =>
    props.accept
        ? props.accept.split(',').map(f => f.trim().replace(/^\./, '').toLowerCase()).filter(Boolean)
        : []
);

const computedAccept = computed(() =>
    parsedFormats.value.length
        ? parsedFormats.value.map(f => '.' + f).join(',')
        : ''
);

function onFileChange(e) {
    pickFile(e.target.files[0]);
    e.target.value = '';
}

function pickFile(f) {
    if (!f) return;

    if (f.size > parsed.value.bytes) {
        error.value = `"${f.name}" exceeds ${parsed.value.label}`;
        return;
    }

    if (parsedFormats.value.length) {
        const ext = f.name.split('.').pop().toLowerCase();
        if (!parsedFormats.value.includes(ext)) {
            error.value = `"${f.name}" is not an allowed format.`;
            return;
        }
    }

    error.value = null;
    file.value = f;
    emit('upload', f);
    emit('update:modelValue', f);
}

function getFile() { return file.value; }

function clearFile() {
    file.value = null;
    error.value = null;
    emit('upload', null);
    emit('update:modelValue', null);
}
function browseFocus() {
  fileInput.value?.click();
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

.uploader {
    font-family: 'DM Sans', sans-serif;
    display: inline-flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
    max-width: 420px;
}

.hidden {
    display: none;
}

/* ── Upload bar ── */
.upload-bar {
    display: flex;
    align-items: center;
    height: 38px;
    width: 315px;
    background: #ffffff;
    border: 1.5px solid #c7d2fe;
    border-radius: 6px;
    box-shadow:
        0 2px 8px rgba(99, 102, 241, 0.08),
        inset 0 1px 0 rgba(255, 255, 255, 0.85);
    overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.upload-bar:hover {
    border-color: #818cf8;
}

/* small file icon on the left */
.file-icon-area {
    display: flex;
    align-items: center;
    padding: 0 9px 0 11px;
    flex-shrink: 0;
    opacity: 0.6;
}

/* thin separator between icon and filename */
.left-sep {
    width: 1px;
    height: 20px;
    background: #c7d2fe;
    flex-shrink: 0;
}

.filename {
    flex: 1;
    font-size: 12px;
    font-weight: 500;
    color: #1e1b4b;
    padding: 0 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    user-select: none;
}

.filename.placeholder {
    color: #a5b0cc;
    font-weight: 400;
}

.clear-btn {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1px solid #e0dbd5;
    background: #f5f3f0;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #b0a9a0;
    padding: 0;
    flex-shrink: 0;
    margin-right: 6px;
    transition: all 0.15s;
}

.clear-btn:hover {
    color: #ef4444;
    border-color: #fca5a5;
    background: #fff1f1;
    transform: rotate(90deg) scale(1.1);
}

.browse-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.02em;
    height: 100%;
    padding: 0 14px;
    border: none;
    border-left: 1px solid rgba(99, 102, 241, 0.2);
    background: linear-gradient(347deg, #00abfd9c, #0262ff);
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
    transition: filter 0.2s, box-shadow 0.2s;
    flex-shrink: 0;
}

.browse-btn:hover {
    filter: brightness(1.1);
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.22),
        0 0 0 2px rgba(184, 182, 255, 0.3);
}

.allowed-row {
    font-size: 11px;
    font-weight: 500;
    color: #a0a8c0;
    padding-left: 2px;
    letter-spacing: 0.01em;
}

.error {
    font-size: 13px;
    color: #ef4444;
    margin: 0;
    padding-left: 2px;
}

.err-enter-active {
    transition: all 0.2s ease;
}

.err-leave-active {
    transition: all 0.15s ease;
}

.err-enter-from,
.err-leave-to {
    opacity: 0;
    transform: translateY(-2px);
}
</style>