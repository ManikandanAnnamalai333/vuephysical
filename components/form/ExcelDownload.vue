<!-- <template>
  <button class="excel-icon-btn"  @click="handleDownload" title="Download Excel">
    <img src="../../assets/excel.webp" alt="Download Excel" class="excel-img" />
  </button>
</template>

<script setup>
  import { ref } from 'vue';
  import * as XLSX from 'xlsx';

  const props = defineProps({
    data: {
      type: Array,
      default: () => [],
    },
    fileName: {
      type: String,
      default: 'export',
    },
    sheetName: {
      type: String,
      default: 'Sheet1',
    },
    headers: {
      type: Object,
      default: null,
    },
    columns: {
      type: Array,
      default: null,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    customHandler: {
      type: Function,
      default: null,
    },
    autoWidth: {
      type: Boolean,
      default: true,
    },
    freezeHeader: {
      type: Boolean,
      default: true,
    },
  });

  const emit = defineEmits(['before-download', 'after-download', 'error']);
  const isDownloading = ref(false);

  async function handleDownload() {

    // ✅ Keep your custom handler (unchanged)
    if (props.customHandler) {
      isDownloading.value = true;
      emit('before-download');
      try {
        await props.customHandler();
        emit('after-download');
      } catch (err) {
        emit('error', err);
      } finally {
        isDownloading.value = false;
      }
      return;
    }

    // ✅ Default logic
    if (!props.data || props.data.length === 0) return;

    isDownloading.value = true;
    emit('before-download');

    try {
      const keys = props.columns ?? Object.keys(props.data[0]);
      const headerRow = keys.map(k => (props.headers ? (props.headers[k] ?? k) : k));
      const rows = props.data.map(row => keys.map(k => row[k] ?? ''));
      const wsData = [headerRow, ...rows];

      const ws = XLSX.utils.aoa_to_sheet(wsData);

      if (props.autoWidth) {
        ws['!cols'] = keys.map((_, colIdx) => {
          const maxLen = wsData.reduce(
            (max, row) => Math.max(max, String(row[colIdx] ?? '').length),
            10
          );
          return { wch: Math.min(maxLen + 2, 60) };
        });
      }

      if (props.freezeHeader) {
        ws['!freeze'] = { xSplit: 0, ySplit: 1 };
      }

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, props.sheetName);
      XLSX.writeFile(wb, `${props.fileName}.xlsx`);

      emit('after-download');

    } catch (err) {
      emit('error', err);
      console.error('[ExcelDownload]', err);
    } finally {
      isDownloading.value = false;
    }
  }
</script>

<style scoped>
  .excel-icon-btn {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
  }
  .excel-img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    transition: transform 0.15s ease;
  }

  .excel-img:hover {
    transform: scale(1.1);
  }
</style> -->


<template>
  <button class="excel-icon-btn" @click="handleDownload" title="Download Excel">
    <img src="../../assets/excel.webp" alt="Download Excel" class="excel-img" />
  </button>
</template>

<script setup>
import { ref } from 'vue';
// import * as XLSX from 'xlsx';
import * as XLSX from 'xlsx-js-style';

const props = defineProps({
  data: { type: Array, default: () => [] },
  fileName: { type: String, default: 'export' },
  sheetName: { type: String, default: 'Sheet1' },
  headers: { type: Object, default: null },
  columns: { type: Array, default: null },
  disabled: { type: Boolean, default: false },
  customHandler: { type: Function, default: null },
  autoWidth: { type: Boolean, default: true },
  freezeHeader: { type: Boolean, default: true },
  headerBgColor: { type: String, default: '1B3A5C' },
  headerTextColor: { type: String, default: 'FFFFFF' },
  rowBgColor: { type: String, default: 'FFFFFF' },
  rowTextColor: { type: String, default: '222222' },
});

const emit = defineEmits(['before-download', 'after-download', 'error']);
const isDownloading = ref(false);

async function handleDownload() {
  if (props.customHandler && typeof props.customHandler === 'function') {
    isDownloading.value = true;
    emit('before-download');
    try {
      await props.customHandler();
      emit('after-download');
    } catch (err) {
      emit('error', err);
    } finally {
      isDownloading.value = false;
    }
    return;
  }

  if (!props.data || props.data.length === 0) return;

  isDownloading.value = true;
  emit('before-download');

  try {
    const keys = props.columns ?? Object.keys(props.data[0]);
    const headerRow = keys.map(k => (props.headers ? (props.headers[k] ?? k) : k));
    const rows = props.data.map(row => keys.map(k => row[k] ?? ''));

    // ── Strip '#' if present ──
    const bgHex  = props.headerBgColor.replace('#', '');
    const txtHex = props.headerTextColor.replace('#', '');
    const rowBg  = props.rowBgColor.replace('#', '');
    const rowTxt = props.rowTextColor.replace('#', '');

    const headerStyle = {
      font: { bold: true, color: { rgb: txtHex }, sz: 11, name: 'Segoe UI' },
      fill: { patternType: 'solid', fgColor: { rgb: bgHex } },
      alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
      border: {
        top:    { style: 'thin', color: { rgb: 'DDDDDD' } },
        bottom: { style: 'thin', color: { rgb: 'DDDDDD' } },
        left:   { style: 'thin', color: { rgb: 'DDDDDD' } },
        right:  { style: 'thin', color: { rgb: 'DDDDDD' } },
      },
    };

    const rowStyle = {
      font: { sz: 10, name: 'Segoe UI', color: { rgb: rowTxt } },
      fill: { patternType: 'solid', fgColor: { rgb: rowBg } },
      alignment: { horizontal: 'left', vertical: 'center' },
      border: {
        top:    { style: 'thin', color: { rgb: 'EEEEEE' } },
        bottom: { style: 'thin', color: { rgb: 'EEEEEE' } },
        left:   { style: 'thin', color: { rgb: 'EEEEEE' } },
        right:  { style: 'thin', color: { rgb: 'EEEEEE' } },
      },
    };

    const wsData = [headerRow, ...rows];
    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // ── Apply header styles ──
    keys.forEach((_, colIdx) => {
      const cellAddr = XLSX.utils.encode_cell({ r: 0, c: colIdx });
      if (ws[cellAddr]) ws[cellAddr].s = headerStyle;
    });

    // ── Apply same row style to ALL data rows ──
    rows.forEach((row, rowIdx) => {
      keys.forEach((_, colIdx) => {
        const cellAddr = XLSX.utils.encode_cell({ r: rowIdx + 1, c: colIdx });
        if (ws[cellAddr]) ws[cellAddr].s = rowStyle;
      });
    });

    // ── Row heights ──
    ws['!rows'] = [{ hpt: 24 }, ...rows.map(() => ({ hpt: 20 }))];

    // ── Auto column widths ──
    if (props.autoWidth) {
      ws['!cols'] = keys.map((_, colIdx) => {
        const maxLen = wsData.reduce(
          (max, row) => Math.max(max, String(row[colIdx] ?? '').length), 10
        );
        return { wch: Math.min(maxLen + 2, 60) };
      });
    }

    // ── Freeze header row ──
    if (props.freezeHeader) {
      ws['!freeze'] = { xSplit: 0, ySplit: 1 };
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, props.sheetName);
    XLSX.writeFile(wb, `${props.fileName}.xlsx`);

    emit('after-download');
  } catch (err) {
    emit('error', err);
    console.error('[ExcelDownload]', err);
  } finally {
    isDownloading.value = false;
  }
}
</script>

<style scoped>
.excel-icon-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}
.excel-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
  transition: transform 0.15s ease;
}
.excel-img:hover {
  transform: scale(1.1);
}
</style>