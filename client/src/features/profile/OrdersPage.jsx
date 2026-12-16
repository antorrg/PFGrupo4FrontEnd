import { useEffect, useState } from "react";
import { CheckCircleIcon, XCircleIcon, ClockIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../auth/context/AuthContext";
import { fetchUserOrders } from "./services/profileService";
import { showError } from "../../shared/utils/notifications";
import { getErrorMessage } from "../../shared/api/apiClient";

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState({});

  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    const loadOrders = async () => {
      try {
        const data = await fetchUserOrders(user.id, 0, 100);
        if (active) setOrders(data);
      } catch (error) {
        if (active) showError(getErrorMessage(error, "No se pudieron cargar tus pedidos"));
      }
    };
    loadOrders();
    return () => {
      active = false;
    };
  }, [user?.id]);

  return (
    <>
      {orders.ordersData && (
        <div className="w-full my-6">
          <div className="max-w-[42rem] mx-auto px-6 text-left lg:max-w-[56rem]">
            <h1 className="text-2xl md:text-3xl font-bold">Historial de Órdenes</h1>
            <p className="mt-3 text-gray-500">
              Consulta la información del estado de tus pedidos, con precio, cantidad y valor total.
            </p>
          </div>
          <div className="w-full mt-16">
            <div className="max-w-[42rem] mx-auto sm:px-4 flex flex-col gap-8 lg:max-w-[56rem]">
              {orders.ordersData.map((order) => {
                const fechaTransaccion = order.createdAt?.slice(0, 10) || "";
                return (
                  <div
                    key={order.id}
                    className="text-sm sm:border sm:rounded-lg dark:bg-secondary dark:border-none sm:text-base overflow-hidden"
                  >
                    <div className="w-full p-6 dark:bg-[#0B0120] bg-secondary text-white">
                      <dl className="flex justify-between">
                        <div>
                          <dt className="font-medium">Número de orden</dt>
                          <dd className="dark:text-gray-500 mt-1">#{order.id}</dd>
                        </div>
                        <div className="sm:text-end">
                          <dt className="font-medium">Costo Total</dt>
                          <dd className="font-medium mt-1">
                            ${order.totalCost}
                            <span> {order.items?.[0]?.currencyId || ""}</span>
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <ul>
                      {order.items?.map((item) => (
                        <li
                          key={item.id || item.name}
                          className="px-6 pt-6 border-b sm:pb-6 sm:border-none border-primary"
                        >
                          <div className="flex items-center sm:items-start">
                            <div className="w-20 h-20 sm:w-40 sm:h-40">
                              <img
                                src={item.image}
                                className="w-full h-full object-cover rounded-lg"
                                alt={item.name}
                              />
                            </div>
                            <div className="flex-1 ml-6">
                              <div className="font-medium">
                                <div className="sm:flex justify-between items-center">
                                  <h5>
                                    {item.name}
                                    <span>{` x ${item.quantity} Und`}</span>
                                  </h5>
                                  <p className="mt-2 sm:m-0">
                                    ${item.unitPrice * item.quantity}
                                    <span> {item.currencyId}</span>
                                  </p>
                                </div>
                                <div className="sm:flex justify-between items-center text-gray-500 dark:text-gray-400 font-light">
                                  <h6>valor unitario</h6>
                                  <p>
                                    {item.unitPrice}
                                    <span> {item.currencyId}</span>
                                  </p>
                                </div>
                              </div>
                              <p className="text-gray-500 mt-2 dark:text-white hidden sm:flex h-[150px] sm:overflow-auto">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center p-6 pt-4 sm:pt-0 border-b sm:border-none border-primary">
                      {order.status === "approved" ? (
                        <>
                          <CheckCircleIcon className="w-5 h-5 text-green-500" />
                          <span className="text-green-500 ml-1">Transacción Aprobada</span>
                        </>
                      ) : order.status === "rejected" ? (
                        <>
                          <XCircleIcon className="w-5 h-5 text-red-500" />
                          <span className="text-red-500 ml-1">Transacción Denegada</span>
                        </>
                      ) : (
                        <>
                          <ClockIcon className="w-5 h-5 text-yellow-500" />
                          <span className="ml-1">Transacción Pendiente</span>
                        </>
                      )}
                      <p className="ml-2 font-medium text-gray-500 dark:text-white">
                        <time dateTime={fechaTransaccion}>{fechaTransaccion}</time>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrdersPage;
