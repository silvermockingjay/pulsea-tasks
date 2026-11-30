import type { Client } from '../../utils/data';
import type { Dispatch, SetStateAction } from 'react';

interface ClientListProps {
  clients: Client[];
  onClick: Dispatch<SetStateAction<number | null>>;
}

export function ClientList({ clients, onClick }: ClientListProps) {
  if (clients.length) {
    return (
      <table className="w-full cursor-pointer border-separate border-spacing-0 font-sans text-base text-black font-medium">
        {clients.map((client) => (
          <tr key={client.id} onClick={() => onClick(client.id)}>
            <td className="p-2 rounded-xl hover:bg-emerald-50 hover:ring-1 hover:ring-emerald-800">
              {client.name}
            </td>
          </tr>
        ))}
      </table>
    );
  }
  return <p className="w-full font-sans text-base text-zinc-500 text-center">Клиент не найден</p>;
}
