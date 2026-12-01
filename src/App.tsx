import { Outlet } from 'react-router';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <main className="flex-1 w-full flex justify-center py-4">
        <Outlet />
      </main>
    </div>
  );
}
