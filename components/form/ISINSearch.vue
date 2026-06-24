<template>
    <div class="trigger-icon" @click="isOpen = true" title="Open Search">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
    </div>

    <div v-if="isOpen" class="mask-overlay" @click.self="closeModal">
        <div class="modal-container">

            <!-- Modal Header -->
            <div class="modal-header">
                <div class="modal-title-wrap">
                    <span class="modal-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </span>
                    <h2 class="modal-title">
                        {{ FieldType === 'demat' ? 'Demat Search' : 'MF Demat Search' }}
                    </h2>
                </div>
                <button class="close-btn" @click="closeModal">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            </div>

            <!-- Modal Body -->
            <div class="modal-body">

                <!-- Demat Search -->
                <div v-if="FieldType === 'demat'" class="search-section">
                    <div class="search-bar">
                        <div class="input-wrap">
                            <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="13" height="13"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input type="text" v-model="dematQuery" ref="DematCmpnynme"
                                placeholder="Search company name…" class="search-input" @keypress="onlyAlpha"
                                @keyup.enter="onDematSearch" />
                        </div>
                        <button class="search-btn" @click="onDematSearch">Search</button>
                    </div>

                    <!-- Results Table -->
                    <div v-if="dematResults.length" class="table-wrapper">
                        <table class="result-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>ISIN No</th>
                                    <th>Company Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, index) in dematResults" :key="row.sma_isin" @click="onSelectRow(row)">
                                    <td class="index-cell">{{ index + 1 }}</td>
                                    <td class="isin-cell">{{ row.sma_isin }}</td>
                                    <td>{{ row.SMA_Cmpy_Nm }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="empty-state">
                        <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none"
                            :stroke="dematNoData ? '#f59e0b' : '#b0bec5'" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <p :class="dematNoData ? 'no-data-msg' : ''">
                            {{ dematNoData || '' }}
                        </p>
                    </div>
                </div>

                <!-- MF Demat Search -->
                <div v-if="FieldType === 'mfdemat'" class="search-section">
                    <div class="search-bar">
                        <div class="input-wrap">
                            <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="13" height="13"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input type="text" v-model="mfDematQuery" ref="MFDematCmpnynme"
                                placeholder="Search MF demat…" class="search-input" @keypress="onlyAlpha"
                                @keyup.enter="onMFDematSearch" />
                        </div>
                        <button class="search-btn" @click="onMFDematSearch">Search</button>
                    </div>

                    <!-- Results Table -->
                    <div v-if="mfDematResults.length" class="table-wrapper">
                        <table class="result-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>ISIN No</th>
                                    <th>Company Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, index) in mfDematResults" :key="row.sma_ISIN"
                                    @click="onSelectRow(row)">
                                    <td class="index-cell">{{ index + 1 }}</td>
                                    <td class="isin-cell">{{ row.sma_ISIN }}</td>
                                    <td>{{ row.SMA_Cmpy_Nm }}</td>
                                </tr>

                            </tbody>
                        </table>
                    </div>

                    <!-- Empty State -->
                    <div v-else class="empty-state">
                        <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none"
                            :stroke="mfDematNoData ? '#f59e0b' : '#b0bec5'" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <p :class="mfDematNoData ? 'no-data-msg' : ''">
                            {{ mfDematNoData || '' }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <AlertMask :visible="showAlert" :message="alertMessage" @close="closeAlert" />
</template>

<script setup>
    import { ref } from "vue";
    import AlertMask from '../../components/form/AlertMask.vue';
    import { CommonAlertMask } from "@/composables/CommonAlertMask";
    import { useISINSearchStore } from "@/stores/ISINSearchStore";
    import { storeToRefs } from "pinia";

    const props = defineProps({
        FieldType: {
            type: String,
            required: true,
            validator: (val) => ["demat", "mfdemat"].includes(val),
        },
    });

    const { showAlert, alertMessage, showAlertMask, closeAlert } = CommonAlertMask();

    const isinStore = useISINSearchStore();
    const { dematResults, mfDematResults } = storeToRefs(isinStore);

    const isOpen = ref(false);
    const dematQuery = ref("");
    const mfDematQuery = ref("");
    const DematCmpnynme = ref(null);
    const MFDematCmpnynme = ref(null);

    // ── No data messages (shown inside modal, not in AlertMask)
    const dematNoData = ref('');
    const mfDematNoData = ref('');

    // ── Demat Search
    const onDematSearch = async () => {
        dematNoData.value = '';
        if (!dematQuery.value) {
            showAlertMask("Please Enter CompanyName", DematCmpnynme.value);
            return;
        }
        const res = await isinStore.searchDemat(dematQuery.value);
        if (res?.Res === "1") {
            dematNoData.value = res.Msg || "No Data Found";
        }
    };

    // ── MF Demat Search
    const onMFDematSearch = async () => {
        mfDematNoData.value = '';
        if (!mfDematQuery.value) {
            showAlertMask("Please Enter CompanyName", MFDematCmpnynme.value);
            return;
        }
        const res = await isinStore.searchMFDemat(mfDematQuery.value);
        if (res?.Res === "1") {
            mfDematNoData.value = res.Msg || "No Data Found";
        }
    };

    // ── Allow letters and spaces only
    const onlyAlpha = (event) => {
        const char = String.fromCharCode(event.which);
        if (!/^[a-zA-Z\s]+$/.test(char)) event.preventDefault();
    };

    // ── Close and reset everything
    const closeModal = () => {
        isOpen.value = false;
        dematQuery.value = "";
        mfDematQuery.value = "";
        dematNoData.value = "";
        mfDematNoData.value = "";
        isinStore.dematResults = [];
        isinStore.mfDematResults = [];
    };
    const emit = defineEmits(["select"]);

    const onSelectRow = (row) => {
        emit("select", {
            isin: row.sma_isin ?? row.sma_ISIN,
            companyName: row.SMA_Cmpy_Nm,
        });
        closeModal();
    };
</script>

<style scoped>
    /* ── Trigger Icon ── */
    .trigger-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 8px;
        background: #1565c0;
        color: #ffffff;
        cursor: pointer;
        transition: background 0.2s, transform 0.15s;
        box-shadow: 0 2px 6px rgba(21, 101, 192, 0.38);
    }

    .trigger-icon:hover {
        background: #0d47a1;
        transform: translateY(-1px);
    }

    /* ── Mask Overlay ── */
    .mask-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.52);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    /* ── Modal Container ── */
    .modal-container {
        background: #f4f6f9;
        border-radius: 12px;
        width: min(860px, 94vw);
        max-height: 86vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25), 0 4px 16px rgba(0, 0, 0, 0.12);
        animation: popIn 0.2s ease;
    }

    @keyframes popIn {
        from {
            opacity: 0;
            transform: scale(0.96) translateY(10px);
        }

        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    /* ── Modal Header ── */
    .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 18px;
        background: #1565c0;
        flex-shrink: 0;
    }

    .modal-title-wrap {
        display: flex;
        align-items: center;
        gap: 9px;
    }

    .modal-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 6px;
        color: #ffffff;
    }

    .modal-title {
        font-size: 14px;
        font-weight: 700;
        color: #ffffff;
        margin: 0;
    }

    /* ── Close Button ── */
    .close-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: #ffffff;
        cursor: pointer;
        transition: background 0.15s;
    }

    .close-btn:hover {
        background: rgba(255, 255, 255, 0.28);
    }

    /* ── Modal Body ── */
    .modal-body {
        padding: 18px;
        overflow-y: auto;
        flex: 1;
        background: #f4f6f9;
    }

    /* ── Search Section ── */
    .search-section {
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    /* ── Search Bar ── */
    .search-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        background: #ffffff;
        padding: 8px 10px;
        border-radius: 9px;
        border: 1px solid #dde3ed;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
        max-width: 460px;
    }

    .input-wrap {
        position: relative;
        flex: 1;
    }

    .input-icon {
        position: absolute;
        left: 8px;
        top: 50%;
        transform: translateY(-50%);
        color: #90a4ae;
        pointer-events: none;
    }

    .search-input {
        width: 100%;
        padding: 6px 10px 6px 28px;
        font-size: 13px;
        border: 1.5px solid #e0e7ef;
        border-radius: 6px;
        outline: none;
        background: #f8fafc;
        color: #1a2332;
        transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
        box-sizing: border-box;
    }

    .search-input::placeholder {
        color: #aab4c0;
    }

    .search-input:focus {
        border-color: #1565c0;
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(21, 101, 192, 0.1);
    }

    .search-btn {
        padding: 6px 16px;
        font-size: 13px;
        font-weight: 600;
        background: #1565c0;
        color: #ffffff;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: background 0.18s, transform 0.12s;
        white-space: nowrap;
        flex-shrink: 0;
    }

    .search-btn:hover {
        background: #0d47a1;
        transform: translateY(-1px);
    }

    .search-btn:active {
        transform: translateY(0);
    }

    /* ── Empty State ── */
    .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 50px 24px;
        min-height: 220px;
        text-align: center;
        background: #ffffff;
        border: 1.5px dashed #cfd8e3;
        border-radius: 10px;
    }

    .empty-state p {
        font-size: 13px;
        color: #90a4ae;
        margin: 0;
    }

    /* ── No Data Message ── */
    .no-data-msg {
        font-size: 13px;
        color: #f59e0b !important;
        font-weight: 600;
        margin: 0;
    }

    /* ── Table Wrapper ── */
    .table-wrapper {
        background: #ffffff;
        border-radius: 10px;
        overflow: hidden;
        max-height: 380px;
        overflow-y: auto;
        border: 1px solid #dde3ed;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
    }

    .table-wrapper::-webkit-scrollbar {
        width: 5px;
    }

    .table-wrapper::-webkit-scrollbar-track {
        background: #f4f6f9;
    }

    .table-wrapper::-webkit-scrollbar-thumb {
        background: #c5cfd8;
        border-radius: 99px;
    }

    .table-wrapper::-webkit-scrollbar-thumb:hover {
        background: #90a4ae;
    }

    /* ── Table ── */
    .result-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
    }

    .result-table thead th {
        background: #e8edf5;
        color: #546e7a;
        padding: 9px 14px;
        text-align: left;
        font-weight: 600;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.7px;
        position: sticky;
        top: 0;
        z-index: 1;
        border-bottom: 1px solid #dde3ed;
    }

    .result-table td {
        padding: 9px 14px;
        border-bottom: 1px solid #eef1f5;
        color: #263238;
        vertical-align: middle;
    }

    .result-table tbody tr:last-child td {
        border-bottom: none;
    }

    .result-table tbody tr {
        background: #ffffff;
        transition: background 0.12s;
    }

    .result-table tbody tr:nth-child(even) {
        background: #f9fafc;
    }

    .result-table tbody tr:hover {
        background: #e3eaf8;
        cursor: pointer;
    }

    .index-cell {
        color: #90a4ae;
        font-size: 12px;
        width: 36px;
        font-weight: 500;
    }

    .isin-cell {
        font-family: 'Courier New', monospace;
        font-size: 12.5px;
        color: #1565c0;
        font-weight: 600;
        letter-spacing: 0.4px;
    }
</style>