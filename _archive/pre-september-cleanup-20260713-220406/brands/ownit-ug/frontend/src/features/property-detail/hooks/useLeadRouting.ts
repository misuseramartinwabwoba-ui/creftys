import { useMutation } from '@tanstack/react-query';

const routeLead = async (propertyId: string) => {
  // Replace with real routing later
  return {
    agent: {
      name: "Jane Mukasa",
      phone: "0700000000",
      whatsapp: "0700000000",
      rating: 4.9,
      sales: 42,
      responseTime: "14 min"
    }
  };
};

export const useLeadRouting = () => {
  return useMutation({
    mutationFn: (propertyId: string) => routeLead(propertyId),
    onError: () => ({
      agent: {
        name: "OwnIt Support Team",
        phone: "+256312123456",
        whatsapp: "+256312123456",
        rating: 5,
        sales: 1200,
        responseTime: "5 min"
      }
    })
  });
};
