import { useState, useEffect } from 'react';

export function useNetwork() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSlowNetwork, setIsSlowNetwork] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check Network Information API for slow connections
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const checkConnectionSpeed = () => {
      if (connection) {
        // effectiveType can be 'slow-2g', '2g', '3g', or '4g'
        if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
          setIsSlowNetwork(true);
        } else {
          setIsSlowNetwork(false);
        }
      }
    };

    if (connection) {
      checkConnectionSpeed();
      connection.addEventListener('change', checkConnectionSpeed);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (connection) {
        connection.removeEventListener('change', checkConnectionSpeed);
      }
    };
  }, []);

  return { isOnline, isSlowNetwork };
}
