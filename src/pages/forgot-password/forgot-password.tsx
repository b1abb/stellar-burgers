import { FC, useState, SyntheticEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { ForgotPasswordUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  forgotPassword,
  selectPasswordError,
  selectPasswordRequest
} from '../../services/slices/authSlice';
import { routes } from '../../utils/routes';
import { isValidEmail } from '../../utils/validation';

export const ForgotPassword: FC = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const passwordError = useSelector(selectPasswordError);
  const passwordRequest = useSelector(selectPasswordRequest);

  const navigate = useNavigate();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');

    if (passwordRequest) {
      return;
    }

    if (!email) {
      setFormError('Введите e-mail');
      return;
    }

    if (!isValidEmail(email)) {
      setFormError('Проверьте e-mail');
      return;
    }

    const result = await dispatch(forgotPassword({ email: email.trim() }));

    if (forgotPassword.fulfilled.match(result)) {
      navigate(routes.resetPassword, { replace: true });
    }
  };

  return (
    <ForgotPasswordUI
      errorText={formError || passwordError || ''}
      email={email}
      setEmail={setEmail}
      handleSubmit={handleSubmit}
    />
  );
};
