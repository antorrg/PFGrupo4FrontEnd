import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { Spinner } from "@nextui-org/react";
import ConsoleLogos from "../../../shared/components/ConsoleLogos/ConsoleLogos";
import { AddToCartIcon, RemoveFromCartIcon } from "../../../shared/components/icons/CartIcons";
import { CartContext } from "../../cart/context/CartContext";
import { showSuccess, showError } from "../../../shared/utils/notifications";
import GameCardSkeleton from "./GameCardSkeleton";

const GameCard = ({ game }) => {
  const { id, Platforms, name, image, price, physicalGame } = game;
  const { cart, addToCart, removeFromCart } = useContext(CartContext);
  const isProductInCart = cart.some((item) => item.id === id);

  const [flagCard, setFlagCard] = useState(false);
  const [imagenCargada, setImagenCargada] = useState(false);

  useEffect(() => {
    const timeOutCard = setTimeout(() => {
      setFlagCard(true);
    }, 300);
    return () => clearTimeout(timeOutCard);
  }, []);

  useEffect(() => {
    setImagenCargada(false);
    const imagen = new Image();
    imagen.src = image;
    imagen.onload = () => setImagenCargada(true);
    imagen.onerror = () => setImagenCargada(true);
  }, [image]);

  if (!flagCard) {
    return <GameCardSkeleton />;
  }

  return (
    <div className="shadow-xl w-full h-[150px] sm:w-[220px] sm:h-[400px] bg-secondary text-white flex flex-row sm:flex-col">
      {imagenCargada ? (
        <Link to={`/detail/${id}`} className="w-[140px] h-full sm:w-full sm:h-[65%]">
          <img
            className="w-full h-full object-cover duration-300 hover:brightness-75"
            src={image}
            alt={name}
          />
        </Link>
      ) : (
        <div className="w-[100px] h-full sm:w-full sm:h-[65%] flex items-center justify-center">
          <Spinner color="secondary" size="lg" />
        </div>
      )}
      <div className="text-left p-2 w-full sm:h-[35%] flex flex-col justify-evenly">
        <ConsoleLogos Platforms={Platforms} />
        <Link to={`/detail/${id}`}>
          <h3 className="text-sm font-bold hover:text-accent">{name}</h3>
        </Link>
        <h3 className="text-accent">{physicalGame ? "FÍSICO" : "DIGITAL"}</h3>
        <div className="flex w-full justify-between">
          <h4 className="text-2xl font-extrabold w-min">${price}</h4>
          <button
            type="button"
            onClick={() => {
              if (isProductInCart) {
                removeFromCart(game);
                showError(`El Videojuego ${name} se ha eliminado del carrito`);
              } else {
                addToCart(game);
                showSuccess(`El Videojuego ${name} se ha agregado al carrito`);
              }
            }}
          >
            {isProductInCart ? <RemoveFromCartIcon /> : <AddToCartIcon />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
