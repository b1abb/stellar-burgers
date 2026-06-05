import React, { FC } from 'react';
import clsx from 'clsx';
import { NavLink, useLocation } from 'react-router-dom';
import styles from './app-header.module.css';
import { TAppHeaderUIProps } from './type';
import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon
} from '@zlden/react-developer-burger-ui-components';
import { routePrefixes, routes } from '../../../utils/routes';

export const AppHeaderUI: FC<TAppHeaderUIProps> = ({ userName }) => {
  const { pathname } = useLocation();
  const isConstructorActive =
    pathname === routes.constructor ||
    pathname.startsWith(routePrefixes.ingredients);
  const isFeedActive = pathname.startsWith(routePrefixes.feed);
  const isProfileActive = pathname.startsWith(routePrefixes.profile);

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <NavLink
            to={routes.constructor}
            className={clsx(
              styles.link,
              'text text_type_main-default mr-10',
              isConstructorActive && styles.link_active
            )}
          >
            <BurgerIcon type={isConstructorActive ? 'primary' : 'secondary'} />
            <span className='ml-2'>Конструктор</span>
          </NavLink>
          <NavLink
            to={routes.feed}
            className={clsx(
              styles.link,
              'text text_type_main-default',
              isFeedActive && styles.link_active
            )}
          >
            <ListIcon type={isFeedActive ? 'primary' : 'secondary'} />
            <span className='ml-2'>Лента заказов</span>
          </NavLink>
        </div>
        <NavLink to={routes.constructor} className={styles.logo}>
          <Logo className='' />
        </NavLink>
        <NavLink
          to={routes.profile}
          className={clsx(
            styles.link,
            styles.link_position_last,
            'text text_type_main-default',
            isProfileActive && styles.link_active
          )}
        >
          <ProfileIcon type={isProfileActive ? 'primary' : 'secondary'} />
          <span className='ml-2'>{userName || 'Личный кабинет'}</span>
        </NavLink>
      </nav>
    </header>
  );
};
