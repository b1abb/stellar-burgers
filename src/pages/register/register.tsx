import { FC, SyntheticEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  registerUser,
  selectRegisterError,
  selectRegisterRequest
} from '../../services/slices/authSlice';
import { routes } from '../../utils/routes';
import { isValidEmail, isValidPassword } from '../../utils/validation';

export const Register: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const registerError = useSelector(selectRegisterError);
  const registerRequest = useSelector(selectRegisterRequest);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');

    if (registerRequest) {
      return;
    }

    if (!userName || !email || !password) {
      setFormError('Заполните все поля');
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

    const result = await dispatch(
      registerUser({ name: userName.trim(), email: email.trim(), password })
    );

    if (registerUser.fulfilled.match(result)) {
      navigate(routes.constructor, { replace: true });
    }
  };

  return (
    <RegisterUI
      errorText={formError || registerError || ''}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};
