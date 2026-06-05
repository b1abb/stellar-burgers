import { FC, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Preloader, OrderInfoUI } from '@ui';
import { TIngredient } from '@utils-types';
import { useDispatch, useSelector } from '../../services/store';
import { selectIngredients } from '../../services/slices/ingredientsSlice';
import { selectFeedOrderByNumber } from '../../services/slices/feedSlice';
import { selectProfileOrderByNumber } from '../../services/slices/profileOrdersSlice';
import {
  fetchOrderByNumber,
  selectOrderInfo,
  selectOrderInfoError,
  selectOrderInfoLoading
} from '../../services/slices/orderInfoSlice';

export const OrderInfo: FC = () => {
  const dispatch = useDispatch();
  const { number } = useParams();
  const orderNumber = Number(number);
  const ingredients: TIngredient[] = useSelector(selectIngredients);
  const orderFromFeed = useSelector((state) =>
    selectFeedOrderByNumber(state, orderNumber)
  );
  const orderFromProfile = useSelector((state) =>
    selectProfileOrderByNumber(state, orderNumber)
  );
  const orderFromRequest = useSelector(selectOrderInfo);
  const isLoading = useSelector(selectOrderInfoLoading);
  const error = useSelector(selectOrderInfoError);
  const orderData =
    orderFromFeed ||
    orderFromProfile ||
    (orderFromRequest?.number === orderNumber ? orderFromRequest : null);

  useEffect(() => {
    if (!orderData && orderNumber) {
      const request = dispatch(fetchOrderByNumber(orderNumber));

      return () => {
        request.abort();
      };
    }
  }, [dispatch, orderData, orderNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = {
      [key: string]: TIngredient & { count: number };
    };

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total
    };
  }, [orderData, ingredients]);

  if (isLoading && !orderData) {
    return <Preloader />;
  }

  if (error) {
    return <p className='text text_type_main-medium'>{error}</p>;
  }

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
