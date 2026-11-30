import { Outlet } from 'react-router';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 justify-start items-center">
        <Outlet />
      </main>
    </div>
  );
}
