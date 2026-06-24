import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DPAPI } from '@/services/CommonAPI'
import { useAuthStore } from "@/stores/authStore";

export const useWebModeRightsStore = defineStore('webModeRights', () => {
    const regions = ref([])
    const branches = ref([])

    // Store the parent-provided payload params
    const storedParams = ref({
        Mode: null,
        Region: null,
        Branch: null,
        Status: null,
        rgnname: null,
        brnname: null,
    });

    const authStore = useAuthStore();

    function setParams(params = {}) {
        storedParams.value = {
            Mode: params.Mode ?? null,
            Region: params.Region ?? null,
            Branch: params.Branch ?? null,
            Status: params.Status ?? null,
            rgnname: params.rgnname ?? null,
            brnname: params.brnname ?? null,
        };
    }

    async function loadRegions() {
        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "PMI",
                process: "webmoderights",
                payload: {
                    Empno: authStore.empid,
                    Mode: storedParams.value.Mode,
                    Region: storedParams.value.Region,
                    Branch: storedParams.value.Branch,
                    Status: 'R',
                    rgnname: storedParams.value.rgnname,
                    brnname: storedParams.value.brnname,
                },
            });

            const raw =
                response?.PayLoad?.Region ||
                response?.payload?.Region ||
                response?.PayLoad ||
                response?.payload ||
                response?.Payload ||
                [];


            regions.value = Array.isArray(raw)
                ? raw.map(r => ({
                    Value: String(r.rgn),
                    Text:  `${r.region} [${r.rgn}]`, 
                }))
                : [];

            branches.value = [];

        } catch (err) {
            console.error("WebModeRights regions load error:", err);
            regions.value = [];
        }
    }

    async function loadBranches(regionCode) {
        if (!regionCode || regionCode === '100000000') {
            branches.value = [];
            return;
        }
        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "PMI",
                process: "webmoderights",
                payload: {
                    Empno: authStore.empid,
                    Mode: storedParams.value.Mode,
                    Region: regionCode,
                    Branch: storedParams.value.Branch,
                    Status: 'B',
                    rgnname: storedParams.value.rgnname,
                    brnname: storedParams.value.brnname,
                },
            });

            const raw =
                response?.PayLoad?.Branch ||
                response?.payload?.Branch ||
                response?.PayLoad ||
                response?.payload ||
                response?.Payload ||
                [];

            branches.value = Array.isArray(raw)
                ? raw.map(b => ({
                    Value: String(b.brn),
                    Text:  `${b.brname} [${b.brn}]`,
                }))
                : [];

        } catch (err) {
            console.error("WebModeRights branches load error:", err);
            branches.value = [];
        }
    }

    return { regions, branches, setParams, loadRegions, loadBranches }
})