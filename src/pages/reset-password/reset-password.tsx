import { FC, SyntheticEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ResetPasswordUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  resetPassword,
  selectPasswordError,
  selectPasswordRequest
} from '../../services/slices/authSlice';
import { routes } from '../../utils/routes';
import { isValidPassword } from '../../utils/validation';

export const ResetPassword: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [formError, setFormError] = useState('');
  const passwordError = useSelector(selectPasswordError);
  const passwordRequest = useSelector(selectPasswordRequest);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');

    if (passwordRequest) {
      return;
    }

    if (!password || !token) {
      setFormError('Введите новый пароль и код из письма');
      return;
    }

    if (!isValidPassword(password)) {
      setFormError('Пароль должен быть не короче 6 символов');
      return;
    }

    const result = await dispatch(resetPassword({ password, token }));

    if (resetPassword.fulfilled.match(result)) {
      navigate(routes.login);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('resetPassword')) {
      navigate(routes.forgotPassword, { replace: true });
    }
  }, [navigate]);

  return (
    <ResetPasswordUI
      errorText={formError || passwordError || ''}
      password={password}
      token={token}
      setPassword={setPassword}
      setToken={setToken}
      handleSubmit={handleSubmit}
    />
  );
};
