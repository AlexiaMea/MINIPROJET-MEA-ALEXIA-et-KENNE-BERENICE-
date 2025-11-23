

import {
  createRouter,
  createRootRoute,
  createRoute,
} from '@tanstack/react-router';

import RootLayout from './__root.jsx';
import IndexRoute from './index.jsx';
import PrimesRoute from '../pages/primes.jsx';        
import NotFoundPage from '../pages/NotFoundPage.jsx';


const rootRoute = createRootRoute({
  component: RootLayout,
});


const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexRoute,
});

const primesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/primes',
  component: PrimesRoute,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '*',
  component: NotFoundPage,
});


const routeTree = rootRoute.addChildren([
  indexRoute,
  primesRoute,
  notFoundRoute,
]);


export const router = createRouter({
  routeTree,
});