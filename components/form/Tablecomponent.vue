<template>
  <div class="Report_wrapper">

    <!-- Single search bar above the table -->
    <div class="search-bar" v-if="search">
      <span class="search-icon">🔍</span>
      <input type="text" class="search-input" placeholder="Search across all columns..." :value="globalSearch"
        @input="debouncedSetSearch($event.target.value)" />
      <span v-if="globalSearch" class="search-clear" @click="globalSearch = ''">✕</span>
    </div>

    <div class="Report_table-wrapper">
      <table class="Report_table">
        <thead class="Report_thead">
          <tr class="Report_thead-row">
            <th v-for="col in computedColumns" :key="col.key" class="Report_th"
              :style="col.key === '__sno__' ? 'min-width:50px; width:50px; text-align:center;' : ''">
              <div class="header-top" @click="toggleSort(col)">
                <span class="header-label">{{ col.label }}</span>
                <span class="sort-icon">
                  <span v-if="sortKey === col.key">
                    {{ sortOrder === 'asc' ? '▲' : '▼' }}
                  </span>
                  <span v-else class="sort-inactive">⇅</span>
                </span>
              </div>
            </th>
          </tr>
        </thead>

        <tbody class="Report_tbody">
          <tr v-if="paginatedRows.length === 0">
            <td :colspan="computedColumns.length" class="no-data-cell">
              No records found
            </td>
          </tr>

          <tr v-for="(row, rowIndex) in paginatedRows" :key="rowIndex" class="Report_tbody-row">
            <td v-for="col in computedColumns" :key="col.key" class="Report_td"
              :style="col.key === '__sno__' ? 'text-align:center; font-weight:600; color:#555;' : ''">
              <span v-if="globalSearch" v-html="highlight(row[col.key], globalSearch)"></span>
              <!-- <span v-else>{{ row[col.key] ?? '-' }}</span> -->
              <span v-else v-html="row[col.key] ?? '-'"></span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-footer" v-if="pagination">

      <div class="record-info">showing
        <span>
          {{ filteredRows.length === 0 ? 0 : pageStartIndex + 1 }}–{{ pageEndIndex }} of {{ filteredRows.length }}
          Total records
        </span>
        <span v-if="globalSearch" class="filter-badge">
          "{{ globalSearch }}"
          <span class="clear-all" @click="globalSearch = ''">✕ Clear</span>
        </span>
      </div>

      <div class="pagination">

        <div class="page-size-selector">
          <span class="page-size-label">Rows per page</span>
          <div class="custom-select-wrapper">
            <!-- FIX: use computed pageSizeOptions so defaultPageSize is always present -->
            <select class="custom-select" v-model="pageSize" @change="currentPage = 1">
              <option v-for="size in pageSizeOptions" :key="size" :value="size">{{ size }}</option>
            </select>
            <span class="select-arrow">▾</span>
          </div>
        </div>

        <div class="divider-v"></div>

        <!-- Page jump input -->
        <div class="page-of">
          <span>Page</span>
          <input class="page-jump-input" type="number" :min="1" :max="totalPages" :value="currentPage"
            @change="jumpToPage($event.target.value)" @keyup.enter="jumpToPage($event.target.value)" />
          <span>of {{ totalPages }}</span>
        </div>

        <div class="divider-v"></div>

        <!-- Navigation buttons -->
        <div class="nav-buttons">
          <button class="nav-btn" :disabled="currentPage === 1" @click="currentPage = 1" title="First Page">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <path d="M3 2h1.5v12H3zM13 3.5 7.5 8l5.5 4.5V3.5z" />
            </svg>
          </button>
          <button class="nav-btn" :disabled="currentPage === 1" @click="currentPage--" title="Previous Page">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <path d="M10.5 3.5 5 8l5.5 4.5V3.5z" />
            </svg>
          </button>
          <button class="nav-btn" :disabled="currentPage === totalPages" @click="currentPage++" title="Next Page">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <path d="M5.5 3.5 11 8 5.5 12.5V3.5z" />
            </svg>
          </button>
          <button class="nav-btn" :disabled="currentPage === totalPages" @click="currentPage = totalPages"
            title="Last Page">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <path d="M12.5 2H11V14h1.5zM3 3.5 8.5 8 3 12.5V3.5z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed, ref, watch } from "vue";
  import { debounce } from "lodash";

  const props = defineProps({
    rows: { type: Array, required: true },
    columns: { type: Array, default: () => [] },
    auto: { type: Boolean, default: false },
    defaultPageSize: { type: Number, default: 50 },
    pagination: { type: Boolean, default: true },
    search: { type: Boolean, default: true }
  });

  const globalSearch = ref("");
  const debouncedSetSearch = debounce((val) => {
    globalSearch.value = val;
  }, 300);

  const sortKey = ref(null);
  const sortOrder = ref("asc");

  function toggleSort(col) {
    if (sortKey.value === col.key) {
      sortOrder.value = sortOrder.value === "asc" ? "desc" : "asc";
    } else {
      sortKey.value = col.key;
      sortOrder.value = "asc";
    }
  }

  const pageSizeOptions = computed(() => {
    const base = [50, 100, 150, 200];
    return [...new Set([props.defaultPageSize, ...base])].sort((a, b) => a - b);
  });

  const pageSize = ref(props.defaultPageSize);
  const currentPage = ref(1);

  watch([globalSearch, sortKey, sortOrder, pageSize], () => { currentPage.value = 1; });

  const computedColumns = computed(() => {
    const snoCol = { label: "SNO", key: "__sno__" };
    if (props.auto && props.rows.length > 0) {
      return [snoCol, ...Object.keys(props.rows[0]).map(key => ({
        label: key.replace(/_/g, " "),
        key
      }))];
    }
    return [snoCol, ...props.columns];
  });

  const filteredRows = computed(() => {
    let result = [...props.rows];

    const q = globalSearch.value.toLowerCase().trim();
    if (q) {
      result = result.filter(row =>
        computedColumns.value.some(col => {
          const val = row[col.key];
          return val != null && String(val).toLowerCase().includes(q);
        })
      );
    }

    // Assign SNO after filtering, before sorting — so SNO column is sortable
    result = result.map((row, i) => ({ ...row, __sno__: i + 1 }));

    if (sortKey.value) {
      result.sort((a, b) => {
        const vA = a[sortKey.value];
        const vB = b[sortKey.value];
        if (vA == null) return 1;
        if (vB == null) return -1;
        if (!isNaN(vA) && !isNaN(vB)) {
          return sortOrder.value === "asc"
            ? Number(vA) - Number(vB)
            : Number(vB) - Number(vA);
        }
        return sortOrder.value === "asc"
          ? String(vA).localeCompare(String(vB))
          : String(vB).localeCompare(String(vA));
      });
    }

    return result;
  });

  /* Pagination */
  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value))
  );

  const pageStartIndex = computed(() =>
    (currentPage.value - 1) * pageSize.value
  );

  const pageEndIndex = computed(() =>
    Math.min(pageStartIndex.value + pageSize.value, filteredRows.value.length)
  );

  const paginatedRows = computed(() =>
    props.pagination
      ? filteredRows.value.slice(pageStartIndex.value, pageEndIndex.value)
      : filteredRows.value
  );

  // FIX #2: jumpToPage is now wired to the page-jump input in the template
  function jumpToPage(val) {
    const n = Number(val);
    if (!isNaN(n)) {
      currentPage.value = Math.min(Math.max(1, n), totalPages.value);
    }
  }

  function highlight(value, query) {
    if (!query || value == null) return value ?? "-";
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return String(value).replace(
      new RegExp(`(${escaped})`, "gi"),
      '<mark class="hl">$1</mark>'
    );
  }
</script>

<style scoped>
  .Report_wrapper {
    font-family: Calibri, sans-serif;
    background: #ffffff;
    border: 1.5px solid #ddd;
    border-radius: 7px;
    overflow: hidden;
    padding: 14px 14px 0 14px;
  }


  .search-bar {
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
    border: 1.5px solid #ddd;
    border-radius: 7px;
    padding: 0 14px;
    height: 44px;
    gap: 10px;
    margin-bottom: 14px;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 320px;
    position: relative;
    margin-bottom: 12px;
    max-width: 340px;
  }

  .search-bar::before {
    content: '';
    position: absolute;
    inset: -1.5px;
    border-radius: 13px;
    background: linear-gradient(135deg, #2196F3, #1565C0);
    opacity: 0;
    z-index: -1;
    transition: opacity 0.25s ease;
    filter: blur(6px);
  }

  .search-bar:focus-within {
    border-color: rgba(33, 150, 243, 0.5);
    background: #ffffff;
    transform: translateY(-1px);
  }

  .search-bar:focus-within::before {
    opacity: 0.08;
  }

  .search-icon {
    font-size: 15px;
    color: #90CAF9;
    flex-shrink: 0;
    transition: color 0.2s ease;
    display: flex;
    align-items: center;
    font-size: 0;
  }

  .search-icon::before {
    content: '';
    display: block;
    width: 16px;
    height: 16px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2390CAF9' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: contain;
    transition: all 0.2s ease;
  }

  .search-bar:focus-within .search-icon::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231565C0' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E");
  }

  .search-input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 13.5px;
    font-weight: 450;
    color: #1a2744;
    background: transparent;
    letter-spacing: 0.01em;
    font-family: 'Calibri', 'Segoe UI', sans-serif;
  }

  .search-input::placeholder {
    color: #b0bec5;
    font-weight: 400;
    font-size: 13px;
    letter-spacing: 0.02em;
  }

  .search-clear {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #e8edf5;
    color: #78909c;
    font-size: 10px;
    font-weight: 700;
    flex-shrink: 0;
    transition: all 0.18s ease;
    line-height: 1;
  }

  .search-clear:hover {
    background: #ffebee;
    color: #e53935;
    transform: scale(1.1);
  }

  .Report_table-wrapper {
    /* width: 100%; */
    overflow-x: auto;
    overflow-y: auto;
    max-height: 500px;
    background: white;
    border-radius: 5px 5px 0 0;
    border: 1px solid #e8f0fb;
    border-bottom: none;
    /* ← footer takes over the bottom border */
  }

  .Report_table {
    width: 100%;
    border-collapse: collapse;
    min-width: 600px;
    white-space: nowrap;
  }

  .Report_thead {
    background: linear-gradient(21deg, #00ae42, #0077cc);
    color: rgb(255, 255, 255);
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .Report_th {
    padding: 0;
    border-right: 1px solid rgba(255, 255, 255, 0.18);
    min-width: 120px;
  }

  .Report_th:last-child {
    border-right: none;
  }

  .header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 9px;
    cursor: pointer;
    user-select: none;
    gap: 6px;
  }

  .header-top:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .header-label {
    font-weight: 500;
    font-size: 13px;
    letter-spacing: 0.4px;
    white-space: nowrap;
  }

  .sort-icon {
    font-size: 13px;
    opacity: 0.9;
  }

  .sort-inactive {
    opacity: 0.45;
  }

  .Report_tbody-row {
    border-bottom: 1px solid #eee;
    transition: background 0.15s;
  }

  .Report_tbody-row:nth-child(even) {
    background: #f7fbff;
  }

  .Report_tbody-row:hover {
    background: #e3f2fd;
  }

  .Report_td {
    padding: 9px 9px;
    font-size: 13px;
    color: #333;
    border-right: 1px solid #f0f0f0;
    word-break: break-word;
  }

  .Report_td:last-child {
    border-right: none;
  }

  .no-data-cell {
    text-align: center;
    padding: 32px;
    color: #aaa;
    font-size: 14px;
    font-style: italic;
  }




  .table-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 4px;
    padding: 3px 14px;
    background: #f4f8fd;
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    border-bottom: 1px solid #e0e0e0;
    border-radius: 0 0 5px 5px;
    /* ← matches table-wrapper top radius */
    font-size: 13px;
    color: #555;
    margin-bottom: 10px;
  }

  .record-info {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .filter-badge {
    background: #e3f2fd;
    color: #1565C0;
    border-radius: 12px;
    padding: 2px 10px;
    font-size: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .clear-all {
    cursor: pointer;
    color: #e53935;
    font-weight: 600;
    font-size: 11px;
  }

  .clear-all:hover {
    text-decoration: underline;
  }

  /* ── Pagination (right) ── */
  .pagination {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  /* Rows per page */
  .page-size-selector {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #555;
  }

  .page-size-label {
    white-space: nowrap;
  }

  .custom-select-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .custom-select {
    appearance: none;
    -webkit-appearance: none;
    background: white;
    border: 1.5px solid #ddd;
    border-radius: 5px;
    padding: 3px 24px 3px 8px;
    font-size: 12px;
    color: #333;
    cursor: pointer;
    outline: none;
    transition: border-color 0.2s;
    font-family: inherit;
    min-width: 54px;
  }

  .custom-select:focus {
    border-color: #2196F3;
  }

  .custom-select:hover {
    border-color: #90caf9;
  }

  .select-arrow {
    position: absolute;
    right: 7px;
    pointer-events: none;
    font-size: 18px;
    color: #888;
  }

  /* Vertical divider */
  .divider-v {
    width: 1px;
    height: 20px;
    background: #ddd;
    flex-shrink: 0;
  }

  /* Page jump input */
  .page-of {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: #555;
    white-space: nowrap;
  }

  .page-jump-input {
    width: 33px;
    border: 1.5px solid #ddd;
    border-radius: 5px;
    padding: 3px 6px;
    font-size: 12px;
    color: #333;
    text-align: center;
    outline: none;
    font-family: inherit;
    transition: border-color 0.2s;
    /* -moz-appearance: textfield; */
  }

  .page-jump-input::-webkit-outer-spin-button,
  .page-jump-input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  .page-jump-input:focus {
    border-color: #2196F3;
  }

  /* Nav buttons */
  .nav-buttons {
    display: flex;
    align-items: center;
    gap: 3px;
  }

  .nav-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border: 1.5px solid #ddd;
    border-radius: 5px;
    background: white;
    cursor: pointer;
    color: #555;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
    padding: 0;
  }

  .nav-btn:hover:not(:disabled) {
    background: #e3f2fd;
    border-color: #90caf9;
    color: #1565C0;
  }

  .nav-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  /* ── Highlight ── */
  :deep(.hl) {
    background: #fff59d;
    color: #333;
    border-radius: 2px;
    padding: 0 1px;
    font-weight: 600;
  }

  @media (max-width: 600px) {
    .table-footer {
      flex-direction: column;
      align-items: flex-start;
    }

    .pagination {
      flex-wrap: wrap;
    }

    .divider-v {
      display: none;
    }
  }
</style>