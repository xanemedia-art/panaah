import { ScrollTrigger } from './gsapMotion';

/**
 * Modern web platform progressive enhancements & fallbacks:
 * - Same-document View Transitions with accessible focus routing
 * - Light-dismiss <dialog> fallback for browsers lacking closedby="any"
 * - Top-layer exit animation fallback when overlay/discrete display transitions aren't supported
 * - Scroll-driven reveal IntersectionObserver fallback
 * - :user-invalid ARIA live region synchronization
 */

let supportsDisplayTransition: boolean | undefined;

export function navigateWithViewTransition(
  performUpdate: () => void,
  focusTargetSelector = 'main h1'
): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const routeFocusAndRefresh = () => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const target = document.querySelector<HTMLElement>(focusTargetSelector);
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  };

  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (prefersReduced || !docWithVT.startViewTransition) {
    performUpdate();
    window.scrollTo({ top: 0, behavior: 'auto' });
    routeFocusAndRefresh();
    return;
  }

  const transition = docWithVT.startViewTransition(() => {
    performUpdate();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  transition.finished.finally(() => {
    routeFocusAndRefresh();
  });
}

export function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

export async function closeDialogWithAnimation(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

export function attachDialogFallbacks(
  dialog: HTMLDialogElement,
  onCloseRequest: () => void
): () => void {
  const handleCancel = (event: Event) => {
    event.preventDefault();
    onCloseRequest();
  };

  const handleBackdropClick = (event: MouseEvent) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) {
      onCloseRequest();
    }
  };

  dialog.addEventListener('cancel', handleCancel);
  dialog.addEventListener('click', handleBackdropClick);

  return () => {
    dialog.removeEventListener('cancel', handleCancel);
    dialog.removeEventListener('click', handleBackdropClick);
  };
}

export function initScrollRevealFallback(): () => void {
  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const elements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll, .curtain-reveal');
  if (supportsViewTimeline || prefersReduced) {
    elements.forEach((el) => el.classList.remove('reveal-fallback'));
    return () => {};
  }

  elements.forEach((el) => el.classList.add('reveal-fallback'));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

export function initFormAriaSync(form: HTMLFormElement): () => void {
  const supportsUserInvalid =
    typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer: ReturnType<typeof setTimeout> | undefined;
  let announcedField: Element | undefined;
  const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = `${labelText ? `${labelText}: ` : ''}${errorEl.textContent?.trim() || ''}`;
    }, 450);
  };

  const syncControl = (
    el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    announce = false
  ) => {
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const updateFallback = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const isValid = el.validity.valid;
    el.classList.toggle('user-invalid-fallback', !isValid);
    el.classList.toggle('user-valid-fallback', isValid);
  };

  form
    .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input, select, textarea'
    )
    .forEach((el) => syncControl(el));

  const onBlur = (e: FocusEvent) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirtyState.set(el, st);
      if (st.hasInteracted) updateFallback(el);
    }
    syncControl(el, true);
  };

  const onInput = (e: Event) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(el, st);
      if (st.hasBlurred) updateFallback(el);
    }
    if (el.hasAttribute('aria-invalid')) syncControl(el, false);
  };

  const onChange = (e: Event) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(el, st);
      if (st.hasBlurred) updateFallback(el);
    }
    syncControl(el, true);
  };

  const onInvalid = (e: Event) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      updateFallback(el);
    }
    announced.add(el);
    syncControl(el, false);
  };

  form.addEventListener('blur', onBlur, true);
  form.addEventListener('input', onInput);
  form.addEventListener('change', onChange, true);
  form.addEventListener('invalid', onInvalid, true);

  return () => {
    clearTimeout(announceTimer);
    announcer.remove();
    form.removeEventListener('blur', onBlur, true);
    form.removeEventListener('input', onInput);
    form.removeEventListener('change', onChange, true);
    form.removeEventListener('invalid', onInvalid, true);
  };
}
