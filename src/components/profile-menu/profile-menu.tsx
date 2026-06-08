import { FC } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProfileMenuUI } from '@ui';
import { useDispatch } from '../../services/store';
import { logoutUser } from '../../services/slices/authSlice';
import { clearProfileOrders } from '../../services/slices/profileOrdersSlice';
import { routes } from '../../utils/routes';

export const ProfileMenu: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    dispatch(logoutUser()).then((result) => {
      if (logoutUser.fulfilled.match(result)) {
        dispatch(clearProfileOrders());
        navigate(routes.login, { replace: true });
      }
    });
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};
