import { create } from 'zustand';
import { clients, plans, type Client } from '../utils/data';
import { formatDate } from '../utils/formatDate';

interface sellNewPlanProps {
  id: number;
  planId: number;
}

interface ClientsStore {
  clients: Client[];
  updateVisits: (id: number) => void;
  sellNewPlan: ({ id, planId }: sellNewPlanProps) => void;
}

export const useClients = create<ClientsStore>((set) => ({
  clients: clients,
  updateVisits: (id) => {
    const formattedDate = formatDate({ date: new Date(), flag: 'store' });
    set((state) => ({
      clients: state.clients.map((client) => {
        if (
          client.id === id &&
          (client.membership?.visitsLeft || client.membership?.visitsLeft === null)
        ) {
          return {
            ...client,
            membership: {
              planId: client.membership.planId,
              endDate: client.membership.endDate,
              visitsLeft:
                client.membership.visitsLeft === null ? null : client.membership.visitsLeft - 1,
            },
            visits: [...client.visits, formattedDate],
          };
        }
        return client;
      }),
    }));
  },
  sellNewPlan: ({ id, planId }) => {
    const plan = plans.find((plan) => plan.id === planId);
    if (!plan) return;
    const endDate = new Date(new Date().getTime() + plan.days * 24 * 60 * 60 * 1000);
    const endDateFormatted = formatDate({ date: endDate, flag: 'store' });
    console.log(endDateFormatted);
    set((state) => ({
      clients: state.clients.map((client) => {
        if (client.id === id) {
          return {
            ...client,
            membership: {
              planId: planId,
              endDate: endDateFormatted,
              visitsLeft: plan.visits,
            },
          };
        }
        return client;
      }),
    }));
  },
}));
