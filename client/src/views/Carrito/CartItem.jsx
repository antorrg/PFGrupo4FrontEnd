import { Button } from "@nextui-org/react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { XMarkIcon } from "@heroicons/react/24/outline";


const CartItem = ({
  physicalGame,
  image,
  price,
  name,
  quantity,
  addToCart,
  removeItem,
  removeIdCart,
}) => {
  const subTotal = quantity * price;

  return (
    <li className="p-6 flex border-t dark:bg-secondary mb-4 dark:border-none rounded-2xl shadow-xl">
      <div>
        <img
          className="h-24 w-24 rounded-md object-cover sm:w-48 sm:h-48"
          src={image}
          alt={name}
        />
      </div>
      <div className="flex-1 ml-4 flex flex-col justify-between">
        <div className="flex-1 flex flex-col h-full justify-between">
          <div className="flex justify-between">
            <div>
              <h3 className="font-medium text-sm lg:text-lg">{name}</h3>
              <div className="flex text-sm lg:text-base">
                <p className="text-accent">
                  {physicalGame ? "FISICO" : "DIGITAL"}
                </p>
                <p className="pl-4 ml-4 border-l">${price}</p>
              </div>
            </div>
            <button className="p-0 m-0 w-5 h-5" onClick={removeIdCart}>
              <XMarkIcon className="w-full h-full text-gray-500 hover:text-danger dark:text-white" />
            </button>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div>
                <Button
                  onClick={removeItem}
                  isIconOnly
                  size="sm"
                  color="primary"
                  variant="light"
                  className=""
                >
                  <FaMinus className="lg:w-4 h-4" />
                </Button>
                <Button
                  onClick={addToCart}
                  isIconOnly
                  size="sm"
                  color="primary"
                >
                  <FaPlus className="lg:w-4 h-4" />
                </Button>
              </div>
              <p className="ml-4 text-sm">Cantidad: {quantity}</p>
            </div>
            <h1 className="font-medium lg:text-base">${subTotal.toFixed(2)}</h1>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CartItem