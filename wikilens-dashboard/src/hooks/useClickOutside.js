import { useEffect } from 'react';

function useClickOutside(ref, callback) {
  useEffect(() => {
    function onClick(e) {
      const el = ref && 'current' in ref ? ref.current : null;
      if (!el || (e.target && !el.contains(e.target))) {
        callback?.(e);
      }
    }
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
    };
  }, [ref, callback]);
}

export default useClickOutside;
export { useClickOutside };
