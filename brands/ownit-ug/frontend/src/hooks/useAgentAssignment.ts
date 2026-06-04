import { useState, useEffect } from 'react';

export const useAgentAssignment = (leadId: string | undefined) => {
  const [agentInfo, setAgentInfo] = useState<{ name?: string; phone?: string; whatsapp?: string }>({});
  const [status, setStatus] = useState<'idle' | 'assigned' | 'error'>('idle');
  useEffect(() => {
    if (!leadId) return;
    // TODO: Replace with WebSocket subscription to /leads/${leadId}/assignment
    const timer = setTimeout(() => {
      setAgentInfo({ name: "Jane Mukasa", phone: "+256700000000", whatsapp: "+256700000000" });
      setStatus('assigned');
    }, 2000);
    return () => clearTimeout(timer);
  }, [leadId]);
  return { agentInfo, status };
};
