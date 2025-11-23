import { RouterProvider } from '@tanstack/react-router';
import { router } from './routeTree.gen.js';

export default function App() {
  return <RouterProvider router={router} />;
}





