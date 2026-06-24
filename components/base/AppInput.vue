<template>
  <div class="MainDivflexrow">
    <div v-if="LabelVisible" :class="[
        'form-label',
        FieldType === 'DpId' ? 'dpidlabel' : '',
        FieldType === 'ClientId' ? 'clientidlabel' : ''
      ]" :for="inputId">{{ LabelCaption ?? config.label }}
      <span v-if="StarSymbolVisible" class="required-star">*</span>
    </div>

    <div class="input-wrapper">

      <!-- ── Generic Select (FieldType="Select") + DpId both use this block ── -->
      <div v-if="isDropdown" class="select-wrap">
        <select :id="inputId" class="form-ui" :class="{ 'input-error': errorMessage }" :value="modelValue"
          ref="selectField" v-bind="$attrs" @change="onDropdownChange" @blur="onBlur">
          <option value="0">{{ defaultOption }}</option>
          <option v-for="opt in normalizedOptions" :key="opt.value" :value="opt.value">
            {{ opt.text }}
          </option>
        </select>
      </div>

      <input v-else ref="inputField" :id="inputId" type="text"
        :class="['form-ui', config.class, { 'input-error': errorMessage }]" :value="displayValue"
        :maxlength="config.maxlength" :inputmode="config.inputmode"
        :placeholder="$attrs.placeholder || config.placeholder" v-bind="$attrs" @input="onInput" @blur="onBlur"
        @keydown="onKeydown" />

      <span v-if="errorMessage" class="error-message">{{ errorMessage }}</span>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, watch, onMounted } from 'vue';
  import { initDatePicker } from "@/components/datepicker/commondatepicker.js";
  import { initDatePicker1 } from "@/components/datepicker/commondatepicker1.js";


  const props = defineProps({
    FieldType: {
      type: String,
      required: true,
      validator: (val) => [
        'MobileNo', 'AadhaarNo', 'PANNo', 'Pincode', 'IFSC', 'Email',
        'LandLine', 'MICR', 'NRIMobile', 'Name', 'PassPort', 'PRAN',
        'UAN', 'VoterId', 'DpId', 'ClientId', 'DrivingLicense',
        'ChequeNo', 'ChequeDate', 'ISIN', 'Date', 'Alphanumeric',
        'AlphanumericSpecialCharCommaSlash', 'Numeric',
        'NumericFraction', 'FolioNo',
        'Select', 'AllCharacters', 'UPI', 'STDCode',
      ].includes(val),
    },
    modelValue: {
      type: String,
      default: '',
    },
    inputId: {
      type: String,
      default: () => `input-${Math.random().toString(36).slice(2, 7)}`,
    },
    LabelVisible: {
      type: Boolean,
      default: true,
    },
    LabelCaption: {
      type: String,
      default: null,
    },
    options: {
      type: Array,
      default: () => [],
    },
    defaultOption: {
      type: String,
      default: '-- Select --',
    },
    ErrorVisible: {
      type: Boolean,
      default: true,
    },
    ErrorMessage: {
      type: String,
      default: '',
    },
    required: {
      type: Boolean,
      default: false,
    },
    FutureDate: {
      type: Boolean,
      default: false,   // default: no future dates allowed
    },
    StarSymbolVisible: {
      type: Boolean,
      default: false,
    },
    EmptyDefault: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits(['update:modelValue', 'change']);

  const errorMessage = ref('');
  const inputField = ref(null);
  const aadhaarReal = ref('');
  const selectField = ref(null);
  watch(
    () => props.modelValue,
    (val) => {
      if (props.FieldType === 'AadhaarNo') {
        aadhaarReal.value = val || '';
      }
      if (val && val !== '0' && val !== '') {
        errorMessage.value = '';
      }
    },
    { immediate: true }
  );

  function err(defaultMsg) {
    return props.ErrorMessage || defaultMsg;
  }

  // ─── Config map
  const CONFIG_MAP = {
    MobileNo: { label: 'Mobile No', maxlength: '10', inputmode: 'numeric', placeholder: 'Enter Mobile No' },
    IFSC: { label: 'IFSC Code', maxlength: '11', inputmode: 'text', placeholder: 'Enter IFSC Code' },
    AadhaarNo: { label: 'Aadhaar No', maxlength: '12', inputmode: 'numeric', placeholder: 'Enter Aadhaar No' },
    PANNo: { label: 'PAN No', maxlength: '10', inputmode: 'text', placeholder: 'Enter PAN No' },
    Pincode: { label: 'Pincode', maxlength: '6', inputmode: 'numeric', placeholder: 'Enter Pincode' },
    DrivingLicense: { label: 'Driving License', maxlength: '15', inputmode: 'text', placeholder: 'Enter Driving License' },
    Email: { label: 'Email ID', maxlength: '50', inputmode: 'email', placeholder: 'Enter Email' },
    LandLine: { label: 'Landline No', maxlength: '12', inputmode: 'numeric', placeholder: 'Enter Landline No' },
    MICR: { label: 'MICR', maxlength: '9', inputmode: 'numeric', placeholder: 'Enter MICR' },
    NRIMobile: { label: 'NRI Mobile No', maxlength: '12', inputmode: 'numeric', placeholder: 'Enter NRI Mobile No' },
    Name: { label: 'Name', maxlength: '100', inputmode: 'text', placeholder: 'Enter Name' },
    PassPort: { label: 'Passport No', maxlength: '8', inputmode: 'text', placeholder: 'Enter Passport No' },
    PRAN: { label: 'PRAN No', maxlength: '12', inputmode: 'numeric', placeholder: 'Enter PRAN' },
    UAN: { label: 'UAN No', maxlength: '12', inputmode: 'numeric', placeholder: 'Enter UAN' },
    VoterId: { label: 'Voter ID', maxlength: '10', inputmode: 'text', placeholder: 'Enter Voter ID' },
    ClientId: { label: 'Client ID', maxlength: '8', inputmode: 'numeric', placeholder: 'Enter Client ID' },
    DpId: { label: 'DP ID', maxlength: null, inputmode: null, placeholder: 'Select DP ID', defaultOptions: ['IN300441', 'IN301313', 'IN300757'] },
    ChequeNo: { label: 'Cheque No', maxlength: '16', inputmode: 'numeric', placeholder: 'Enter Cheque No' },
    ChequeDate: { label: 'Cheque Date', maxlength: '10', inputmode: 'numeric', placeholder: 'DD/MM/YYYY', class: 'dob-field flatpickr-with-icon' },
    ISIN: { label: 'ISIN', maxlength: '12', inputmode: 'text', placeholder: 'Enter ISIN' },
    Date: { label: 'Date', maxlength: '10', inputmode: 'numeric', placeholder: 'DD/MM/YYYY', class: 'dob-field flatpickr-with-icon' },
    Alphanumeric: { label: 'Alphanumeric', maxlength: '50', inputmode: 'text', placeholder: 'Enter Alphanumeric value' },
    AlphanumericSpecialCharCommaSlash: { label: 'AlphabetCommaSlash', inputmode: 'text', maxlength: '50', placeholder: 'Character with comma slash' },
    Numeric: { label: 'Numeric', inputmode: 'numeric', maxlength: '12', placeholder: 'Enter Number' },
    NumericFraction: { label: 'Decimal', inputmode: 'decimal', maxlength: '12', placeholder: 'Enter Number' },
    FolioNo: { label: 'Folio No', maxlength: '20', inputmode: 'text', placeholder: 'Enter Folio' },
    Select: { label: 'Select', maxlength: null, inputmode: null, placeholder: '' },
    AllCharacters: { label: 'Input', maxlength: '200', inputmode: 'text', placeholder: 'Enter value' },
    UPI: { label: 'UPI ID', maxlength: '100', inputmode: 'email', placeholder: 'Enter UPI ID (e.g. name@upi)', },
    STDCode: { label: 'STD Code', maxlength: '5', inputmode: 'numeric', placeholder: 'Enter STD Code (e.g. 0422)', },
  };

  const config = computed(() => CONFIG_MAP[props.FieldType] ?? {});

  // Both DpId and the new generic Select render the dropdown block
  const isDropdown = computed(() => props.FieldType === 'DpId' || props.FieldType === 'Select');

  const displayValue = computed(() => {
    if (props.FieldType === 'AadhaarNo') {
      const len = aadhaarReal.value.length;
      if (len <= 8) return 'X'.repeat(len);
      return 'XXXXXXXX' + aadhaarReal.value.slice(8);
    }
    return props.modelValue;
  });

  const normalizedOptions = computed(() => {
    const source = props.options.length ? props.options : (config.value.defaultOptions ?? []);
    return source.map(o => typeof o === 'string' ? { value: o, text: o } : o);
  });

  function onDropdownChange(e) {
    const val = e.target.value;
    errorMessage.value = '';
    emit('update:modelValue', val);
    emit('change', val);
  }

  function refocusIfNeeded() {
    setTimeout(() => {
      const active = document.activeElement;
      const allowed = ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'];
      if (!active || !allowed.includes(active.tagName)) {
        inputField.value?.focus();
      }
    }, 50);
  }

  function onKeydown(e) {
    if (props.FieldType !== 'AadhaarNo') return;
    if (e.ctrlKey && e.key.toLowerCase() === 'a') return;
    e.preventDefault();
    if (e.key === 'Backspace') {
      const input = inputField.value;
      if (input.selectionStart === 0 && input.selectionEnd === input.value.length) {
        aadhaarReal.value = '';
      } else {
        aadhaarReal.value = aadhaarReal.value.slice(0, -1);
      }
      errorMessage.value = '';
      emit('update:modelValue', aadhaarReal.value);
      return;
    }
    if (!/^\d$/.test(e.key)) return;
    if (aadhaarReal.value.length >= 12) return;
    aadhaarReal.value += e.key;
    errorMessage.value = '';
    emit('update:modelValue', aadhaarReal.value);
  }

  function onInput(e) {
    if (props.FieldType === 'AadhaarNo') return;

    if (props.FieldType === 'MobileNo') {
      let val = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
      if (val && !/^[6-9]/.test(val)) val = '';
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'IFSC') {
      const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 11);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'PANNo') {
      let v = e.target.value.toUpperCase();
      let r = '';
      for (let i = 0; i < v.length && i < 10; i++) {
        const c = v[i];
        if (i < 5 && /[A-Z]/.test(c)) r += c;
        else if (i >= 5 && i < 9 && /[0-9]/.test(c)) r += c;
        else if (i === 9 && /[A-Z]/.test(c)) r += c;
      }
      e.target.value = r;
      errorMessage.value = '';
      emit('update:modelValue', r);

    } else if (props.FieldType === 'Pincode') {
      let val = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
      if (val.startsWith('0')) val = val.replace(/^0+/, '');
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'DrivingLicense') {
      let v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      let result = v.slice(0, 2).replace(/[^A-Z]/g, '') + v.slice(2, 4).replace(/[^0-9]/g, '') + v.slice(4, 15).replace(/[^0-9]/g, '');
      e.target.value = result;
      errorMessage.value = '';
      emit('update:modelValue', result);

    } else if (props.FieldType === 'Email') {
      const val = e.target.value.replace(/[^a-zA-Z0-9._+\-@]/g, '');
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'LandLine') {
      let val = e.target.value.replace(/[^0-9]/g, '').slice(0, 12);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'MICR') {
      const val = e.target.value.replace(/\D/g, '').slice(0, 9);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'NRIMobile') {
      const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'Name') {
      let val = e.target.value.toUpperCase().replace(/[^A-Z ]/g, '');
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'PassPort') {
      const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'PRAN') {
      const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 12);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'Date' || props.FieldType === 'ChequeDate') {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 8);
      if (digits.length >= 5) {
        const y1 = digits[4];
        if (y1 !== '1' && y1 !== '2') digits = digits.slice(0, 4);
      }
      if (digits.length >= 6) {
        const y1 = digits[4];
        const y2 = digits[5];
        if ((y1 === '1' && y2 !== '9') || (y1 === '2' && y2 !== '0')) digits = digits.slice(0, 5);
      }
      let formatted = digits;
      if (digits.length > 4) formatted = digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
      else if (digits.length > 2) formatted = digits.slice(0, 2) + '/' + digits.slice(2);
      e.target.value = formatted;
      errorMessage.value = '';
      emit('update:modelValue', formatted);

    } else if (props.FieldType === 'UAN') {
      const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 12);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'VoterId') {
      let raw = e.target.value.toUpperCase();
      let result = '';
      for (let i = 0; i < raw.length && i < 10; i++) {
        const ch = raw[i];
        if (i < 3 && /[A-Z]/.test(ch)) result += ch;
        else if (i >= 3 && /[0-9]/.test(ch)) result += ch;
      }
      e.target.value = result;
      errorMessage.value = '';
      emit('update:modelValue', result);

    } else if (props.FieldType === 'ClientId') {
      let val = e.target.value.replace(/[^0-9]/g, '');
      if (val.length > 0 && !/^[128]/.test(val)) val = val.slice(1);
      val = val.slice(0, 8);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'ChequeNo') {
      let val = e.target.value.replace(/[^0-9]/g, '');
      if (val.startsWith('0')) val = val.slice(1);
      val = val.slice(0, 16);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'ISIN') {
      let v = e.target.value.toUpperCase();
      let r = '';
      for (let i = 0; i < v.length && i < 12; i++) {
        const c = v[i];
        if (i < 2 && /[A-Z]/.test(c)) r += c;
        else if (i >= 2 && i < 11 && /[A-Z0-9]/.test(c)) r += c;
        else if (i === 11 && /[0-9]/.test(c)) r += c;
      }
      e.target.value = r;
      errorMessage.value = '';
      emit('update:modelValue', r);

    } else if (props.FieldType === 'AlphanumericSpecialCharCommaSlash') {
      let val = e.target.value.replace(/[^A-Za-z0-9,/ ]/g, '').toUpperCase();;

      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'Alphanumeric') {
      let val = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();;
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'NumericFraction') {
      let val = e.target.value.replace(/[^0-9.]/g, '');
      const parts = val.split('.');
      if (parts.length > 2) val = parts[0] + '.' + parts.slice(1).join('');
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'Numeric') {
      let val = e.target.value.replace(/[^0-9]/g, '');
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'FolioNo') {
      let val = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);
    }
    else if (props.FieldType === 'AllCharacters') {
      let val = e.target.value.toUpperCase();
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);
    }
    else if (props.FieldType === 'UPI') {
      let val = e.target.value.replace(/[^a-zA-Z0-9.\-_@]/g, '');
      const atIndex = val.indexOf('@');
      if (atIndex !== -1) {
        val = val.slice(0, atIndex + 1) + val.slice(atIndex + 1).replace(/@/g, '');
      }
      val = val.slice(0, 100);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);

    } else if (props.FieldType === 'STDCode') {
      let val = e.target.value.replace(/[^0-9]/g, '').slice(0, 5);
      if (val.length > 0 && val[0] !== '0') val = '0' + val.replace(/^[^0-9]/, '');
      if (val.length > 0 && val[0] !== '0') val = '';
      val = val.slice(0, 5);
      e.target.value = val;
      errorMessage.value = '';
      emit('update:modelValue', val);
    }
  }

  function verhoeffCheck(str) {
    const d = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
      [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
      [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
      [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
    ];
    const p = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
      [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
      [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
    ];
    let c = 0;
    str.split('').reverse().forEach((ch, i) => { c = d[c][p[i % 8][parseInt(ch, 10)]]; });
    return c === 0;
  }

  function onBlur(e) {
    if (!props.ErrorVisible) return;

    if (props.FieldType === 'MobileNo') {
      const val = e.target.value;
      const INVALID = err('Enter valid mobile number');
      if (!val || val.length !== 10) { errorMessage.value = INVALID; refocusIfNeeded(); return; }
      if (/^(\d)\1{9}$/.test(val)) {
        errorMessage.value = INVALID;
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'IFSC') {
      const val = props.modelValue;
      if (!val || !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(val)) {
        errorMessage.value = err('Enter valid IFSC Code');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'AadhaarNo') {
      const val = aadhaarReal.value;
      const INVALID = err('Enter valid Aadhaar number');
      if (!val || val.length !== 12) { errorMessage.value = INVALID; refocusIfNeeded(); return; }
      if (val.split('').every(d => d === val[0])) {
        errorMessage.value = INVALID;
        aadhaarReal.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      if (!verhoeffCheck(val)) {
        errorMessage.value = INVALID;
        aadhaarReal.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'PANNo') {
      const val = props.modelValue;
      if (!val || !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val)) {
        errorMessage.value = err('Enter valid PAN Number');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'Pincode') {
      const val = props.modelValue;
      if (!val || val.length !== 6) { errorMessage.value = err('Enter valid Pincode'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'DrivingLicense') {
      const val = props.modelValue;
      if (!val || val.length !== 15 || !/^[A-Z]{2}[0-9]{13}$/.test(val)) {
        errorMessage.value = err('Enter valid Driving License number');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'Email') {
      const val = props.modelValue;
      const EMAIL_REGEX = /^(?=[A-Za-z0-9._+\-]*[A-Za-z])[A-Za-z0-9._+\-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
      if (!val || !EMAIL_REGEX.test(val)) {
        errorMessage.value = err('Enter valid Email ID');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'LandLine') {
      const val = props.modelValue;
      if (!val || val.length < 8 || val.length > 12) {
        errorMessage.value = err('Enter valid Landline Number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'MICR') {
      const val = props.modelValue;
      if (!val || !/^\d{9}$/.test(val)) {
        errorMessage.value = err('Enter valid MICR code');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'NRIMobile') {
      const val = props.modelValue;
      if (!val) { errorMessage.value = err('NRI mobile number is required'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'Date') {
      const val = props.modelValue;
      const INVALID = err('Enter valid Date');
      if (!val || !/^\d{2}\/\d{2}\/\d{4}$/.test(val)) { errorMessage.value = INVALID; return; }
      const [dd, mm, yyyy] = val.split('/').map(Number);
      const enteredDate = new Date(yyyy, mm - 1, dd);
      if (
        enteredDate.getFullYear() !== yyyy ||
        enteredDate.getMonth() + 1 !== mm ||
        enteredDate.getDate() !== dd
      ) { errorMessage.value = INVALID; return; }
      if (yyyy < 1900) { errorMessage.value = INVALID; return; }
      if (!props.FutureDate && enteredDate > new Date()) {
        errorMessage.value = INVALID; return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'Name') {
      const val = props.modelValue;
      if (!val || !val.trim() || val.trim().length < 3) {
        errorMessage.value = err('Enter valid Name');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'PassPort') {
      const val = props.modelValue;
      if (!val || val.length !== 8) {
        errorMessage.value = err('Enter valid passport number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'PRAN') {
      const val = props.modelValue;
      if (!val || val.length !== 12) {
        errorMessage.value = err('Enter valid PRAN Number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'AlphanumericSpecialCharCommaSlash') {
      const val = props.modelValue;
      if (!val || !val.trim()) { errorMessage.value = err('Enter valid value'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'Alphanumeric') {
      const val = props.modelValue;
      if (!val) { errorMessage.value = err('Enter valid value'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'UAN') {
      const val = props.modelValue;
      if (!val || val.length !== 12) {
        errorMessage.value = err('Enter valid UAN Number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'VoterId') {
      const val = props.modelValue;
      if (!val || !/^[A-Z]{3}[0-9]{7}$/.test(val)) {
        errorMessage.value = err('Enter valid Voter ID');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'ClientId') {
      const val = props.modelValue;
      if (!val || val.length !== 8) {
        errorMessage.value = err('Enter valid Client ID');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'DpId') {
      if (!props.modelValue || props.modelValue === '0') {
        errorMessage.value = err('Please select a DP ID'); return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'ChequeNo') {
      const val = props.modelValue;
      if (!val) { errorMessage.value = err('Enter valid Cheque No'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'ISIN') {
      const val = props.modelValue;
      const ISIN_REGEX = /^([A-Z]{2})([A-Z0-9]{9})([0-9]{1})$/;
      if (!val || !ISIN_REGEX.test(val)) {
        errorMessage.value = err('Enter valid ISIN');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'NumericFraction') {
      const val = props.modelValue;
      if (!val || !/^\d+(\.\d+)?$/.test(val)) {
        errorMessage.value = err('Enter valid number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'Numeric') {
      const val = props.modelValue;
      if (!val) { errorMessage.value = err('Enter valid number'); refocusIfNeeded(); return; }
      errorMessage.value = '';

    } else if (props.FieldType === 'ChequeDate') {
      const val = props.modelValue;
      const INVALID = err('Enter valid Cheque Date');
      if (!val || !/^\d{2}\/\d{2}\/\d{4}$/.test(val)) { errorMessage.value = INVALID; return; }
      const [dd, mm, yyyy] = val.split('/').map(Number);
      const enteredDate = new Date(yyyy, mm - 1, dd);
      if (enteredDate.getFullYear() !== yyyy || enteredDate.getMonth() + 1 !== mm || enteredDate.getDate() !== dd) {
        errorMessage.value = INVALID; return;
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const threeMonthsAgo = new Date(today);
      threeMonthsAgo.setMonth(today.getMonth() - 3);
      if (enteredDate < threeMonthsAgo || enteredDate > today) {
        errorMessage.value = err('Cheque date must be within last 3 months'); return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'FolioNo') {
      const val = props.modelValue;
      const folioRegex = /^[A-Z0-9-]{1,20}$/;
      if (!val || !folioRegex.test(val)) {
        errorMessage.value = err('Enter valid Folio / FDR Number');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'Select') {
      if (props.required && (!props.modelValue || props.modelValue === '0' || props.modelValue === '')) {
        errorMessage.value = err(`Please select ${props.LabelCaption || 'a value'}`);
      } else {
        errorMessage.value = '';
      }

    } else if (props.FieldType === 'AllCharacters') {
      const val = props.modelValue;
      if (props.required && (!val || !val.trim())) {
        errorMessage.value = err('This field is required');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'UPI') {
      const val = props.modelValue;
      const UPI_REGEX = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
      if (!val || !UPI_REGEX.test(val)) {
        errorMessage.value = err('Enter valid UPI ID (e.g. name@upi)');
        e.target.value = '';
        emit('update:modelValue', '');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';

    } else if (props.FieldType === 'STDCode') {
      const val = props.modelValue;
      const STD_REGEX = /^0\d{2,4}$/;
      if (!val || !STD_REGEX.test(val)) {
        errorMessage.value = err('Enter valid STD Code (e.g. 0422, 011)');
        refocusIfNeeded();
        return;
      }
      errorMessage.value = '';
    }
  }

  defineExpose({
    errorMessage,
    verhoeffCheck,
    focus: () => {
      if (selectField.value) selectField.value.focus();
      else inputField.value?.focus();
    },
    triggerValidation: () => {
      if (selectField.value) selectField.value.dispatchEvent(new Event('blur'));
      else inputField.value?.dispatchEvent(new Event('blur'));
    },
  });

  defineOptions({ name: 'UniversalInputELY' });

  // AppInput.vue — onMounted
  onMounted(() => {
    if (props.FieldType === 'Date' || props.FieldType === 'ChequeDate') {
      if (inputField.value) {
        initDatePicker(inputField.value, { allowFuture: props.FutureDate, emptyDefault: props.EmptyDefault, });
      }
    }
  });

</script>

<style scoped>
  @import "@/components/base/project.css";

  .MainDivflexrow {
    margin: 10px 0;
    width: 300px;
  }

  /* To this */
  .input-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    /* ← add this */
  }

  .error-message {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 2px;
    font-size: 12px;
    color: #f44336;
    text-align: left;
    white-space: nowrap;
    /* ← prevents wrapping from shifting width */
  }

  /* 
  .Flexlabel {
    min-width: 140px;
    padding-top: 8px;
    font-size: 14px;
  }

  .select-wrap {
    position: relative;
    width: 100%;
  }

  .commonselect {
    appearance: none;
    -webkit-appearance: none;
    width: 100%;
    height: 38px;
    padding: 0 2.4rem 0 0.75rem;
    border: 1.5px solid #e5e7eb;
    border-radius: 10px;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 500;
    color: #111827;
    background: #fff;
    outline: none;
    cursor: pointer;
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .commonselect:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
  }

  .commonselect.input-error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  } */


  .input-error {
    border-color: #ef4444 !important;
  }

  .select-arrow {
    position: absolute;
    right: 0.7rem;
    top: 50%;
    transform: translateY(-50%);
    width: 14px;
    height: 14px;
    color: #9ca3af;
    pointer-events: none;
  }

  .required-star {
    color: red;
    margin-left: 3px;
    font-weight: bold;
  }
</style>