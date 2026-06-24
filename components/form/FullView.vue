<template>
    <div class="cfv-overlay" @click.self="$emit('close')">
        <div class="cfv-modal">

            <div class="cfv-modal__header" style="background:#004a93;">
                <div class="cfv-modal__accent"></div>
                <h2 class="cfv-modal__title">{{ productConfig.title }}</h2>
                <div class="cfv-modal__accent"></div>
                <button class="cfv-close-btn" @click="$emit('close')" title="Close">✕</button>
            </div>

            <div class="cfv-infobar" style="background: rgb(235 247 255);">
                <div class="cfv-infobar__item">
                    <span class="cfv-infobar__label">Branch Name</span> &nbsp;&nbsp;
                    <span class="cfv-infobar__value">{{ branchName }}</span>
                </div>
                <div class="cfv-infobar__item">
                    <span class="cfv-infobar__label">Investment Mode</span>&nbsp;&nbsp;
                    <span class="cfv-infobar__value">{{ invmode }}</span>
                </div>
                <div class="cfv-infobar__item">
                    <span class="cfv-infobar__label">Acknowledgement No</span>&nbsp;&nbsp;
                    <span class="cfv-infobar__value">{{ ackno }}</span>
                </div>
            </div>

            <div class="cfv-modal__body">
                <div class="cfv-table-wrapper" v-if="headerRow && !isLoading">

                    <!-- SECTION 1 : Static investor / scheme details-->
                    <table class="cfv-detail-table" :style="{ '--tbl-bg': productConfig.tableBg }">

                        <tr>
                            <td class="k">Investor Type</td>
                            <td class="v">{{ headerRow['Investor Type'] }}</td>
                            <td class="k">Investor Code</td>
                            <td class="v">{{ headerRow['Investor Code'] }}</td>
                            <td class="k"></td>
                            <td class="v"></td>
                        </tr>

                        <tr>
                            <td class="k">Name</td>
                            <td class="v">{{ headerRow['Name'] }}</td>
                            <td class="k">PAN No.</td>
                            <td class="v">{{ headerRow['PAN No'] }}</td>
                            <td class="k">DOB</td>
                            <td class="v">{{ headerRow['DOB'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Second Name</td>
                            <td class="v">{{ headerRow['Second Name'] }}</td>
                            <td class="k">PAN No2</td>
                            <td class="v">{{ headerRow['PAN No2'] }}</td>
                            <td class="k">DOB2</td>
                            <td class="v">{{ headerRow['DOB2'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Third Name</td>
                            <td class="v">{{ headerRow['Third Name'] }}</td>
                            <td class="k">PAN No3</td>
                            <td class="v">{{ headerRow['PAN No3'] }}</td>
                            <td class="k">DOB3</td>
                            <td class="v">{{ headerRow['DOB3'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Address Detail</td>
                            <td class="v">{{ headerRow['Address Detail'] }}</td>
                            <td class="k">DPID</td>
                            <td class="v">{{ headerRow['DPID'] }}</td>
                            <td class="k">Clid</td>
                            <td class="v">{{ headerRow['Clid'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Address2</td>
                            <td class="v">{{ headerRow['Address2'] }}</td>
                            <td class="k">Phone</td>
                            <td class="v">{{ headerRow['Phone'] }}</td>
                            <td class="k">Mobile</td>
                            <td class="v">{{ headerRow['Mobile'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Address3</td>
                            <td class="v">{{ headerRow['Address3'] }}</td>
                            <td class="k">MAPIN No.</td>
                            <td class="v" colspan="3">{{ headerRow['MAPIN No'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Address4</td>
                            <td class="v">{{ headerRow['Address4'] }}</td>
                            <td class="k">Pin</td>
                            <td class="v">{{ headerRow['Pin'] }}</td>
                            <td class="k">Email</td>
                            <td class="v">{{ headerRow['Email'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Investment Mode</td>
                            <td class="v">{{ headerRow['Investment Mode'] }}</td>
                            <td class="k">SIP Type</td>
                            <td class="v">{{ headerRow['SIP Type'] }}</td>
                            <td class="k">Company Name</td>
                            <td class="v">{{ headerRow['Company Name'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Folio</td>
                            <td class="v">{{ headerRow['Folio'] }}</td>
                            <td class="k">Investment Amount</td>
                            <td class="v">{{ headerRow['Investment Amount'] }}</td>
                            <td class="k">No of Instrument</td>
                            <td class="v">{{ headerRow['No of Instrument'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">SIP Mode</td>
                            <td class="v">{{ headerRow['SIP Mode'] }}</td>
                            <td class="k">SIP Invest Mode</td>
                            <td class="v">{{ headerRow['SIP Invest Mode'] }}</td>
                            <td class="k">Frequency</td>
                            <td class="v">{{ headerRow['Frequency'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Cheque Day</td>
                            <td class="v">{{ headerRow['Cheque Day'] }}</td>
                            <td class="k">D/S</td>
                            <td class="v">{{ headerRow['D/S'] }}</td>
                            <td class="k">Appl. No.</td>
                            <td class="v">{{ headerRow['Appl_No'] }}</td>
                        </tr>

                        <tr>
                            <td class="k">Remarks</td>
                            <td class="v" colspan="5" v-html="cleanText(headerRow['Remarks'])"></td>
                        </tr>

                        <tr>
                            <td class="k">Created Date</td>
                            <td class="v">{{ headerRow['Created Date'] }}</td>
                            <td class="k">Created User</td>
                            <td class="v" colspan="3" v-html="cleanText(headerRow['Created User'])"></td>
                        </tr>

                        <tr>
                            <td class="k">Updated Date</td>
                            <td class="v">{{ headerRow['Updated Date'] }}</td>
                            <td class="k">Updated User</td>
                            <td class="v" colspan="3" v-html="cleanText(headerRow['Updated User'])"></td>
                        </tr>

                        <tr v-if="headerRow['SIP Cancelled']">
                            <td class="k">SIP Cancelled</td>
                            <td class="v" colspan="5" v-html="cleanText(headerRow['SIP Cancelled'])"></td>
                        </tr>

                        <tr>
                            <td class="k">Status</td>
                            <td class="v cfv-status" colspan="5" v-html="cleanText(headerRow['Status'])"></td>
                        </tr>

                    </table>

                    <!-- 2 : SIP Installment loop table-->
                    <table class="cfv-loop-table" :style="{ '--tbl-bg': productConfig.tableBg }" v-if="rows.length">
                        <thead>
                            <tr>
                                <th>Sno</th>
                                <th>Cheq/DD No.<br>Cheq/DD Date</th>
                                <th>Bank Name<br>Bank Place</th>
                                <th>Chq/DD Amount Rs.</th>
                                <th>Nav Date<br>Nav Rate</th>
                                <th>Nav Units<br>Nav Amount</th>
                                <th>D/S</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in rows" :key="row['Sno']">
                                <td class="center">{{ row['Sno'] }}</td>
                                <td v-html="formatBr(row['Cheq/DD_No<br>Chq/DD Date'])"></td>
                                <td v-html="formatBr(row['Bank Name<br>Bank Place'])"></td>
                                <td v-html="row['Chq/DD Amount Rs'] ?? ''"></td>
                                <td v-html="formatBr(row['Nav Date<br>Nav Rate'])"></td>
                                <td v-html="formatBr(row['Nav Units<br>Nav Amount'])"></td>
                                <td class="center">{{ row['D/S'] ?? '' }}</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

                <div class="cfv-nodata" v-if="!isLoading && !headerRow">
                    No records found.
                </div>
            </div>
        </div>

        <!-- Loader -->
        <div class="cfv-loader-overlay" v-if="isLoading">
            <div class="cfv-loader-box">
                <div class="cfv-spinner" :style="{ borderTopColor: productConfig.headerBg }"></div>
                <p class="cfv-loader-text" :style="{ color: productConfig.headerBg }">Fetching Details...</p>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, computed, onMounted } from "vue";
    import { DPAPI } from "@/services/CommonAPI";

    const props = defineProps({
        ackno: { type: [String, Number], required: true },
        rgn: { type: [String, Number], required: true },
        brn: { type: [String, Number], required: true },
        invmode: { type: String, default: '' },
        status: { type: String, default: 'M' }
    });

    defineEmits(['close']);

    const PRODUCT_MAP = {
        P: {title: 'PO SCHEME DETAILS',headerBg: '#7c3aed', tableBg: '#ede9fe' },
        I: {title: 'IPO SCHEME DETAILS',headerBg: '#2563eb', tableBg: '#dbeafe' },
        B: {title: 'BONDS DETAILS',headerBg: '#dc2626', tableBg: '#fee2e2'},
        M: {title: 'MUTUAL FUND DETAILS',headerBg: '#479e92',      tableBg: '#e0f5f3'},
        D: {title: 'DEPOSIT DETAILS',headerBg: '#0891b2', tableBg: '#cffafe'},
        O: {title: 'OFS SCHEME DETAILS',headerBg: '#4f46e5', tableBg: '#e0e7ff'},
        FFR: {title: 'FFR SCHEME DETAILS',headerBg: '#9333ea', tableBg: '#f3e8ff'},
    };
    const productConfig = computed(() => PRODUCT_MAP[props.status] ?? PRODUCT_MAP['M']);

    const isLoading = ref(false);
    const branchName = ref('');
    const rows = ref([]);
    const headerRow = ref(null);

    function cleanText(val) {
        if (val == null) return '';
        // Remove colspanNcolspan prefix (N = one or more digits)
        return String(val).replace(/^colspan\d+colspan/i, '').trim();
    }

    function formatBr(val) {
        if (val == null) return '';
        return String(val);
    }

    const fetchBranchName = async () => {
        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "PMI",
                process: "PMIRgnBrMstr",
                payload: { region: props.rgn, branch: props.brn }
            });
            branchName.value = response
                ? `${response.RGN_NAME ?? ''} - ${response.BRN_NAME ?? ''}`
                : `Region ${props.rgn} - Branch ${props.brn}`;
        } catch {
            branchName.value = `Region ${props.rgn} - Branch ${props.brn}`;
        }
    };

    const fetchFullView = async () => {
        try {
            isLoading.value = true;

            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "PMI",
                process: "PmiBranchwiseFullViewbrok",
                payload: {
                    Input_region: props.rgn,
                    Input_branch: props.brn,
                    Input_Ack_no: props.ackno
                }
            });

            // Normalise payload key (API returns "PayLoad" or "Payload")
            const raw = response?.Payload ?? response?.PayLoad ?? '[]';
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : (Array.isArray(raw) ? raw : []);

            rows.value = parsed;          // keep all rows for the loop table
            headerRow.value = parsed[0] ?? null; // first row for static section

        } catch (err) {
            console.error("FullView fetch error:", err);
            rows.value = [];
            headerRow.value = null;
        } finally {
            isLoading.value = false;
        }
    };

    onMounted(() => {
        fetchBranchName();
        fetchFullView();
    });
</script>

<style scoped>
    .cfv-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .cfv-modal {
        background: #ffffff;
        border-radius: 14px;
        width: 94vw;
        max-width: 1314px;
        max-height: 94vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.28);
        overflow: hidden;
    }

    .cfv-modal__header {
        height: 42px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        flex-shrink: 0;
    }

    .cfv-modal__accent {
        height: 1px;
        flex: 1;
        background:white;
    }

    .cfv-modal__title {
        margin: 0;
        font-size: 0.78rem;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        white-space: nowrap;
    }

    .cfv-close-btn {
        /* background: rgba(255, 255, 255, 0.18); */
        border: 1px solid white;
        /* color: #fff; */
        background: white;
        /* border: 1px solid #ef0000; */
        color: #ff0000;
        font-weight: bolder;
        border-radius: 50%;
        width: 26px;
        height: 26px;
        font-size: 0.7rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background 0.15s;
    }

    .cfv-close-btn:hover {
        /* background: rgba(255, 255, 255, 0.35); */
          border: 2px solid #ef0000;
        /* color: #fff; */
    }

    .cfv-infobar {
        display: flex;
        border-bottom: 1px solid #e5e7eb;
        flex-shrink: 0;
    }

    .cfv-infobar__item {
        flex: 1;
        /* display: flex; */
        flex-direction: column;
        padding: 7px 14px;
        border-right: 1px solid rgba(0, 0, 0, 0.08);
    }

    .cfv-infobar__item:last-child {
        border-right: none;
    }

    .cfv-infobar__label {
        font-size: 12px;
        font-weight: 700;
        color: #838383;
        letter-spacing: 0.07em;
        text-transform: uppercase;
        margin-bottom: 2px;
    }

    .cfv-infobar__value {
        font-size: 0.78rem;
        font-weight: 700;
        color: #111827;
    }

    .cfv-modal__body {
        flex: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }

    .cfv-table-wrapper {
        flex: 1;
        overflow: auto;
        scrollbar-width: thin;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }


    .cfv-detail-table {
        width: 100%;
        border-collapse: collapse;
        font-family: 'jost';
        font-size: 0.72rem;
    }

    .cfv-detail-table td {
        border: 1px solid #b2d8d8;
        padding: 4px 8px;
        vertical-align: top;
    }

    .cfv-detail-table .k {
        color: #5a5959;
        background: #f9f9f9;
        white-space: nowrap;
        width: 14%;
        font-size: 14px;
        letter-spacing: 0.60px;
    }

    /* Value cell */
    .cfv-detail-table .v {
        font-weight: 500;
        color: #000000;
        background: #ffffff;
        width: 20%;
        letter-spacing: 1px;
    }

    /* Status row – brownish / coloured text already applied via v-html inline styles */
    .cfv-status {
        color: #138000;
    }

    /* ══════════════════════════════════════════════════════════════════════════
   LOOP TABLE  (SIP instalment rows – mirrors the old ASP loop)
   ══════════════════════════════════════════════════════════════════════════ */
    .cfv-loop-table {
        width: 100%;
        border-collapse: collapse;
        font-family:'Jost';
        font-size: 0.72rem;
    }

    .cfv-loop-table th,
    .cfv-loop-table td {
        border: 1px solid #b2d8d8;
        padding: 4px 8px;
        vertical-align: top;
    }

    .cfv-loop-table thead tr {
       background: #ebf7ff;
    }

    .cfv-loop-table th {
        font-weight: 700;
        color: #003493;
        white-space: nowrap;
        text-align: left;
        font-size: 14px;
    }

    .cfv-loop-table tbody tr:nth-child(odd) {
        background: #ffffff;
    }

    .cfv-loop-table tbody tr:nth-child(even) {
        background: #f7fdfc;
    }

    .cfv-loop-table td {
    /* letter-spacing: 1px; */
    /* font-weight: 500; */
    color: #373737;
    font-size: 13px;
    /* font-weight: 500; */
    color: #000000;
    background: #ffffff;
    /* width: 20%; */
    letter-spacing: 1px;
    }

    .cfv-loop-table td.center {
        text-align: center;
    }

    .cfv-nodata {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #6b7280;
        font-size: 0.82rem;
        padding: 40px;
    }

    .cfv-loader-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.38);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .cfv-loader-box {
        background: #ffffff;
        border-radius: 12px;
        padding: 32px 40px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    .cfv-spinner {
        width: 44px;
        height: 44px;
        border: 4px solid #e5e7eb;
        border-radius: 50%;
        animation: cfv-spin 0.75s linear infinite;
    }

    @keyframes cfv-spin {
        to {
            transform: rotate(360deg);
        }
    }

    .cfv-loader-text {
        margin: 0;
        font-size: 0.82rem;
        font-weight: 600;
        letter-spacing: 0.05em;
    }

    @media (max-width: 700px) {
        .cfv-infobar {
            flex-direction: column;
        }

        .cfv-infobar__item {
            border-right: none;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .cfv-modal__title {
            font-size: 0.68rem;
            letter-spacing: 0.08em;
        }

        .cfv-detail-table,
        .cfv-loop-table {
            font-size: 0.65rem;
        }

        .cfv-detail-table .k,
        .cfv-detail-table .v {
            width: auto;
        }
    }
</style>