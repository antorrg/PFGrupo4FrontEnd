import { useContext, useEffect, useState } from "react";
import { Button } from "@nextui-org/react";
import Swal from "sweetalert2";
import { RemoveFromCartIcon } from "../../shared/components/icons/CartIcons";
import { showError } from "../../shared/utils/notifications";
import { getErrorMessage } from "../../shared/api/apiClient";
import { useAuth } from "../auth/context/AuthContext";
import { fetchGamesByIds } from "../games/services/gamesService";
import { CartContext } from "./context/CartContext";
import CartItem from "./components/CartItem";
import MercadoPagoWallet from "./components/MercadoPagoWallet";

const CartPage = () => {
  const { user, isAuthenticated } = useAuth();
  const { cart, removeItem, addToCart, removeIdCart, clearCart } = useContext(CartContext);
  const [cartData, setCartData] = useState([]);
  const [itemsPayment, setItemsPayment] = useState([]);

  const total = cartData.reduce((acc, el) => acc + Number(el.price) * el.quantity, 0);

  useEffect(() => {
    let active = true;
    const loadCartItems = async () => {
      if (!cart.length) {
        setCartData([]);
        setItemsPayment([]);
        return;
      }
      try {
        const ids = cart.map((item) => item.id);
        const games = await fetchGamesByIds(ids);
        if (!active) return;
        const merged = games.map((item) => ({
          ...item,
          quantity: cart.find((obj) => obj.id === item.id)?.quantity || 1,
        }));
        setCartData(merged);
      } catch (error) {
        if (active) showError(getErrorMessage(error, "No se pudieron cargar los productos"));
      }
    };

    loadCartItems();
    return () => {
      active = false;
    };
  }, [cart]);

  const resetCheckout = () => setItemsPayment([]);

  const checkoutHandler = () => {
    if (!isAuthenticated || !user) {
      Swal.fire({
        icon: "error",
        title: "Debes iniciar sesión para comprar",
        confirmButtonText: "Entendido",
      });
      return;
    }

    const auxItemsPayment = cartData.map((item) => ({
      id: item.id,
      title: item.name,
      unit_price: Math.round(item.price),
      quantity: item.quantity,
      currency_id: "USD",
      picture_url: item.image,
    }));
    setItemsPayment(auxItemsPayment);
  };

  return (
    <div className="flex-1 w-full h-full flex">
      <div className="pt-8 pb-8 px-4 max-w-[42rem] w-full lg:max-w-[80rem] lg:px-8 my-0 mx-auto flex flex-col">
        {!cartData.length ? (
          <h1 className="text-3xl font-bold">Carrito de Compra Vacío</h1>
        ) : (
          <div className="items-center flex justify-between flex-row">
            <h1 className="text-3xl font-bold">Carrito de Compra</h1>
            <button
              type="button"
              className="w-fit rounded-xl bg-secondary p-1"
              onClick={() => clearCart(resetCheckout)}
            >
              <RemoveFromCartIcon />
            </button>
          </div>
        )}

        <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 flex-1 h-full justify-between flex flex-col">
          <section className="col-span-7 lg:dark:bg-[#2b0c72] lg:p-8 lg:rounded-xl">
            <ul className="border-b dark:border-none">
              {cartData.map((game) => (
                <CartItem
                  key={game.id}
                  addToCart={() => addToCart(game, resetCheckout)}
                  removeItem={() => removeItem(game.id, resetCheckout)}
                  removeIdCart={() => removeIdCart(game.id, resetCheckout)}
                  {...game}
                />
              ))}
            </ul>
          </section>

          <section className="p-3 mb-4 mt-8 w-full h-fit lg:col-span-5 lg:p-0 lg:mt-0">
            <div className="text-black dark:text-white flex flex-col p-4 shadow-xl dark:bg-secondary justify-between items-center lg:p-6 gap-4 rounded-xl">
              <div className="flex justify-between w-full">
                <h1 className="font-medium">Total</h1>
                <h1 className="font-medium">${total.toFixed(2)}</h1>
              </div>
              <Button
                radius="sm"
                className="text-white py-6 w-full bg-secondary dark:bg-primary"
                onClick={checkoutHandler}
                isDisabled={!cartData.length}
              >
                <p className="text-base">Comprar</p>
              </Button>
              <div className="w-full">
                {itemsPayment.length > 0 && user && (
                  <MercadoPagoWallet
                    userID={user.id}
                    userEmail={user.email}
                    arrayItems={itemsPayment}
                  />
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
