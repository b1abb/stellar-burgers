import { FC, RefObject, useRef } from 'react';

import { Button, Input } from '@zlden/react-developer-burger-ui-components';
import styles from './profile.module.css';
import commonStyles from '../common.module.css';

import { ProfileUIProps, TProfileField } from './type';
import { ProfileMenu } from '@components';

export const ProfileUI: FC<ProfileUIProps> = ({
  formValue,
  activeField,
  isFormChanged,
  updateUserError,
  handleSubmit,
  handleCancel,
  handleEditField,
  handleInputChange
}) => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const getInputIcon = (field: TProfileField) =>
    activeField === field ? 'CloseIcon' : 'EditIcon';

  const handleIconClick = (
    field: TProfileField,
    inputRef: RefObject<HTMLInputElement>
  ) => {
    if (activeField === field) {
      handleCancel();
      return;
    }

    handleEditField(field);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <main className={`${commonStyles.container}`}>
      <div className={`mt-30 mr-15 ${styles.menu}`}>
        <ProfileMenu />
      </div>
      <form
        className={`mt-30 ${styles.form} ${commonStyles.form}`}
        onSubmit={handleSubmit}
      >
        <>
          <div className='pb-6'>
            <Input
              type={'text'}
              placeholder={'Имя'}
              onChange={handleInputChange}
              value={formValue.name}
              name={'name'}
              error={false}
              errorText={''}
              size={'default'}
              icon={getInputIcon('name')}
              disabled={activeField !== 'name'}
              onIconClick={() => handleIconClick('name', nameRef)}
              ref={nameRef}
            />
          </div>
          <div className='pb-6'>
            <Input
              type={'email'}
              placeholder={'Логин'}
              onChange={handleInputChange}
              value={formValue.email}
              name={'email'}
              error={false}
              errorText={''}
              size={'default'}
              icon={getInputIcon('email')}
              disabled={activeField !== 'email'}
              onIconClick={() => handleIconClick('email', emailRef)}
              ref={emailRef}
            />
          </div>
          <div className='pb-6'>
            <Input
              type={'password'}
              placeholder={'Пароль'}
              onChange={handleInputChange}
              value={formValue.password}
              name={'password'}
              error={false}
              errorText={''}
              size={'default'}
              icon={getInputIcon('password')}
              disabled={activeField !== 'password'}
              onIconClick={() => handleIconClick('password', passwordRef)}
              ref={passwordRef}
            />
          </div>
          {isFormChanged && (
            <div className={styles.button}>
              <Button
                type='secondary'
                htmlType='button'
                size='medium'
                onClick={handleCancel}
              >
                Отменить
              </Button>
              <Button type='primary' size='medium' htmlType='submit'>
                Сохранить
              </Button>
            </div>
          )}
          {updateUserError && (
            <p
              className={`${commonStyles.error} pt-5 text text_type_main-default`}
            >
              {updateUserError}
            </p>
          )}
        </>
      </form>
    </main>
  );
};
