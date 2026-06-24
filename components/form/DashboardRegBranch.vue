<template>
    <div class="regbrnchflex">
        <div class="MainDivflexrow" v-show="showRegion">
            <div class="form-label Reglabel" v-show="LabelVisible">Region</div>
            <div class="input-wrapper">
                <select ref="regionSelectRef" v-model="selectedRegion" @change="onRegionChange" @blur="onRegionBlur"
                    class="form-ui" :class="{ 'input-error': regionError }" :disabled="disabled">
                    <option value="0" v-if="!hiddenValues.includes('0')">-- Select --</option>
                    <option value="100000000" v-if="showAll && !hiddenValues.includes('100000000')">ALL</option>
                    <option v-for="region in regions.filter(r => !hiddenValues.includes(String(r.Value)))"
                        :key="region.Value" :value="region.Value">
                        {{ region.Text }}
                    </option>
                </select>
                <span v-if="regionError" class="error-message">{{ regionError }}</span>
            </div>
        </div>

        <div class="MainDivflexrow" v-show="showBranch">
            <div class="form-label Brnlabel" v-show="LabelVisible">Branch</div>
            <div class="input-wrapper">
                <select ref="branchSelectRef" v-model="selectedBranch" @change="onBranchChange" @blur="onBranchBlur"
                    class="form-ui" :class="{ 'input-error': branchError }" :disabled="disabled">
                    <option value="00" v-if="!hiddenValues.includes('00')">-- Select --</option>
                    <option value="100000000" v-if="showAll && !hiddenValues.includes('100000000')">ALL</option>
                    <option
                        v-for="branch in filteredBranches.filter(b => !hiddenValues.includes(String(b.ActualValue)))"
                        :key="branch.ActualValue" :value="branch.ActualValue">
                        {{ branch.Text }}
                    </option>
                </select>
                <span v-if="branchError" class="error-message">{{ branchError }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, watch, nextTick, onMounted, computed } from 'vue';
    import { storeToRefs } from 'pinia';
    import { useRegionBranchStore } from '../../stores/DashboardRegBranchStore.js' 

    const props = defineProps({
        showRegion: {
            type: Boolean,
            default: true
        },
        showBranch: {
            type: Boolean,
            default: true
        },
        disabled: {
            type: Boolean,
            default: false
        },
        hideValue: { type: [String, Number, Array], default: null },
        modelValue: {
            type: Object,
            default: () => ({ region: '0', branch: '00' })  // ← updated defaults
        },
        modeOption: { type: String, default: "Hrattendance" },
        LabelVisible: { type: Boolean, default: true },
        showAll: { type: Boolean, default: false },         // ← new prop
    });

    const regionSelectRef = ref(null);
    const branchSelectRef = ref(null);

    defineExpose({
        focusRegion() { regionSelectRef.value?.focus(); },
        focusBranch() { branchSelectRef.value?.focus(); },
    });

    const hiddenValues = computed(() => {
        if (!props.hideValue) return [];
        return Array.isArray(props.hideValue)
            ? props.hideValue.map(String)
            : [String(props.hideValue)];
    });

    const emit = defineEmits(['update:modelValue', 'change']);

    const store = useRegionBranchStore();
    const { regions, branches } = storeToRefs(store);

    const selectedRegion = ref('0');    // ← updated default
    const selectedBranch = ref('00');   // ← updated default
    const filteredBranches = ref([]);

    const regionError = ref('');
    const branchError = ref('');

    const onRegionBlur = () => {
        const val = selectedRegion.value;
        if (!val || val === '0') {
            regionError.value = 'Please select a Region';
        } else {
            regionError.value = '';
        }
    };

    const onBranchBlur = () => {
        const val = selectedBranch.value;
        if (!val || val === '00') {
            branchError.value = 'Please select a Branch';
        } else {
            branchError.value = '';
        }
    };

    onMounted(async () => {
        await store.loadRegionBranch(props.modeOption);

        if (props.modelValue?.region && props.modelValue?.branch) {
            nextTick(() => {
                setRegionBranch(props.modelValue.region, props.modelValue.branch);
            });
        }
    });

    const EMPTY_REGION = '0';
    const EMPTY_BRANCH = '00';

    const setRegionBranch = (regionValue, branchValue) => {
        selectedRegion.value = String(regionValue);

        if (selectedRegion.value !== EMPTY_REGION && selectedRegion.value !== '100000000') {
            const selectedRegionText = regions.value.find(
                r => r.Value === selectedRegion.value
            )?.Text;

            if (selectedRegionText) {
                filteredBranches.value = branches.value.filter(
                    b => b.Region && b.Region.trim() === selectedRegionText.trim()
                );
            }
        } else {
            filteredBranches.value = [];
        }

        nextTick(() => {
            selectedBranch.value = String(branchValue);
        });
    };

    const onRegionChange = () => {
        regionError.value = '';
        branchError.value = '';
        filteredBranches.value = [];
        selectedBranch.value = EMPTY_BRANCH;

        if (selectedRegion.value !== EMPTY_REGION && selectedRegion.value !== '100000000') {
            const selectedRegionText = regions.value.find(
                r => r.Value === selectedRegion.value
            )?.Text;

            if (selectedRegionText) {
                filteredBranches.value = branches.value.filter(
                    b => b.Region && b.Region.trim() === selectedRegionText.trim()
                );
            }
        } else {
            filteredBranches.value = [];
        }

        emitChange();
    };

    const onBranchChange = () => {
        branchError.value = '';
        emitChange();
    };

    const emitChange = () => {
        emit('update:modelValue', {
            region: selectedRegion.value,
            branch: selectedBranch.value
        });
        emit('change', {
            region: selectedRegion.value,
            branch: selectedBranch.value
        });
    };

    watch(() => props.modelValue, (newVal) => {
        if (newVal?.region && newVal?.branch) {
            setRegionBranch(newVal.region, newVal.branch);
        }
    }, { deep: true });
</script>

<style scoped>
    @import "@/components/base/project.css";

    .regbrnchflex {
        display: flex;
        gap: 30px;
        margin: 10px 10px;
    }

    .input-wrapper {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .input-error {
        border-color: #ef4444 !important;
    }

    .error-message {
        position: absolute;
        top: 100%;
        left: 0;
        margin-top: 2px;
        font-size: 12px;
        color: #f44336;
        white-space: nowrap;
    }
</style>