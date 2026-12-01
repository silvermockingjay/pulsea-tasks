import { formatDate } from '../../utils/formatDate';

interface VisitHistoryProps {
  visits: string[];
}

export function VisitHistory({ visits }: VisitHistoryProps) {
  const sorted = [...visits].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  return (
    <section className="w-full flex flex-col justify-center items-center gap-4 font-sans text-black text-base p-4">
      <h2 className="text-lg font-medium">История посещений</h2>
      {sorted.length > 0 ? (
        <ul className="list-none">
          {sorted.map((visit, index) => {
            const key = visit.length - 1 - index;
            return (
              <li key={`visit-${key}`}>{formatDate({ date: new Date(visit), flag: 'user' })}</li>
            );
          })}
        </ul>
      ) : (
        <p className="w-full text-zinc-500 text-center">У клиента нет посещений</p>
      )}
    </section>
  );
}
