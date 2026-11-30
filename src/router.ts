import { createBrowserRouter } from 'react-router';
import { default as App } from './App.tsx';
import { Reception } from './pages/Reception/Reception.tsx';
import { ClientPage } from './pages/ClientPage/ClientPage.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Reception },
      { path: 'client/:id', Component: ClientPage },
    ],
  },
]);
