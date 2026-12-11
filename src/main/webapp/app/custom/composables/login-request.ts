import { type WatchStopHandle, watch } from 'vue';

import { storeToRefs } from 'pinia';

import { useLoginModal } from '@/account/login-modal';

// The generated 401 handler opens the sign-in modal for any rejected request, for instance a stale token
// left in the browser. On the public site the modal opens only when the visitor asks for it.
let requested = false;

/** Opens the generated sign-in modal on the visitor's request. */
export const useLoginRequest = () => {
  const modal = useLoginModal();
  return {
    requestLogin: () => {
      requested = true;
      modal.showLogin();
    },
  };
};

/** Keeps the sign-in modal closed on public pages unless `requestLogin` opened it. Returns the stop handle. */
export const guardAutomaticLogin = (): WatchStopHandle => {
  const modal = useLoginModal();
  const { loginModalOpen } = storeToRefs(modal);
  return watch(
    loginModalOpen,
    open => {
      if (!open) requested = false;
      else if (!requested) modal.hideLogin();
    },
    { immediate: true, flush: 'sync' },
  );
};
