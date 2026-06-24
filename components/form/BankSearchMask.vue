<template>
  <div class="bank-selector-wrapper" ref="wrapperRef">
    <label v-if="props.LabelCaption" class="bank-label form-label">
      {{ props.LabelCaption }}
      <span v-if="props.required" class="required-star">*</span>
    </label>
    <div class="input-container">
      <div class="bank-input-wrapper" :class="{ 'is-disabled': props.disabled }">
        <span class="search-icon" @click="!props.disabled && focusInput()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#90a4ae" stroke-width="2" />
            <line x1="16.65" y1="16.65" x2="21" y2="21" stroke="#90a4ae" stroke-width="2" stroke-linecap="round" />
          </svg>
        </span>
          <input ref="inputRef" type="text" class="bank-input" v-model="searchText" placeholder="Search bank..."
          :disabled="props.disabled" @focus="!props.disabled && openDropdown()" @keydown.down.prevent="moveDown"
          @keydown.up.prevent="moveUp" @keydown.enter.prevent="selectFocused" />
        <span v-if="searchText" class="clear-icon" @click="clearSearch">✖</span>
      </div>

      <transition name="fade-slide">
        <div v-if="dropdownOpen" class="dropdown" ref="dropdownRef">
          <div v-if="filteredBanks.length > 0" class="dropdown-header">Select Bank</div>
          <div v-if="filteredBanks.length === 0" class="no-data">No Banks Found!</div>
          <div v-for="(bank, index) in filteredBanks" :key="bank.BankID" :ref="el => bankRefs[index] = el"
            class="bank-item" :class="{ 'focused-bank': index === focusedIndex }" @mousedown.prevent="selectBank(bank)">
            <div class="bank-card">
              <div class="bank-icon">🏦</div>
              <div class="bank-info">
                <span v-html="highlightMatch(bank.BankName)"></span>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>

    <div v-if="flyText" class="fly" :style="flyStyle">{{ flyText }}</div>
  </div>
</template>

<script setup>
  import { ref, computed, watch, onMounted, nextTick, onBeforeUnmount } from "vue"
  import { useBankStore } from "@/stores/bankStore"

  const props = defineProps({
    modelValue: String,
    LabelCaption: {
      type: String,
      default: "Bank Name"
    },
    required: {
      type: Boolean,
      default: false
    }, disabled: { type: Boolean, default: false }
  })

  const emit = defineEmits(["update:modelValue"])

  const bankStore = useBankStore()
  const inputRef = ref(null)
  const dropdownRef = ref(null)
  const searchText = ref("")
  const dropdownOpen = ref(false)
  const flyText = ref("")
  const flyStyle = ref({})
  const focusedIndex = ref(-1)
  const bankRefs = ref([])
  const wrapperRef = ref(null)
  const selectedBank = ref("")

  const filteredBanks = computed(() => bankStore.filteredBanks)

  const handleClickOutside = (event) => {
    if (!wrapperRef.value) return
    if (!wrapperRef.value.contains(event.target)) {
      dropdownOpen.value = false
      if (selectedBank.value) {
        searchText.value = selectedBank.value
      } else {
        searchText.value = ""
      }
    }
  }

  const handleBlur = () => {
    setTimeout(() => {
      dropdownOpen.value = false
      if (selectedBank.value) {
        searchText.value = selectedBank.value
      }
    }, 150)
  }

  onMounted(() => {
    document.addEventListener("click", handleClickOutside)
  })

  onBeforeUnmount(() => {
    document.removeEventListener("click", handleClickOutside)
  })

  onMounted(async () => {
    await bankStore.loadBanks()
    bankStore.filterBanks("")
  })

  const focusInput = () => {
    dropdownOpen.value = true
    inputRef.value.focus()
    openDropdown()
  }

  const openDropdown = () => {
    dropdownOpen.value = true
    if (filteredBanks.value.length > 0) {
      focusedIndex.value = 0
      nextTick(() => {
        bankRefs.value[0]?.scrollIntoView({ block: "center", behavior: "smooth" })
      })
    }
  }

  const clearSearch = () => {
    searchText.value = ""
    selectedBank.value = ""
    emit("update:modelValue", null)
  }

  watch(() => props.modelValue, (val) => {
    selectedBank.value = val || ""
    searchText.value = val || ""
  })

  watch(searchText, (val) => {
    bankStore.filterBanks(val || "")
    if (selectedBank.value && val !== selectedBank.value) {
      selectedBank.value = ""
      emit("update:modelValue", null)
    }
  })

  const moveDown = () => {
    if (focusedIndex.value < filteredBanks.value.length - 1) {
      focusedIndex.value++
      scrollToFocused()
    }
  }

  const moveUp = () => {
    if (focusedIndex.value > 0) {
      focusedIndex.value--
      scrollToFocused()
    }
  }

  const selectFocused = () => {
    if (focusedIndex.value >= 0) {
      selectBank(filteredBanks.value[focusedIndex.value])
    }
  }

  const scrollToFocused = () => {
    nextTick(() => {
      bankRefs.value[focusedIndex.value]?.scrollIntoView({ block: "center" })
    })
  }

  const highlightMatch = (name) => {
    if (!searchText.value) return name
    const regex = new RegExp(`(${searchText.value})`, "gi")
    return name.replace(regex, `<span class="highlight">$1</span>`)
  }

  const selectBank = (bank) => {
    selectedBank.value = bank.BankName
    searchText.value = bank.BankName
    emit("update:modelValue", bank.BankName)
    dropdownOpen.value = false
  }

</script>

<style scoped>
  @import "@/components/base/project.css";
  .bank-input-wrapper.is-disabled {
    background: #ededed !important;
    opacity: 0.7;
  }

  .bank-input:disabled {
    cursor: not-allowed;
    color: #333333;
  }
  .bank-selector-wrapper {
    position: relative;
    width: 100%;
  }

  .bank-label {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 3px;
    margin-bottom: 4px;
  }

  .required-star {
    color: #ef4444;
    font-size: 14px;
    font-weight: 700;
    margin-left: 2px;
  }

  .input-container {
    position: relative;
    width: 100%;
  }

  /* ✅ Matches form-ui styling exactly */
  .bank-input-wrapper {
    display: flex;
    align-items: center;
    padding: 0px 15px;
    border: 1.5px solid #ddd;
    border-radius: 6px;
    background: #ffffff;
    width: 100%;
    box-sizing: border-box;
    transition: all 0.2s ease-in-out;
    cursor: text;
  }

  .bank-input-wrapper:hover {
    border-color: #94a3b8;
  }

  .bank-input-wrapper:focus-within {
    border-color: #2b4595;
    box-shadow: 0 0 0 3px rgba(135, 206, 250, 0.7);
    outline: none;
  }

  /* ✅ Input itself matches form-ui */
  .bank-input {
    flex: 1;
    border: none;
    outline: none;
    appearance: none;
    padding: 10px 0;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    color: #333;
    font-family: 'Jost', sans-serif;
    background: transparent;
    text-transform: uppercase;
    min-width: 0;
    transition: all 0.2s ease-in-out;
  }

  .bank-input::placeholder {
    color: #94a3b8;
    font-size: 0.85rem;
    font-weight: 400;
  }

  .search-icon {
    display: flex;
    align-items: center;
    cursor: pointer;
    opacity: 0.7;
    flex-shrink: 0;
    margin-right: 6px;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .search-icon:hover {
    opacity: 1;
    transform: scale(1.1);
  }

  .clear-icon {
    font-size: 12px;
    color: #9aa3af;
    cursor: pointer;
    flex-shrink: 0;
    margin-left: 6px;
    transition: all 0.15s ease;
  }

  .clear-icon:hover {
    color: #ef4444;
  }

  .dropdown {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    width: 100%;
    min-width: 280px;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(18px);
    border-radius: 12px;
    border: 1px solid #e6e8ec;
    max-height: 300px;
    overflow-y: auto;
    animation: dropdownPop 0.2s cubic-bezier(0.21, 0.9, 0.34, 1);
    z-index: 999999;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  @keyframes dropdownPop {
    0% {
      opacity: 0;
      transform: translateY(-8px) scale(0.97);
    }

    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .dropdown-header {
    position: sticky;
    top: 0;
    padding: 10px 16px;
    font-size: 13px;
    font-weight: 600;
    color: #1a1200;
    background: #f1f5f9;
    border-bottom: 1px solid #ececec;
    z-index: 10;
    font-family: 'Outfit', sans-serif;
  }

  .dropdown::-webkit-scrollbar {
    width: 5px;
  }

  .dropdown::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 20px;
  }

  .bank-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    cursor: pointer;
    border-bottom: 1px solid #f3f4f6;
    transition: all 0.15s ease;
  }

  .bank-card:hover {
    background: rgba(34, 197, 94, 0.08);
    transform: translateX(2px);
  }

  .focused-bank .bank-card {
    background: rgba(34, 197, 94, 0.08);
    border-left: 3px solid #22c55e;
  }

  .focused-bank .bank-info {
    font-weight: 600;
    color: #065f46;
  }

  .bank-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    background: linear-gradient(135deg, #f8fafc, #eef2f7);
    border: 1px solid #e5e7eb;
    flex-shrink: 0;
  }

  .bank-info {
    flex: 1;
    font-size: 12px;
    font-weight: 500;
    color: #1f2937;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: 'Outfit', sans-serif;
  }

  .highlight {
    color: #16a34a;
    font-weight: 700;
  }

  .no-data {
    padding: 30px 0;
    text-align: center;
    font-size: 14px;
    color: #666;
    font-weight: 500;
    font-family: 'Outfit', sans-serif;
  }

  .fly {
    position: fixed;
    background: #fff;
    padding: 8px 14px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    pointer-events: none;
    z-index: 2000;
    font-size: 13px;
    font-weight: 500;
  }

  .fade-slide-enter-active,
  .fade-slide-leave-active {
    transition: all 0.18s ease;
  }

  .fade-slide-enter-from {
    opacity: 0;
    transform: translateY(-6px) scale(0.98);
  }

  .fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
</style>