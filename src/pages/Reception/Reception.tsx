import { useNavigate } from 'react-router';
import { ClientList } from '../../components/ClientList/ClientList';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { clients } from '../../utils/data';
import { useState } from 'react';

export function Reception() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const searchResults = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      client.phone.replace(/[+\s\-()]/g, '').includes(query.replace(/[+\s\-()]/g, ''))
  );
  return (
    <div className=" w-full md:w-3/5 lg:w-2/5 p-4 flex flex-col gap-4">
      <h1 className="font-sans text-black text-medium text-xl text-center">Клиенты</h1>
      <SearchBar
        placeholderTxt="Поиск по имени или номеру телефона"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ClientList clients={searchResults} onClick={(id) => navigate(`client/${id}`)} />
    </div>
  );
}
