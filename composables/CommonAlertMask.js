import { ref } from 'vue';

export function CommonAlertMask() {
  const showAlert = ref(false);
  const alertMessage = ref("");
  const alertFocusRef = ref(null);

  const showConfirm = ref(false);
  const confirmMessage = ref("");
  const confirmAction = ref(null);

  // ── Success
  const showSuccess = ref(false);
  const successMessage = ref("");
  const successRefNo = ref(null);

  // ── Failure
  const showFailure = ref(false);
  const failureMessage = ref("");

  const showAlertMask = (message, focusRef = null) => {
    alertMessage.value = message;
    alertFocusRef.value = focusRef;
    showAlert.value = true;
  };

  // const closeAlert = () => {
  //   showAlert.value = false;

  //   if (alertFocusRef.value) {
  //     setTimeout(() => {
  //       if (typeof alertFocusRef.value.focus === "function") {
  //         alertFocusRef.value.focus();
  //       } else if (typeof alertFocusRef.value.browseFocus === "function") {
  //         alertFocusRef.value.browseFocus();
  //       } else if (alertFocusRef.value.$el) {
  //         const input = alertFocusRef.value.$el.querySelector("input");
  //         if (input) input.focus();
  //       }
  //     }, 100);
  //   }
  // };
  const closeAlert = () => {
    showAlert.value = false;

    if (alertFocusRef.value) {
      const target = alertFocusRef.value;
      alertFocusRef.value = null; // clear before timeout

      setTimeout(() => {
        if (typeof target === 'function') {
          // callback-style (for regionBranchRef focus)
          target();
        } else if (typeof target.focus === 'function') {
          target.focus();
        } else if (typeof target.browseFocus === 'function') {
          target.browseFocus();
        } else if (target.$el) {
          target.$el.querySelector('input')?.focus();
        }
      }, 100);
    }
  };

  const askConfirm = (message, action) => {
    confirmMessage.value = message;
    confirmAction.value = action;
    showConfirm.value = true;
  };

  const onConfirmOk = () => {
    showConfirm.value = false;
    if (confirmAction.value) {
      confirmAction.value();
    }
  };

  const onConfirmCancel = () => {
    showConfirm.value = false;
    confirmAction.value = null;
  };

  // ── Success Methods
  const showSuccessMask = (message, refNo = null) => {
    successMessage.value = message;
    successRefNo.value = refNo;
    showSuccess.value = true;
  };

  const closeSuccess = () => {
    showSuccess.value = false;
    successMessage.value = "";
    successRefNo.value = null;
  };

  // ── Failure Methods
  const showFailureMask = (message) => {
    failureMessage.value = message;
    showFailure.value = true;
  };

  const closeFailure = () => {
    showFailure.value = false;
    failureMessage.value = "";
  };

  return {
    // Alert state & methods
    showAlert,
    alertMessage,
    alertFocusRef,
    showAlertMask,
    closeAlert,

    // Confirm state & methods
    showConfirm,
    confirmMessage,
    confirmAction,
    askConfirm,
    onConfirmOk,
    onConfirmCancel,

    // Success state & methods
    showSuccess,
    successMessage,
    successRefNo,
    showSuccessMask,
    closeSuccess,

    // Failure state & methods
    showFailure,
    failureMessage,
    showFailureMask,
    closeFailure,
  };
}