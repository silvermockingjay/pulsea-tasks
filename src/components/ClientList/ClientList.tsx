import type { Client } from '../../utils/data';

interface ClientListProps {
  clients: Client[];
  onClick: (id: number) => void;
}

export function ClientList({ clients, onClick }: ClientListProps) {
  if (clients.length) {
    return (
      <table className="w-full border-separate border-spacing-0 font-sans text-base text-black font-medium">
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} onClick={() => onClick(client.id)} className="cursor-pointer">
              <td className="p-2 rounded-xl hover:bg-emerald-50 hover:ring-1 hover:ring-emerald-800">
                {client.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return <p className="w-full font-sans text-base text-zinc-500 text-center">Клиент не найден</p>;
}
