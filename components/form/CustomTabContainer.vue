<template>
  <div class="TabsContainer">
    <div ref="containerRef" :class="['SubTabContainer', tabClass, { vertical: props.vertical }]" :style="containerStyle">
      <div v-if="showSlider" class="MovingTab" :style="sliderStyle"></div>
      <button v-for="(tab, i) in tabs" :key="i" :ref="el => tabRefs[i] = el" :data-step="i + 1" :style="tabStyle"
        :class="['SubTab', { 'SubTab-active': activeTab === i }]" @click="onTabClick(tab, i)">
        {{ tab }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted} from 'vue'

const props = defineProps({
  TabValueArray: { type: Array,   default: () => [] },
  TabWidth:      { type: String,  default: '200px' },
  DefaultActive: { type: Number,  default: 0 },
  vertical:      { type: Boolean, default: false },
  TabType: { type: String,  default: 'SlidingPillTab' }
})

const emit = defineEmits(['TabClick']);

const containerRef = ref(null);
const tabRefs      = ref([]);
const activeTab    = ref(props.DefaultActive);
const sliderStyle  = ref({});

const tabs = computed(() => props.TabValueArray.length ? props.TabValueArray : []);
const tabClass = computed(() => props.TabType || 'SlidingPillTab');
const showSlider = computed(() =>!['ChipsTab', 'StepsTab'].includes(tabClass.value) && !(props.vertical && tabClass.value === ''));

const containerStyle = computed(() => ({
  flexDirection: props.vertical ? 'column' : 'row',
}))

const tabStyle = computed(() => ({'--ParentTabWidth': props.TabWidth}));

// Slider ────── SP(Size,Position)
const updateSlider = () => {
  const el     = tabRefs.value[activeTab.value]
  const parent = el?.parentElement
  if (!el || !parent) return

  const ActiveTabSP     = el.getBoundingClientRect();
  const TabsContainerSP = parent.getBoundingClientRect();

  if (props.vertical) { // |
    sliderStyle.value = {
      top:    `${ActiveTabSP.top  - TabsContainerSP.top}px`,left:   'unset',
      width:  `${ActiveTabSP.width}px`,height: `${ActiveTabSP.height}px`,
    }
  } else {
    sliderStyle.value = {
      left:   `${ActiveTabSP.left - TabsContainerSP.left}px`,top:    'unset',
      width:  `${ActiveTabSP.width}px`,height: `${ActiveTabSP.height}px`,
    }
  }
}

// ─── Events ──────────────────────────────────────────────────
const onTabClick = (tab, index) => {
  activeTab.value = index;
  emit('TabClick', tab, index);
  // updateSlider();
  nextTick(updateSlider);
}

// watch(activeTab, () => nextTick(updateSlider))

watch(tabs, (newTabs) => {
  if (newTabs.length > 0) {
    activeTab.value = props.DefaultActive
    nextTick(() => {
      updateSlider()
      emit('TabClick', newTabs[props.DefaultActive], props.DefaultActive)
    })
  }
})

onMounted(async () => {
  // await nextTick();
  // updateSlider();
  // onTabClick(tabs.value[props.DefaultActive], props.DefaultActive);
  window.addEventListener('resize', updateSlider);
  // console.log(tabClass.value)
})

onUnmounted(() => {window.removeEventListener('resize', updateSlider);})

</script>

<style scoped>

.TabsContainer{ display: flex; justify-content: center; padding: 12px; }
.SubTabContainer{background: #fff;border-radius: 8px;display: flex;gap: 2px;flex-wrap: nowrap;padding: 5px;max-width: 100%;width:80%;
  box-sizing: border-box;box-shadow: 0 2px 12px rgba(40,60,180,.10), 0 0 0 1px rgba(40,60,180,.07);position: relative;}
.SubTab {white-space: nowrap;position: relative;padding: 15px 12px;border-radius: 10px;border: none;background: transparent;
  font-family: 'DM Sans', sans-serif;font-size: 13px;font-weight: 600;letter-spacing: 0.04em;color: #8892A8;cursor: pointer;
  transition: color 0.22s ease;outline: none;box-sizing: border-box;width: var(--ParentTabWidth);}
.vertical .SubTab{width:100%}.TabsContainer .vertical{width:250px;}

/* Moving Slider */
.MovingTab {position: absolute;background: linear-gradient(135deg, #4a90e2 0%, #096ee4 100%);box-shadow: 0 4px 14px rgba(59,107,248,.38);
  transition: left   0.28s cubic-bezier(0.34, 1.56, 0.64, 1),top    0.28s cubic-bezier(0.34, 1.56, 0.64, 1),
  width  0.26s cubic-bezier(0.34, 1.56, 0.64, 1),height 0.26s cubic-bezier(0.34, 1.56, 0.64, 1);}

/* Sliding Pill ─────────────────────────────────────────────*/

.SlidingPillTab .MovingTab{ top: 5px; height: calc(100% - 10px); border-radius: 50px; }
.SlidingPillTab .SubTab-active{ color: #fff; font-weight: 600; }
.SlidingPillTab .SubTab:hover:not(.SubTab-active) { color: #6b7280; font-weight: 600; }
.SlidingPillTab.vertical .MovingTab { top: unset; left: 5px; width: calc(100% - 10px) !important; border-radius: 50px; }

/*  Underline ───────────────────────────────────────────── */
.UnderlineTab .MovingTab{ bottom: 0; height: 3px !important; border-radius: 4px 4px 0 0; }
.UnderlineTab .SubTab-active{ color: #4a90e2; font-weight: 600; }
.UnderlineTab .SubTab:hover:not(.SubTab-active) { color: #4a90e2; font-weight: 600; }
.UnderlineTab.vertical {flex-direction: column;border-left: 2px solid var(--color-border-tertiary);border-bottom: none;
  box-shadow: none;padding: 4px 0;}
.UnderlineTab.vertical .SubTab {border-left: 2px solid transparent;margin-left: -2px;text-align: left;}
.UnderlineTab.vertical .SubTab-active {color: #4a90e2;border-left-color: #4a90e2;font-weight: 600;border-radius: unset;}
.UnderlineTab.vertical .MovingTab { bottom: unset; left: 0; width: 3px !important; height: unset !important; border-radius: 0 4px 4px 0; }

/*  Segmented ───────────────────────────────────────────── */
.SegmentedTab{ box-shadow: unset; }
.SegmentedTab .MovingTab{ border-radius: 10px; }
.SegmentedTab .SubTab-active{ color: #fff; font-weight: 600; transform: translateY(-1px); }
.SegmentedTab .SubTab:hover:not(.SubTab-active) { color: #4a90e2; font-weight: 600; }

/*  Chips ───────────────────────────────────────────────── */
.ChipsTab{ box-shadow: unset; gap: 4px; }
.ChipsTab .SubTab{ border-radius: 50px; border: 1.5px solid #D8DEFF; }
.ChipsTab .SubTab-active{ color: #fff; background: linear-gradient(135deg, #4a90e2 0%, #096ee4 100%); font-weight: 600; }
.ChipsTab .SubTab:hover:not(.SubTab-active) { color: #4a90e2; font-weight: 600; }

/* ── Steps ───────────────────────────────────────────────── */
.StepsTab{ padding: unset; }
.StepsTab .SubTab{ clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%);border-radius: unset;}
.StepsTab .SubTab:first-of-type{ clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%); padding-left: 20px; }
.StepsTab .SubTab:last-of-type{ clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 14px 50%); }
.StepsTab .SubTab-active{ color: #fff; background: linear-gradient(135deg, #4a90e2 0%, #096ee4 100%); font-weight: 600; }
.StepsTab .SubTab:hover:not(.SubTab-active) { color: #4a90e2; font-weight: 600; }

.StepsTab.vertical {flex-direction: column;padding: 4px 0;box-shadow: none;background: transparent;}
.StepsTab.vertical .SubTab {clip-path: none;display: flex;align-items: center;gap: 12px;padding: 8px 12px;
 width: 100%;font-weight: 600;}
.StepsTab.vertical .SubTab::before {content: attr(data-step);width: 24px; height: 24px;border-radius: 50%;
  border: 2px solid var(--color-border-tertiary);display: flex; align-items: center; justify-content: center;font-size: 11px;
  font-weight: 600;flex-shrink: 0;transition: all .25s;}
.StepsTab.vertical .SubTab-active::before {background: #ffff;;border-color: #4a90e2;color: #fff;color: #4a90e2;
  box-shadow: 0 0 0 4px rgba(74,144,226,.15);}
.StepsTab.vertical .SubTab-active{clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%);}

</style>