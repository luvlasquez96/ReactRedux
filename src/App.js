import Cart from './components/Cart/Cart';
import Layout from './components/Layout/Layout';
import Products from './components/Shop/Products';
import { useSelector, useDispatch } from 'react-redux';
import { Fragment, useEffect } from 'react';
import { uiActions } from './store/ui-slice';
import Notification from './Notification(1)';
import { fetchCartData } from './store/cart-slice';

let isInitial = true;

function App() {
  const showCart = useSelector((state) => state.ui.cartVisible);
  const dispatch = useDispatch();
  const notification = useSelector(state => state.ui.notification);

  const cart = useSelector(state => state.cart);

  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch]);

  useEffect(() => {
    const sendCartData = async () => {
      dispatch(uiActions.showNotification({
        status: 'pending',
        title: 'Sending...',
        message: 'Sending cart data!'
      }));

      const response = await fetch('https://react-redux-f822c-default-rtdb.firebaseio.com/cart.json', {
      method: 'PUT',
      body: JSON.stringify(cart),
    });
    
    if (!response.ok) {
      throw new Error('Sending cart data failed.');
    }

     dispatch(uiActions.showNotification({
        status: 'success',
        title: 'Success!',
        message: 'Cart data sent successfully!'
      }));
  };

    if (isInitial) {
      isInitial = false;
      return;
    }

    if (cart.changed) {
      sendCartData().catch((error) => {
        dispatch(uiActions.showNotification({
          status: 'error',
          title: 'Error!',
          message: 'Sending cart data failed!'
        }));
      });
    }

  }, [cart, dispatch]);

  
  return (
    <Fragment>
    {notification && <Notification status={notification.status} title={notification.title} message={notification.message} />}
    <Layout>
      {showCart && <Cart />}
      <Products />
    </Layout>
    </Fragment>
  );
}

export default App;
