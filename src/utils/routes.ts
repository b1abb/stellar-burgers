export const routes = {
  constructor: '/',
  feed: '/feed',
  feedOrder: '/feed/:number',
  ingredient: '/ingredients/:id',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  profile: '/profile',
  profileOrders: '/profile/orders',
  profileOrder: '/profile/orders/:number',
  notFound: '*'
} as const;

export const routePaths = {
  feed: 'feed',
  feedOrder: 'feed/:number',
  ingredient: 'ingredients/:id',
  login: 'login',
  register: 'register',
  forgotPassword: 'forgot-password',
  resetPassword: 'reset-password',
  profile: 'profile',
  profileOrders: 'profile/orders',
  profileOrder: 'profile/orders/:number',
  notFound: '*'
} as const;

export const routePrefixes = {
  ingredients: '/ingredients',
  feed: routes.feed,
  profile: routes.profile,
  profileOrders: routes.profileOrders
} as const;

export const getIngredientRoute = (id: string) =>
  `${routePrefixes.ingredients}/${id}`;
