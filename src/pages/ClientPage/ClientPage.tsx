import { useParams } from 'react-router';
import { useClients } from '../../store/clients';
import { ClientCard } from '../../components/ClientCard/ClientCard';
import { checkStatus } from '../../utils/checkStatus';
import { useState } from 'react';
import { Plans } from '../../components/Plans/Plans';
import { plans } from '../../utils/data';
import { Button } from '../../components/Button/Button';
import { VisitHistory } from '../../components/VisitHistory/VisitsHistory';

export function ClientPage() {
  const { id } = useParams();
  const clients = useClients((state) => state.clients);
  const update = useClients((state) => state.updateVisits);
  const sell = useClients((state) => state.sellNewPlan);
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const client = clients.find((client) => client.id === Number(id));
  if (!client) {
    return <p>Клиент не найден</p>;
  }
  const sellPlan = () => {
    if (!selectedPlan) return;
    sell({ id: client.id, planId: selectedPlan });
    setSelectedPlan(null);
  };
  const status = checkStatus(client);
  const isActive = status === 'Активен';
  return (
    <div className="w-full md:w-3/5 lg:w-2/5 flex flex-col gap-4 p-4">
      <div className="w-full flex flex-col">
        <ClientCard client={client} />
        <div className="py-2 px-4 w-full flex md:flex-row flex-col justify-center md:justify-end items-center gap-4">
          {!isActive && (
            <p className="font-sans text-base text-zinc-500">Нет активного абонемента</p>
          )}
          <Button isDisabled={!isActive} onClick={() => update(client.id)}>
            Отметить посещение
          </Button>
        </div>
      </div>
      {!isActive && (
        <div>
          <Plans
            plans={plans}
            selectedPlanId={selectedPlan}
            onChange={(e) => setSelectedPlan(Number(e.target.value))}
          />
          <div className="py-2 px-4 w-full flex flex-row justify-center md:justify-end items-center gap-4">
            <Button isDisabled={selectedPlan === null} onClick={sellPlan}>
              Продать
            </Button>
          </div>
        </div>
      )}
      <VisitHistory visits={client.visits} />
    </div>
  );
}
