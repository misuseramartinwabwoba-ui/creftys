export function useVerification() {
  const items = [
    { id: 1, title: 'Land Title / Agreement', status: 'PENDING' },
    { id: 2, title: 'Site Visit', status: 'PENDING' },
    { id: 3, title: 'Photo Proof', status: 'PENDING' },
    { id: 4, title: 'Owner / Agent ID', status: 'PENDING' },
  ];

  const submit = async () => {
    await fetch('/api/verification/request', { method: 'POST' });
  };

  return { items, submit };
}