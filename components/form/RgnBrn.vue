<template>
    <div class="regbrnchflex">
        <div class="MainDivflexrow" v-show="showRegion">
            <div class="form-label Reglabel">Region</div>
            <div class="input-wrapper">
                <select ref="regionSelectRef" v-model="selectedRegion" @change="onRegionChange" class="form-ui"
                    :disabled="disabled">
                    <option value="100000000" v-if="!hiddenValues.includes('100000000')">-- Select --</option>
                    <option v-for="region in regions.filter(r => !hiddenValues.includes(String(r.Value)))"
                        :key="region.Value" :value="region.Value">
                        {{ region.Text }}
                    </option>
                </select>
            </div>
        </div>

        <div class="MainDivflexrow" v-show="showBranch">
            <div class="form-label Brnlabel">Branch</div>
            <div class="input-wrapper">
                <select ref="branchSelectRef" v-model="selectedBranch" @change="onBranchChange" class="form-ui"
                    :disabled="disabled">
                    <option value="100000000" v-if="!hiddenValues.includes('100000000')">-- Select --</option>
                    <option
                        v-for="branch in filteredBranches.filter(b => !hiddenValues.includes(String(b.ActualValue)))"
                        :key="branch.ActualValue" :value="branch.ActualValue">
                        {{ branch.Text }}
                    </option>
                </select>
            </div>
        </div>
    </div>
</template>
<script setup>

    import { ref, watch, nextTick, onMounted, computed } from 'vue';
    import { storeToRefs } from 'pinia';
    import { useRegionBranchStore } from '../../stores/RegionBranchStore';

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
            default: () => ({ region: '100000000', branch: '100000000' })
        }

    });
    const regionSelectRef = ref(null);
    const branchSelectRef = ref(null);

    defineExpose({
        focusRegion() {
            regionSelectRef.value?.focus();
        },
        focusBranch() {
            branchSelectRef.value?.focus();
        }
    });

    const hiddenValues = computed(() => {
        if (!props.hideValue) return [];
        return Array.isArray(props.hideValue)
            ? props.hideValue.map(String)
            : [String(props.hideValue)];
    });

    const emit = defineEmits(['update:modelValue', 'change']);

    //  From store instead of local refs
    const store = useRegionBranchStore();
    const { regions, branches } = storeToRefs(store);

    const selectedRegion = ref('100000000');
    const selectedBranch = ref('100000000');
    const filteredBranches = ref([]);

    // Replaced loadRegionBranch API call with store call
    onMounted(async () => {
        await store.loadRegionBranch();

        // Set modelValue after store data is ready
        if (props.modelValue?.region && props.modelValue?.branch) {
            nextTick(() => {
                setRegionBranch(props.modelValue.region, props.modelValue.branch);
            });
        }
    });

    const setRegionBranch = (regionValue, branchValue) => {
        selectedRegion.value = String(regionValue);

        if (selectedRegion.value !== '100000000' && selectedRegion.value !== '0') {
            const selectedRegionText = regions.value.find(
                r => r.Value === selectedRegion.value
            )?.Text;

            if (selectedRegionText) {
                filteredBranches.value = branches.value.filter(
                    b => b.Region && b.Region.trim() === selectedRegionText.trim()
                );
            }
        }

        nextTick(() => {
            selectedBranch.value = String(branchValue);
        });
    };

    const onRegionChange = () => {
        filteredBranches.value = [];
        selectedBranch.value = '100000000';

        if (selectedRegion.value !== '100000000' && selectedRegion.value !== '0') {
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

    /* unchanged */
    /* .MainDivflexrow {
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
    } */
    /* .Flexlabel {
        min-width: 140px;
        padding-top: 8px;
    } */
    /* .input-wrapper {
        display: flex;
        flex-direction: column;
    } */
    /* .Flextxt {
        width: 250px;
        padding: 8px;
        border: 1px solid #ccc;
        border-radius: 4px;
        background-color: white;
        cursor: pointer;
    }
    .Flextxt:focus {
        outline: none;
        border-color: #4CAF50;
    }
    .Flextxt:hover {
        border-color: #999;
    } */
    .regbrnchflex {
        display: flex;
        gap: 30px;
        margin: 10px 10px;
    }
</style>