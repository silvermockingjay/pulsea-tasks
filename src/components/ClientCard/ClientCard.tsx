import { checkStatus } from '../../utils/checkStatus';
import { plans, type Client } from '../../utils/data';
import { formatDate } from '../../utils/formatDate';
import { InfoContainer } from '../InfoContainer/InfoContainer';

interface ClientCardProps {
  client: Client;
}

export function ClientCard({ client }: ClientCardProps) {
  const PLACEHOLDER = '—';
  const status = checkStatus(client);
  let badgeColor = 'bg-amber-400';
  if (status === 'Активен') badgeColor = 'bg-emerald-400';
  else if (status === 'Истек') badgeColor = 'bg-zinc-400';

  const plan = client.membership
    ? (plans.find((plan) => plan.id === client.membership?.planId)?.title ?? PLACEHOLDER)
    : PLACEHOLDER;

  const endDate = client.membership
    ? formatDate({ date: new Date(client.membership.endDate), flag: 'user' })
    : PLACEHOLDER;

  const visits = client.membership ? (client.membership.visitsLeft ?? 'Безлимит') : PLACEHOLDER;
  return (
    <section className="flex flex-col w-full justify-start items-start p-4 gap-2">
      <div className="flex flex-col justify-start items-start gap-1 font-sans w-full">
        <div className="flex flex-row justify-between items-center w-full">
          <h1 className="text-2xl font-bold text-black">{client.name}</h1>
          <div
            className={`min-width-[113px] px-2 border border-transparent rounded-lg text-white ${badgeColor}`}
          >
            {status}
          </div>
        </div>
        <p className="text-zinc-500 text-base">{client.phone}</p>
      </div>
      <div className="flex flex-col w-full justify-start items-start gap-2">
        <InfoContainer title="Taриф" info={plan} />
        <InfoContainer title="Остаток занятий" info={visits} />
        <InfoContainer title="Истекает" info={endDate} />
      </div>
    </section>
  );
}
