import { FC } from 'react';
import {
  createBrowserRouter,
  useLocation,
  useNavigate,
  useParams
} from 'react-router-dom';
import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword
} from '@pages';
import {
  IngredientDetails,
  Modal,
  OrderInfo,
  ProtectedRoute
} from '@components';
import App from '../components/app/app';
import styles from '../components/app/app.module.css';
import { routePaths, routes } from '../utils/routes';
import type { Location } from 'react-router-dom';

type TModalState = {
  background?: Location;
};

type TModalRouteProps = {
  onClose: () => void;
};

const formatOrderNumber = (number?: string) =>
  `#${String(number || '').padStart(6, '0')}`;

const hasBackground = (state: unknown): state is TModalState =>
  Boolean((state as TModalState | null)?.background);

const IngredientDetailsPage: FC = () => (
  <main className={styles.detailPageWrap}>
    <h1 className={`${styles.detailHeader} text text_type_main-large`}>
      Детали ингредиента
    </h1>
    <IngredientDetails />
  </main>
);

const OrderInfoPage: FC = () => {
  const { number } = useParams();

  return (
    <main className={styles.detailPageWrap}>
      <h2 className={`${styles.detailHeader} text text_type_digits-default`}>
        {formatOrderNumber(number)}
      </h2>
      <OrderInfo />
    </main>
  );
};

const IngredientDetailsModal: FC<TModalRouteProps> = ({ onClose }) => (
  <Modal title='Детали ингредиента' onClose={onClose}>
    <IngredientDetails />
  </Modal>
);

const OrderInfoModal: FC<TModalRouteProps> = ({ onClose }) => {
  const { number } = useParams();

  return (
    <Modal title={formatOrderNumber(number)} onClose={onClose}>
      <OrderInfo />
    </Modal>
  );
};

const IngredientRoute: FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!hasBackground(location.state)) {
    return <IngredientDetailsPage />;
  }

  return (
    <>
      <ConstructorPage />
      <IngredientDetailsModal onClose={() => navigate(-1)} />
    </>
  );
};

const FeedOrderRoute: FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!hasBackground(location.state)) {
    return <OrderInfoPage />;
  }

  return (
    <>
      <Feed />
      <OrderInfoModal onClose={() => navigate(-1)} />
    </>
  );
};

const ProfileOrderRoute: FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!hasBackground(location.state)) {
    return <OrderInfoPage />;
  }

  return (
    <>
      <ProfileOrders />
      <OrderInfoModal onClose={() => navigate(-1)} />
    </>
  );
};

export const router = createBrowserRouter([
  {
    path: routes.constructor,
    element: <App />,
    children: [
      {
        index: true,
        element: <ConstructorPage />
      },
      {
        path: routePaths.feed,
        element: <Feed />
      },
      {
        path: routePaths.feedOrder,
        element: <FeedOrderRoute />
      },
      {
        path: routePaths.ingredient,
        element: <IngredientRoute />
      },
      {
        path: routePaths.login,
        element: (
          <ProtectedRoute onlyUnAuth>
            <Login />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.register,
        element: (
          <ProtectedRoute onlyUnAuth>
            <Register />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.forgotPassword,
        element: (
          <ProtectedRoute onlyUnAuth>
            <ForgotPassword />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.resetPassword,
        element: (
          <ProtectedRoute onlyUnAuth>
            <ResetPassword />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.profile,
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.profileOrders,
        element: (
          <ProtectedRoute>
            <ProfileOrders />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.profileOrder,
        element: (
          <ProtectedRoute>
            <ProfileOrderRoute />
          </ProtectedRoute>
        )
      },
      {
        path: routePaths.notFound,
        element: <NotFound404 />
      }
    ]
  }
]);
