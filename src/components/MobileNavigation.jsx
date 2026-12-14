import { useEffect, useRef } from 'react';

export default function MobileNavigation({ open, onOpenChange, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) onOpenChange(false);
    };
    dialog.showModal();
    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open, onOpenChange]);

  return (
    <dialog ref={ref} id="mobile-navigation" className="mobile-navigation" aria-label="Main navigation"
      onCancel={() => onOpenChange(false)}
      onClick={event => {
        if (event.target === ref.current) onOpenChange(false);
      }}>
      <div className="min-h-full bg-white">{children}</div>
    </dialog>
  );
}
