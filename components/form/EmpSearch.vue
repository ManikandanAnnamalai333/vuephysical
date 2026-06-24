<template>
    <div class="trigger-icon" @click="isOpen = true" title="Search Employee">
        <img src="../../../src/views/MutualFund/Images/info.jpg" class="SearchImg" />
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
                    <h2 class="modal-title">Employee Search</h2>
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
                <div class="search-section">

                    <!-- Search Bar -->
                    <div class="search-bar">
                        <div class="input-wrap">
                            <svg class="input-icon" xmlns="http://www.w3.org/2000/svg" width="13" height="13"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input type="text" v-model="empQuery" ref="empInputRef" placeholder="Enter Employee Name…"
                                class="search-input" @keypress="onlyAlpha" @keyup.enter="onEmpSearch" />
                        </div>
                        <button class="search-btn" type="button" :disabled="isLoading" @click="onEmpSearch">
                            <span v-if="isLoading" class="spinner"></span>
                            <span v-else>Search</span>
                        </button>
                    </div>

                    <!-- Results Table -->
                    <div v-if="empResults.length" class="table-wrapper">
                        <table class="result-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Emp ID</th>
                                    <th>Employee Name</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, index) in empResults" :key="row.EMPNO">
                                    <td class="index-cell">{{ index + 1 }}</td>
                                    <td class="empid-cell">{{ row.EMPNO }}</td>
                                    <td>{{ row.EMPNAME }}</td>
                                    <td class="action-cell">
                                        <button class="select-btn" @click="onSelectRow(row)">Select</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Empty / No-Data State -->
                    <div v-else class="empty-state">
                        <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none"
                            :stroke="noDataMsg ? '#f59e0b' : '#b0bec5'" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <p :class="noDataMsg ? 'no-data-msg' : ''">
                            {{ noDataMsg || 'Enter a name and click Search' }}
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
    import AlertMask from "@/components/form/AlertMask.vue";
    import { CommonAlertMask } from "@/composables/CommonAlertMask";
    import { MFAPI } from "@/services/CommonAPI";

    const emit = defineEmits(["select"]);

    const { showAlert, alertMessage, showAlertMask, closeAlert } = CommonAlertMask();

    const isOpen = ref(false);
    const empQuery = ref("");
    const empResults = ref([]);
    const noDataMsg = ref("");
    const isLoading = ref(false);
    const empInputRef = ref(null);

    const onEmpSearch = async () => {
        noDataMsg.value = "";
        empResults.value = [];

        if (!empQuery.value.trim()) {
            showAlertMask("Please Enter Employee Name", empInputRef.value);
            return;
        }

        isLoading.value = true;
        try {
            const payload = {
                empname: empQuery.value.trim(),
            };

            const data = await MFAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "MutualFund",
                process: "EmpNameFetch",
                payload: payload,
                param:'payload',
            });

            empResults.value = data.PayLoad ?? [];

            if (empResults.value.length === 0) {
                noDataMsg.value = "No employees found.";
            }

        } catch (err) {
            console.error("Search error:", err);
            noDataMsg.value = "Something went wrong. Please try again.";
        } finally {
            isLoading.value = false;
        }
    };

    const onlyAlpha = (event) => {
        const char = String.fromCharCode(event.which);
        if (!/^[a-zA-Z\s]+$/.test(char)) event.preventDefault();
    };

    const onSelectRow = (row) => {
        emit("select", {
            empId: row.EMPNO,
            empName: row.EMPNAME,
        });
        closeModal();
    };

    const closeModal = () => {
        isOpen.value = false;
        empQuery.value = "";
        empResults.value = [];
        noDataMsg.value = "";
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
        /* border-radius: 8px; */
        /* background: #1565c0; */
        color: #ffffff;
        cursor: pointer;
        transition: background 0.2s, transform 0.15s;
        /* box-shadow: 0 2px 6px rgba(21, 101, 192, 0.38); */
    }


    .SearchImg {
        cursor: pointer;
        position: relative;
        top: 30px;
        padding: 0px 8px;
        width: 35px;
        height: 20px;
        margin-top: -58px;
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
        width: min(720px, 94vw);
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
        max-width: 480px;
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

    /* ── Search Button ── */
    .search-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 72px;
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

    .search-btn:hover:not(:disabled) {
        background: #0d47a1;
        transform: translateY(-1px);
    }

    .search-btn:active:not(:disabled) {
        transform: translateY(0);
    }

    .search-btn:disabled {
        background: #90a4ae;
        cursor: not-allowed;
    }

    /* ── Spinner ── */
    .spinner {
        display: inline-block;
        width: 13px;
        height: 13px;
        border: 2px solid rgba(255, 255, 255, 0.4);
        border-top-color: #ffffff;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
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
    }

    /* ── Emp ID cell ── */
    .index-cell {
        color: #90a4ae;
        font-size: 12px;
        width: 36px;
        font-weight: 500;
    }

    .empid-cell {
        font-family: 'Courier New', monospace;
        font-size: 12.5px;
        color: #1565c0;
        font-weight: 600;
        letter-spacing: 0.4px;
        white-space: nowrap;
    }

    /* Action cell */
    .action-cell {
        width: 90px;
    }

    .select-btn {
        padding: 4px 14px;
        font-size: 12px;
        font-weight: 600;
        background: #1565c0;
        color: #ffffff;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        transition: background 0.15s, transform 0.1s;
    }

    .select-btn:hover {
        background: #0d47a1;
        transform: translateY(-1px);
    }

    .select-btn:active {
        transform: translateY(0);
    }
</style>