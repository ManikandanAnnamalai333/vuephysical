<template>
    <div class="regbrnchflex">

        <div class="MainDivflexrow" v-show="showRegion">
            <div class="form-label Reglabel" v-show="LabelVisible">
                {{ regionLabelText }}
                <span v-if="showRegionStar" class="required-star">*</span>
            </div>
            <div class="input-wrapper">
                <select ref="regionSelectRef" v-model="selectedRegion" @change="onRegionChange" @blur="onRegionBlur"
                    class="form-ui" :class="{ 'input-error': regionError }" :disabled="disabled">

                    <!-- Placeholder: ALWAYS "0", regardless of selectChangeBranchAll or webMode -->
                    <option value="0" v-if="props.selectChangeBranchAll">-- Select Region --</option>
                    <option value="0" v-if="!props.selectChangeBranchAll && resolvedShowAllRegion === 'no'">-- Select Region --</option>

                    <!-- ALL option: uses props.ALLValue -->
                    <option :value="props.ALLValue" v-if="!props.selectChangeBranchAll && resolvedShowAllRegion !== 'no'">-- ALL --</option>

                    <option v-for="region in activeRegions" :key="region.Value" :value="region.Value">
                        {{ region.Text }}
                    </option>
                </select>
                <span v-if="regionError" class="error-message">{{ regionError }}</span>
            </div>
        </div>

        <div class="MainDivflexrow" v-show="showBranch">
            <div class="form-label Brnlabel" v-show="LabelVisible">
                {{ branchLabelText }}
                <span v-if="showBranchStar" class="required-star">*</span>
            </div>
            <div class="input-wrapper">
                <select ref="branchSelectRef" v-model="selectedBranch" @change="onBranchChange" @blur="onBranchBlur"
                    class="form-ui" :class="{ 'input-error': branchError }" :disabled="disabled">

                    <!-- Placeholder: ALWAYS "00", regardless of selectChangeBranchAll or webMode -->
                    <option value="00" v-if="props.selectChangeBranchAll">-- Select Branch --</option>
                    <option value="00" v-if="!props.selectChangeBranchAll && resolvedShowAllBranch === 'no'">-- Select Branch --</option>

                    <!-- ALL option: uses props.ALLValue -->
                    <option :value="props.ALLValue" v-if="props.selectChangeBranchAll && showBranchAllOption">-- ALL --</option>
                    <option :value="props.ALLValue" v-if="!props.selectChangeBranchAll && resolvedShowAllBranch !== 'no'">-- ALL --</option>

                    <option v-for="branch in activeBranches" :key="branch.ActualValue ?? branch.Value"
                        :value="branch.ActualValue ?? branch.Value">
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
    import { useRegionBranchStore } from '../../stores/RegionBranchStore';
    import { useWebModeRightsStore } from '../../stores/WebModeRightsStore';
    const regionError = ref('');
    const branchError = ref('');
    const props = defineProps({
        showRegion: { type: Boolean, default: true },
        showBranch: { type: Boolean, default: true },
        hideValue: { type: [String, Number, Array], default: null },
        modelValue: { type: Object, default: () => null },
        webModeRights: { type: String, default: "yes" },
        payload: { type: Object, default: () => ({}) },
        showAll: { type: String, default: "yes" },
        showAllRegion: { type: String, default: null },
        showAllBranch: { type: String, default: null },
        disabled: { type: Boolean, default: false },
        LabelVisible: { type: Boolean, default: true },
        RegionLabelCaption: { type: String, default: null },
        BranchLabelCaption: { type: String, default: null },
        StarSymbolVisible: { type: Boolean, default: false },
        RegionStarVisible: { type: Boolean, default: null },
        BranchStarVisible: { type: Boolean, default: null },
        selectChangeBranchAll: { type: Boolean, default: false },
        ALLValue: { type: String, default: '100000000' },
    });
    const showBranchAllOption = ref(false);
    const emit = defineEmits(['update:modelValue', 'change']);

    const isWebMode = computed(() => props.webModeRights?.toLowerCase() === "yes");
    const regionLabelText = computed(() => props.RegionLabelCaption ?? 'Region');
    const branchLabelText = computed(() => props.BranchLabelCaption ?? 'Branch');

    const showRegionStar = computed(() =>
        props.RegionStarVisible !== null ? props.RegionStarVisible : props.StarSymbolVisible
    );
    const showBranchStar = computed(() =>
        props.BranchStarVisible !== null ? props.BranchStarVisible : props.StarSymbolVisible
    );

    const resolvedShowAllRegion = computed(() =>
        props.showAllRegion !== null ? props.showAllRegion : props.showAll
    );
    const resolvedShowAllBranch = computed(() =>
        props.showAllBranch !== null ? props.showAllBranch : props.showAll
    );

    const regionSelectRef = ref(null);
    const branchSelectRef = ref(null);

    defineExpose({
        focusRegion() { regionSelectRef.value?.focus(); },
        focusBranch() { branchSelectRef.value?.focus(); },
    });
    // -- Stores -----------------------------------------------
    const normalStore = useRegionBranchStore();
    const webStore = useWebModeRightsStore();

    const activeRegions = computed(() => isWebMode.value ? webStore.regions : normalStore.regions);
    const activeBranches = computed(() => isWebMode.value ? webStore.branches : filteredBranches.value);

    // -- Local state ------------------------------------------
    const selectedRegion = ref(props.ALLValue);
    const selectedBranch = ref(props.ALLValue);
    const filteredBranches = ref([]);

    const hiddenValues = computed(() => {
        if (!props.hideValue) return [];
        return Array.isArray(props.hideValue)
            ? props.hideValue.map(String)
            : [String(props.hideValue)];
    });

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
        if (isWebMode.value) {
            selectedRegion.value = '0';
            selectedBranch.value = '00';

            webStore.setParams(props.payload);
            await webStore.loadRegions();

            if (props.modelValue?.region && props.modelValue?.branch) {
                nextTick(() => setRegionBranch(props.modelValue.region, props.modelValue.branch));
            }
        } else {
            await normalStore.loadRegionBranch();

            if (props.modelValue?.region && props.modelValue?.branch) {
                nextTick(() => setRegionBranch(props.modelValue.region, props.modelValue.branch));
            }
        }
    });

    // -- setRegionBranch --------------------------------------
    const setRegionBranch = async (regionValue, branchValue) => {
        selectedRegion.value = String(regionValue);

        if (isWebMode.value) {
            await webStore.loadBranches(selectedRegion.value);
        } else {
            if (selectedRegion.value !== props.ALLValue) {
                const regionText = normalStore.regions.find(
                    r => r.Value === selectedRegion.value
                )?.Text;
                if (regionText) {
                    filteredBranches.value = normalStore.branches.filter(
                        b => b.Region?.trim() === regionText.trim()
                    );
                }
            }
        }

        nextTick(() => { selectedBranch.value = String(branchValue); });
    };

    // -- onRegionChange ---------------------------------------
    const onRegionChange = async () => {
        if (props.selectChangeBranchAll) {
            showBranchAllOption.value = true;
        }
        regionError.value = '';
        branchError.value = '';
        selectedBranch.value = resolvedShowAllBranch.value === 'no'
            ? (isWebMode.value ? '00' : props.ALLValue)
            : props.ALLValue;
        if (isWebMode.value) {
            await webStore.loadBranches(selectedRegion.value);
        } else {
            filteredBranches.value = [];
            if (selectedRegion.value !== props.ALLValue) {
                const regionText = normalStore.regions.find(
                    r => r.Value === selectedRegion.value
                )?.Text;
                if (regionText) {
                    filteredBranches.value = normalStore.branches.filter(
                        b => b.Region?.trim() === regionText.trim()
                    );
                }
            }
        }
        emitChange();
    };

    const onBranchChange = () => {
        branchError.value = '';
        emitChange();
    };

    const emitChange = () => {
        const regionObj = activeRegions.value.find(
            r => String(r.Value) === String(selectedRegion.value)
        );

        const branchObj = activeBranches.value.find(
            b => String(b.ActualValue ?? b.Value) === String(selectedBranch.value)
        );

        emit('update:modelValue', {
            region: selectedRegion.value,
            regionText: regionObj?.Text ?? '',

            branch: selectedBranch.value,
            branchText: branchObj?.Text ?? ''
        });

        emit('change', {
            region: selectedRegion.value,
            regionText: regionObj?.Text ?? '',

            branch: selectedBranch.value,
            branchText: branchObj?.Text ?? ''
        });
    };

    watch(() => props.modelValue, (newVal) => {
        if (!newVal?.region || !newVal?.branch) return;
        if (isWebMode.value && newVal.region === props.ALLValue) return;

        if (String(newVal.region) === String(selectedRegion.value) &&
            String(newVal.branch) === String(selectedBranch.value)) {
            console.log('[RgnBrn] watch skipped — values already in sync')
            return;
        }

        setRegionBranch(newVal.region, newVal.branch);
    }, { deep: true });
</script>

<style scoped>
    @import "@/components/base/project.css";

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

    .regbrnchflex {
        display: flex;
        gap: 30px;
        margin: 10px 10px;
    }

    .required-star {
        color: red;
        margin-left: 3px;
        font-weight: bold;
    }
</style>

<!-- Both hidden (old behavior, same as showAll="no") -->
<!-- <RegionBranch showAll="no" v-model="rb" /> -->

<!-- Region "ALL" hidden, Branch "ALL" still shown -->
<!-- <RegionBranch showAllRegion="no" v-model="rb" /> -->

<!-- Branch "ALL" hidden, Region "ALL" still shown -->
<!-- <RegionBranch showAllBranch="no" v-model="rb" /> -->

<!-- Both shown (default, unchanged) -->
<!-- <RegionBranch v-model="rb" /> -->

<!-- selectChangeBranchAll: Region shows only "Select", Branch shows "ALL" only after region changes -->
<!-- <RegionBranch webModeRights="no" selectChangeBranchAll v-model="rb" /> -->

<!-- Custom ALL sentinel value -->
<!-- <RegionBranch webModeRights="no" selectChangeBranchAll ALLValue="999" v-model="rb" /> -->