import { FC, SyntheticEvent, useState } from 'react';
import { Location, useLocation, useNavigate } from 'react-router-dom';
import { LoginUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  loginUser,
  selectLoginError,
  selectLoginRequest
} from '../../services/slices/authSlice';
import { routes } from '../../utils/routes';
import { isValidEmail, isValidPassword } from '../../utils/validation';

type TLocationState = {
  from?: Location;
};

export const Login: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const loginError = useSelector(selectLoginError);
  const loginRequest = useSelector(selectLoginRequest);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');

    if (loginRequest) {
      return;
    }

    if (!email || !password) {
      setFormError('Заполните e-mail и пароль');
      return;
    }

    if (!isValidEmail(email)) {
      setFormError('Проверьте e-mail');
      return;
    }

    if (!isValidPassword(password)) {
      setFormError('Пароль должен быть не короче 6 символов');
      return;
    }

    const result = await dispatch(loginUser({ email: email.trim(), password }));

    if (loginUser.fulfilled.match(result)) {
      const state = location.state as TLocationState;
      const from = state?.from?.pathname || routes.constructor;
      navigate(from, { replace: true });
    }
  };

  return (
    <LoginUI
      errorText={formError || loginError || ''}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
