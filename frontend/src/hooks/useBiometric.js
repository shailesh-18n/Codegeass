export function useBiometric() {
  async function authenticate() {
    return new Promise((resolve) => {
      // Simulate biometric delay
      setTimeout(() => {
        // Since we can't easily test WebAuthn locally without setup,
        // we simulate a successful biometric auth for the hackathon.
        resolve({ success: true, method: 'simulated_fingerprint' });
      }, 1500);
    });
  }

  return { authenticate };
}
