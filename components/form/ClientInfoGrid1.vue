<template>
    <div class="docentry_info-grid">

        <!-- Holder's Name — PAN -->
        <div class="docentry_card">
            <div class="docentry_card-header docentry_indigo">
                <svg class="docentry_card-hicon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Holder's Name — PAN</span>
            </div>

            <div class="docentry_card-body">
                <div class="docentry_holder-rows">

                    <!-- 1st Holder (Primary — read-only) -->
                    <div class="docentry_holder-row docentry_primary-row">
                        <div class="docentry_hcell" style="flex: 0 0 72px">
                            <span class="docentry_hcell-label">Cust ID</span>
                            <span class="docentry_hcell-val docentry_mono">{{ customerInfo.custId }}</span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 1">
                            <span class="docentry_hcell-label">Name</span>
                            <span class="docentry_hcell-val">{{ customerInfo.clientName }}</span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 0 0 120px">
                            <span class="docentry_hcell-label">PAN</span>
                            <span class="docentry_hcell-val docentry_mono">{{ customerInfo.panNo }}</span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_custid-wrap" style="visibility: hidden;">
                            <IEPCustId @select="(data) => onHolderSelect(data, 3)" />
                            <button v-if="holders[1].clientName" class="docentry_remove-btn" @click="removeHolder(3)"
                                title="Remove Holder">
                                <svg width="7" height="7" viewBox="0 0 10 10" fill="none">
                                    <path d="M1 1L9 9M9 1L1 9" stroke="#dc2626" stroke-width="2"
                                        stroke-linecap="round" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- 2nd Holder -->
                    <div class="docentry_holder-row docentry_ghost-row"
                        :class="{ 'docentry_filled-row': holders[1].clientName }">
                        <div class="docentry_hcell" style="flex: 0 0 72px">
                            <span class="docentry_hcell-val"
                                :class="holders[1].custId ? 'docentry_mono' : 'docentry_empty'">
                                {{ holders[1].custId || '2ND CUSTID' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 1">
                            <span class="docentry_hcell-val" :class="holders[1].clientName ? '' : 'docentry_empty'">
                                {{ holders[1].clientName || '2ND HOLDER NAME' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 0 0 120px">
                            <span class="docentry_hcell-val"
                                :class="holders[1].panNo ? 'docentry_mono' : 'docentry_empty'">
                                {{ holders[1].panNo || 'PAN' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_custid-wrap">
                            <IEPCustId @select="(data) => onHolderSelect(data, 1)" />
                            <button v-if="holders[1].clientName" class="docentry_remove-btn" @click="removeHolder(1)"
                                title="Remove Holder">
                                <svg width="7" height="7" viewBox="0 0 10 10" fill="none">
                                    <path d="M1 1L9 9M9 1L1 9" stroke="#dc2626" stroke-width="2"
                                        stroke-linecap="round" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- 3rd Holder -->
                    <div class="docentry_holder-row docentry_ghost-row"
                        :class="{ 'docentry_filled-row': holders[2].clientName }">
                        <div class="docentry_hcell" style="flex: 0 0 72px">
                            <span class="docentry_hcell-val"
                                :class="holders[2].custId ? 'docentry_mono' : 'docentry_empty'">
                                {{ holders[2].custId || '3RD CUSTID' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 1">
                            <span class="docentry_hcell-val" :class="holders[2].clientName ? '' : 'docentry_empty'">
                                {{ holders[2].clientName || '3RD HOLDER NAME' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_hcell" style="flex: 0 0 120px">
                            <span class="docentry_hcell-val"
                                :class="holders[2].panNo ? 'docentry_mono' : 'docentry_empty'">
                                {{ holders[2].panNo || 'PAN' }}
                            </span>
                        </div>
                        <div class="docentry_cell-div"></div>
                        <div class="docentry_custid-wrap">
                            <IEPCustId @select="(data) => onHolderSelect(data, 2)" />
                            <button v-if="holders[2].clientName" class="docentry_remove-btn" @click="removeHolder(2)"
                                title="Remove Holder">
                                <svg width="7" height="7" viewBox="0 0 10 10" fill="none">
                                    <path d="M1 1L9 9M9 1L1 9" stroke="#dc2626" stroke-width="2"
                                        stroke-linecap="round" />
                                </svg>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <!-- Investor Communication Address -->
        <div class="docentry_card">
            <div class="docentry_card-header docentry_teal">
                <svg class="docentry_card-hicon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Investor Communication Address</span>
            </div>
            <div class="docentry_card-body docentry_address-body">
                <div class="docentry_address-lines">
                    <p>{{ customerInfo.address1 }}</p>
                    <p>{{ customerInfo.address2 }}</p>
                    <p>{{ customerInfo.address3 }}</p>
                    <p>{{ customerInfo.address4 }}</p>
                    <p>{{ customerInfo.address5 }}</p>
                </div>
                <div class="docentry_pin-chip">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                    </svg>
                    {{ customerInfo.pinCode }}
                </div>
            </div>
        </div>

        <!-- Investor E-Contact Details -->
        <div class="docentry_card">
            <div class="docentry_card-header docentry_violet">
                <svg class="docentry_card-hicon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>Investor E-Contact Details</span>
            </div>
            <div class="docentry_card-body">
                <div class="docentry_contact-row">
                    <div class="docentry_cicon docentry_mobile">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2">
                            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                            <line x1="12" y1="18" x2="12.01" y2="18" />
                        </svg>
                    </div>
                    <div class="docentry_cinfo">
                        <span class="docentry_clabel">Mobile</span>
                        <span class="docentry_cval">{{ customerInfo.mobile }}</span>
                    </div>
                </div>
                <div class="docentry_contact-row">
                    <div class="docentry_cicon docentry_email">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                    </div>
                    <div class="docentry_cinfo">
                        <span class="docentry_clabel">Email</span>
                        <span class="docentry_cval">{{ customerInfo.email }}</span>
                    </div>
                </div>
                <div class="docentry_ref-bar">
                    <span class="docentry_ref-val">{{ refString }}</span>
                </div>
            </div>
        </div>

    </div>
    <AlertMask :visible="showAlert" :message="alertMessage" @close="closeAlert" />
</template>

<script setup>
    import { ref, computed,onMounted } from 'vue';
    import IEPCustId from '../../components/form/IEPCustId.vue';
    import AlertMask from "../../components/form/AlertMask.vue";
    import { CommonAlertMask } from "@/composables/CommonAlertMask";
    const { showAlert, alertMessage, showAlertMask, closeAlert } = CommonAlertMask();


    // const customerList = ref([
    //     {
    //         Region: '1',
    //         Branch: '1',
    //         custId: '302927',
    //         clientName: 'ASHOK S',
    //         panNo: 'AHTPA4366K',
    //         address1: 'NO 7 SRI SAI GRUHA APARTMENTS F3 1ST FLOOR T',
    //         address2: 'PEERKANKARANAI SOORATTHAMMAN KOIL',
    //         address3: 'PERUNGALATH',
    //         address4: 'SRINIVASANAGAR KANCHEEPURAM',
    //         address5: 'KANCHEEPURAM',
    //         pinCode: '600063',
    //         mobile: '7708258297',
    //         email: 'ashok1981_01@yahoo.com',
    //         dpId: 'IN300441',
    //         clntId: '11080892',
    //         marketCode: 'C0278A129',
    //         Entry_user: 'M00701',
    //     },
    // ]);
    // Read once from sessionStorage
    const raw = ref({});
    onMounted(() => {
        try {
            raw.value = JSON.parse(sessionStorage.getItem('ProductDetails') || '{}');
           // console.log('Loaded:', raw.value);
        } catch { raw.value = {}; }
    });

    const customerInfo = computed(() => ({
        custId: raw.value.Iep_cust_id ?? '',
        clientName: raw.value.client_name ?? '',
        panNo: raw.value.Pan_no ?? '',
        address1: raw.value.address1 ?? '',
        address2: raw.value.address2 ?? '',
        address3: raw.value.address3 ?? '',
        address4: raw.value.address4 ?? '',
        address5: '',
        pinCode: raw.value.pin_cd ?? '',
        mobile: raw.value.Cell_no ?? '',
        email: raw.value.email_id ?? '',
        dpId: raw.value.det_dp_id ?? '',
        clntId: raw.value.det_clnt_id ?? '',
        marketCode: raw.value.det_isl_market_code ?? '',
    }));
    // const customerInfo = computed(() => customerList.value[0] ?? {});
    const refString = computed(
        () => `${customerInfo.value.dpId}-${customerInfo.value.clntId}-${customerInfo.value.marketCode}`
    );

    // import { useCustomerStore } from '@/stores/customerStore'; // path given by them
    // const store = useCustomerStore();
    // const customerInfo = computed(() => store.customerInfo);

    const holders = ref([
        {},
        { custId: '', clientName: '', panNo: '' },
        { custId: '', clientName: '', panNo: '' },
    ]);

    function isDuplicate(incomingCustId, holderIndex) {
        if (incomingCustId === customerInfo.value.custId) {
            showAlertMask('Already Entered in this Customer Id (matches 1st Holder)');
            return true;
        }
        if (holderIndex === 1 && holders.value[2].custId &&
            incomingCustId === holders.value[2].custId) {
            showAlertMask('Already Entered in this Customer Id (matches 3rd Holder)');
            return true;
        }
        if (holderIndex === 2 && holders.value[1].custId &&
            incomingCustId === holders.value[1].custId) {
            showAlertMask('Already Entered in this Customer Id (matches 2nd Holder)');
            return true;
        }
        return false;
    }

    function onHolderSelect(data, holderIndex) {
        if (isDuplicate(data.custId, holderIndex)) return;
        holders.value[holderIndex] = {
            custId: data.custId || '',
            clientName: data.clientName || '',
            panNo: data.panNo || '',
        };
    }

    function removeHolder(index) {
        holders.value[index] = { custId: '', clientName: '', panNo: '' };
    }
    defineExpose({ customerInfo, holders });
</script>

<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap');

    *,
    *::before,
    *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    /* -- Grid -- */
    .docentry_info-grid {
        display: grid;
        grid-template-columns: 1.65fr 1.15fr 1fr;
        gap: 1.25rem;
        margin-bottom: 1.25rem;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #111827;
    }

    @media (max-width: 1050px) {
        .docentry_info-grid {
            grid-template-columns: 1fr 1fr;
        }
    }

    @media (max-width: 640px) {
        .docentry_info-grid {
            grid-template-columns: 1fr;
        }
    }

    /* -- Card -- */
    .docentry_card {
        background: #fff;
        border: 1px solid #e5e7eb;
        border-radius: 20px;
        overflow: visible;
        box-shadow: 0 1px 3px rgba(0, 0, 0, .05), 0 4px 20px rgba(0, 0, 0, .04);
        transition: box-shadow .25s, transform .25s;
    }

    .docentry_card:hover {
        box-shadow: 0 4px 14px rgba(0, 0, 0, .08), 0 10px 36px rgba(0, 0, 0, .06);
    }

    /* -- Card Header -- */
    .docentry_card-header {
        display: flex;
        align-items: center;
        gap: .6rem;
        padding: .72rem 1.25rem;
        font-family: 'Outfit', sans-serif;
        font-size: .7rem;
        font-weight: 700;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: #fff;
        border-radius: 20px 20px 0 0;
    }

    .docentry_card-header.docentry_indigo {
        background: linear-gradient(135deg, #4f46e5, #6366f1);
    }

    .docentry_card-header.docentry_teal {
        background: linear-gradient(135deg, #0d9488, #14b8a6);
    }

    .docentry_card-header.docentry_violet {
        background: linear-gradient(135deg, #7c3aed, #a78bfa);
    }

    .docentry_card-hicon {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
    }

    /* -- Card Body -- */
    .docentry_card-body {
        padding: 1.2rem 1.25rem;
    }

    /* -- Holder Rows -- */
    .docentry_holder-rows {
        display: flex;
        flex-direction: column;
        gap: .55rem;
    }

    /* -- Holder Rows -- */
    .docentry_holder-row {
        position: relative;
        display: flex;
        align-items: center;
        gap: .5rem;
        background: #fafbff;
        border: 1px solid #eef0f8;
        border-radius: 12px;
        padding: 0.5rem 0.15rem .15rem calc(0.65rem + 8px);
        /* ← apply to ALL rows */
        transition: background .2s, border-color .2s;
    }



    .docentry_holder-row:hover {
        background: #f0f3ff;
        border-color: #c7d2fe;
    }

    .docentry_primary-row {
        background: linear-gradient(to right, #f5f3ff 0%, #fafbff 100%);
        border-color: #ddd6fe;

    }

    .docentry_primary-row::before,
    .docentry_filled-row::before {
        content: '';
        position: absolute;
        left: 0.65rem;
        top: 0.99rem;
        bottom: 0.95rem;
        width: 3px;
        border-radius: 4px;
        background: linear-gradient(180deg, #4f46e5, #7c3aed);
    }

    /* Ghost */
    .docentry_ghost-row {
        border-style: dashed;
        background: transparent;
    }

    .docentry_ghost-row:hover {
        background: #fafbff;
    }

    /* Filled */
    .docentry_filled-row {
        opacity: 1 !important;
        border-style: solid !important;
        background: linear-gradient(to right, #f5f3ff 0%, #fafbff 100%) !important;
        border-color: #ddd6fe !important;
        /* padding-left: calc(0.85rem + 8px); */
    }

    /* -- Btn Spacer (mirrors 30px search btn in primary row) -- */
    .docentry_btn-spacer {
        flex: 0 0 30px;
        height: 30px;
    }

    /* -- Cells -- */
    .docentry_hcell {
        display: flex;
        flex-direction: column;
        gap: .15rem;
    }

    .docentry_hcell-label {
        font-size: .6rem;
        font-weight: 600;
        letter-spacing: .1em;
        text-transform: uppercase;
        color: #9ca3af;
    }

    .docentry_hcell-val {
        font-size: .84rem;
        font-weight: 600;
        color: #1e1b4b;
        line-height: 1.2;
    }

    .docentry_hcell-val.docentry_mono {
        font-family: 'Outfit', monospace;
        letter-spacing: .05em;
    }

    .docentry_hcell-val.docentry_empty {
        color: #d1d5db;
        font-weight: 400;
        font-style: italic;
        font-size: .78rem;
    }

    .docentry_cell-div {
        width: 1px;
        background: #e5e7eb;
        flex-shrink: 0;
        margin: .1rem 0;
        border-radius: 1px;
        align-self: stretch;
    }

    /* -- CustId Wrap + Remove Button -- */
    .docentry_custid-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
    }

    .docentry_remove-btn {
        position: absolute;
        top: -7px;
        right: -7px;
        z-index: 2;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1.5px solid #fecaca;
        background: #fee2e2;
        color: #dc2626;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        padding: 0;
        transition: opacity 0.18s, transform 0.18s, background 0.15s;
    }

    .docentry_remove-btn:hover {
        background: #fca5a5;
        border-color: #f87171;
        transform: scale(1.15);
        opacity: 1 !important;
    }

    .docentry_filled-row:hover .docentry_remove-btn {
        opacity: 1;
    }

    /* -- Address -- */
    .docentry_address-body {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .docentry_address-lines {
        display: flex;
        flex-direction: column;
        gap: .28rem;
    }

    .docentry_address-lines p {
        font-size: .86rem;
        color: #374151;
        line-height: 1.55;
    }

    .docentry_pin-chip {
        display: inline-flex;
        align-items: center;
        gap: .4rem;
        background: #f0fdfa;
        border: 1px solid #99f6e4;
        color: #0d9488;
        font-family: 'Outfit', sans-serif;
        font-size: .82rem;
        font-weight: 700;
        letter-spacing: .06em;
        padding: .3rem .8rem;
        border-radius: 8px;
        width: fit-content;
    }

    .docentry_pin-chip svg {
        width: 12px;
        height: 12px;
    }

    /* -- Contact -- */
    .docentry_contact-row {
        display: flex;
        align-items: center;
        gap: .85rem;
        padding: .55rem 0;
        border-bottom: 1px solid #f3f4f6;
    }

    .docentry_contact-row:last-of-type {
        border-bottom: none;
    }

    .docentry_cicon {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .docentry_cicon svg {
        width: 14px;
        height: 14px;
    }

    .docentry_cicon.docentry_mobile {
        background: #f5f3ff;
        color: #7c3aed;
    }

    .docentry_cicon.docentry_email {
        background: #eef2ff;
        color: #4f46e5;
    }

    .docentry_cinfo {
        display: flex;
        flex-direction: column;
        gap: .08rem;
    }

    .docentry_clabel {
        font-size: .6rem;
        font-weight: 600;
        letter-spacing: .1em;
        text-transform: uppercase;
        color: #9ca3af;
    }

    .docentry_cval {
        font-size: .84rem;
        font-weight: 500;
        color: #1f2937;
    }

    .docentry_ref-bar {
        display: flex;
        align-items: center;
        gap: .6rem;
        margin-top: .6rem;
        background: #faf5ff;
        border: 1px solid #ddd6fe;
        border-radius: 10px;
        padding: .5rem .75rem;
    }

    .docentry_ref-val {
        font-size: .77rem;
        font-weight: 600;
        color: #7c3aed;
        letter-spacing: .02em;
    }


    :deep(.search-trigger-wrapper) {
        width: 30px !important;
        height: 30px !important;
    }
</style>