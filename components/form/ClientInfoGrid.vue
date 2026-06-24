<template>
    <div class="docentry_info-bar">
        <!-- LEFT: Identity — ID + Ref only (PAN moved right) -->
        <div class="docentry_identity">
            <h2 class="docentry_name">{{ customerInfo.clientName }}</h2>
            <div class="docentry_chips">
                <span class="docentry_chip">
                    ID: {{ customerInfo.custId }}
                </span>
                <span class="docentry_chip" v-if="refString !== '--'">
                    {{ refString }}
                </span>
            </div>
            <div class="docentry_crow" v-if="mfssDetails || entryTypeText">
                <div class="docentry_citem" v-if="mfssDetails">
                    <span class="ci-icon" style="font-size: 10px; top: 0;">📄</span>
                    <!-- <span class="ci-label">MFSS POA</span>
                    <span class="ci-colon">:</span> -->
                    <span class="ci-val">{{ mfssDetails }}</span>
                </div>
                <div class="docentry_citem" v-if="entryTypeText">
                    <span class="ci-icon" style="font-size: 10px; top: 0;">⚙️</span>
                    <span class="ci-label">Entry</span>
                    <span class="ci-colon">:</span>
                    <span class="ci-val">{{ entryTypeText }}</span>
                </div>
            </div>
        </div>

        <div class="docentry_vdivider"></div>

        <!-- RIGHT: Contacts -->
        <div class="docentry_contacts">

            <!-- Mobile + PAN in a row -->
            <div class="docentry_crow">
                <div class="docentry_citem">
                    <span class="ci-icon">
                        <svg viewBox="0 0 24 24" fill="white" stroke="currentColor" stroke-width="2">
                            <rect x="5" y="2" width="14" height="20" rx="2" />
                            <line x1="12" y1="18" x2="12.01" y2="18" />
                        </svg>
                    </span>
                    <span class="ci-label">Mobile</span>
                    <span class="ci-colon">:</span>
                    <span class="ci-val">{{ customerInfo.mobile || '—' }}</span>
                </div>
                <div class="docentry_citem" v-if="customerInfo.panNo">
                    <span class="ci-icon">
                        <svg viewBox="0 0 24 24" fill="white" stroke="currentColor" stroke-width="2.5">
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <path d="M2 10h20" />
                        </svg>
                    </span>
                    <span class="ci-label">PAN</span>
                    <span class="ci-colon">:</span>
                    <span class="ci-val">{{ customerInfo.panNo }}</span>
                </div>
            </div>

            <!-- Email -->
            <div class="docentry_citem">
                <span class="ci-icon">
                    <svg viewBox="0 0 24 24" fill="white" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                    </svg>
                </span>
                <span class="ci-label">Email</span>
                <span class="ci-colon">:</span>
                <span class="ci-val">{{ customerInfo.email || '—' }}</span>
            </div>

            <!-- Address -->
            <div class="docentry_citem docentry_citem--addr">
                <span class="ci-icon" style="top: 2px;">
                    <svg viewBox="0 0 24 24" fill="white" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                    </svg>
                </span>
                <span class="ci-label">Address</span>
                <span class="ci-colon">:</span>
                <span class="ci-val ci-val--addr">
                    {{ [customerInfo.address1, customerInfo.address2, customerInfo.address3, customerInfo.address4]
                    .filter(Boolean).join(', ') || '—' }}
                    <span v-if="customerInfo.pinCode" class="docentry_pin-inline"> — {{ customerInfo.pinCode }}</span>
                </span>
            </div>

            <!-- MFSS + Entry Type in a row -->
          

        </div>
    </div>

    <AlertMask :visible="showAlert" :message="alertMessage" @close="closeAlert" />
</template>

<script setup>
    import { ref, computed, onMounted } from 'vue';
    import AlertMask from "../../components/form/AlertMask.vue";
    import { CommonAlertMask } from "@/composables/CommonAlertMask";

    const { showAlert, alertMessage, showAlertMask, closeAlert } = CommonAlertMask();

    const raw = ref({});

    onMounted(() => {
        try {
            raw.value = JSON.parse(sessionStorage.getItem('ProductDetails') || '{}');
        } catch {
            raw.value = {};
        }
    });

    const customerInfo = computed(() => ({
        custId: raw.value.Iep_cust_id ?? '',
        clientName: raw.value.client_name ?? '',
        panNo: raw.value.Pan_no ?? '',
        address1: raw.value.address1 ?? '',
        address2: raw.value.address2 ?? '',
        address3: raw.value.address3 ?? '',
        address4: raw.value.address4 ?? '',
        pinCode: raw.value.pin_cd ?? '',
        mobile: raw.value.Cell_no ?? '',
        email: raw.value.email_id ?? '',
        dpId: raw.value.det_dp_id ?? '',
        clntId: raw.value.det_clnt_id ?? '',
        marketCode: raw.value.det_isl_market_code ?? '',
    }));

    const refString = computed(() => {
        const { dpId, clntId, marketCode } = customerInfo.value;
        if (!dpId && !clntId && !marketCode) return '--';
        return `${dpId}-${clntId}-${marketCode}`;
    });

    const mfssDetails = computed(() => {
        const product = (raw.value.ProductName || '').toUpperCase();
        if (product !== 'MFSS') return '';
        const MfssPOA = (raw.value.mfsspoastatus || '').toUpperCase() === 'Y' ? 'YES' : 'NO';
        const MfssIslDDp = (raw.value.isldefaultdp || '').toUpperCase() === 'Y' ? 'YES' : 'NO';
        return `MFSS POA : ${MfssPOA} | Default DP : ${MfssIslDDp}`;
    });

    const entryTypeText = computed(() => {
        const product = (raw.value.ProductName || '').toUpperCase();
        return product === 'MFSS' ? 'Exchange Platform (MFSS)' : '';
    });

    defineExpose({ customerInfo });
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

    .docentry_info-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10.2rem;
        background: linear-gradient(135deg, #0f2340 0%, #1a3a5c 60%, #0f2340 100%);
        border-top: 3px solid #22c55e;
        border-radius: 12px;
        padding: 0.55rem 1.2rem;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #e2e8f0;
        box-shadow: 0 4px 24px rgba(0, 0, 0, .28);
        margin-bottom: 1.25rem;
        overflow: hidden;
    }

    /* LEFT */
    .docentry_identity {
        display: flex;
        flex-direction: column;
        gap: .3rem;
        flex-shrink: 0;
    }

    .docentry_name {
        font-family: 'Outfit', sans-serif;
        font-size: 1.2rem;
        font-weight: 700;
        color: #f0f9ff;
        white-space: nowrap;
        letter-spacing: 0.8px;
    }

    .docentry_chips {
        display: flex;
        flex-wrap: wrap;
        gap: .3rem;
    }

    .docentry_chip {
        display: inline-flex;
        align-items: center;
        gap: .25rem;
        padding: .17rem .52rem;
        border-radius: 999px;
        font-size: .67rem;
        font-weight: 600;
        letter-spacing: .05em;
        white-space: nowrap;
        background: rgba(255, 255, 255, .08);
        border: 1px solid rgba(255, 255, 255, .2);
        color: #ffffff;
    }

    .docentry_chip svg {
        width: 9px;
        height: 9px;
        flex-shrink: 0;
    }

    /* DIVIDER */
    .docentry_vdivider {
        width: 1px;
        align-self: stretch;
        background: rgba(255, 255, 255, .1);
        flex-shrink: 0;
        margin: .1rem 0;
    }

    /* RIGHT */
    .docentry_contacts {
        display: flex;
        flex-direction: column;
        gap: .22rem;
        flex: 1;
        min-width: 0;
    }

    .docentry_crow {
        /* display: grid;
        grid-template-columns:30% 30%;
        gap: 5px; */
    }

    .docentry_citem {
        display: flex;
        align-items: baseline;
        white-space: nowrap;
    }

    .docentry_citem--addr {
        white-space: normal;
        align-items: flex-start;
    }

    .ci-icon {
        width: 16px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        color: #94a3b8;
        margin-right: 5px;
        position: relative;
        top: 1px;
    }

    .ci-icon svg {
        width: 11px;
        height: 11px;
    }

    .ci-label {
        font-size: .72rem;
        font-weight: 600;
        color: #ffffff;
        min-width: 52px;
        flex-shrink: 0;
        letter-spacing: 0.8px;
    }

    .ci-colon {
        font-size: .72rem;
        font-weight: 500;
        color: #ffffff;
        margin: 0 6px 0 0;
        flex-shrink: 0;
    }

    .ci-val {
        font-size: .72rem;
        font-weight: 400;
        color: #ffffff;
        word-break: break-word;
        white-space: normal;
        line-height: 1.5;
        letter-spacing: 0.8px;
    }

    .ci-val--addr {
        font-size: .71rem;
        line-height: 1.5;
    }

    .docentry_pin-inline {
        font-family: 'Outfit', monospace;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: .04em;
    }

    @media (max-width: 820px) {
        .docentry_info-bar {
            flex-direction: column;
            align-items: flex-start;
            padding: .7rem 1rem;
        }

        .docentry_vdivider {
            width: 100%;
            height: 1px;
            margin: .2rem 0;
        }

        .docentry_crow {
            grid-template-columns: 1fr;
        }
    }
</style>