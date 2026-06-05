import { ProfileUI } from '@ui-pages';
import { FC, SyntheticEvent, useEffect, useState } from 'react';
import type { TRegisterData } from '@api';
import type { TProfileField } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  selectUpdateUserError,
  selectUpdateUserRequest,
  selectUser,
  updateUser
} from '../../services/slices/authSlice';
import { isValidEmail, isValidPassword } from '../../utils/validation';

const PASSWORD_PLACEHOLDER = '******';

export const Profile: FC = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const updateUserError = useSelector(selectUpdateUserError);
  const updateUserRequest = useSelector(selectUpdateUserRequest);

  const [formValue, setFormValue] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });
  const [activeField, setActiveField] = useState<TProfileField | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setFormValue((prevState) => ({
      ...prevState,
      name: user?.name || '',
      email: user?.email || ''
    }));
  }, [user]);

  const isFormChanged = activeField !== null;

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setFormError('');

    if (updateUserRequest) {
      return;
    }

    if (!formValue.name.trim() || !formValue.email.trim()) {
      setFormError('Заполните имя и e-mail');
      return;
    }

    if (!isValidEmail(formValue.email)) {
      setFormError('Проверьте e-mail');
      return;
    }

    if (activeField === 'password' && !isValidPassword(formValue.password)) {
      setFormError('Пароль должен быть не короче 6 символов');
      return;
    }

    const userData: Partial<TRegisterData> = {
      name: formValue.name.trim(),
      email: formValue.email.trim()
    };

    if (activeField === 'password' && formValue.password) {
      userData.password = formValue.password;
    }

    const result = await dispatch(updateUser(userData));

    if (updateUser.fulfilled.match(result)) {
      setFormValue((prevState) => ({
        ...prevState,
        password: ''
      }));
      setActiveField(null);
    }
  };

  const handleCancel = () => {
    setFormValue({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    });
    setActiveField(null);
    setFormError('');
  };

  const handleEditField = (field: TProfileField) => {
    setActiveField(field);

    if (field === 'password') {
      setFormValue((prevState) => ({
        ...prevState,
        password: ''
      }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const nextValue =
      name === 'password' && value.startsWith(PASSWORD_PLACEHOLDER)
        ? value.slice(PASSWORD_PLACEHOLDER.length)
        : value;

    setFormValue((prevState) => ({
      ...prevState,
      [name]: nextValue
    }));
  };

  useEffect(() => {
    if (activeField === 'password') {
      setFormValue((prevState) => ({
        ...prevState,
        password: ''
      }));
    } else {
      setFormValue((prevState) => ({
        ...prevState,
        password: PASSWORD_PLACEHOLDER
      }));
    }
  }, [activeField]);

  return (
    <ProfileUI
      formValue={formValue}
      activeField={activeField}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleEditField={handleEditField}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
      updateUserError={formError || updateUserError || undefined}
    />
  );
};
