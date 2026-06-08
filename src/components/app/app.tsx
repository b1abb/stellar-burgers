import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import '../../index.css';
import styles from './app.module.css';

import { AppHeader } from '@components';
import { useDispatch } from '../../services/store';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';
import { checkUserAuth } from '../../services/slices/authSlice';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const ingredientsRequest = dispatch(fetchIngredients());
    dispatch(checkUserAuth());

    return () => {
      ingredientsRequest.abort();
    };
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <Outlet />
    </div>
  );
};

export default App;
