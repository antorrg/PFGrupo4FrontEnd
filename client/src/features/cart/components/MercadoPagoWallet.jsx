import { useState, useEffect } from "react";
import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";
import { Spinner } from "@nextui-org/react";
import { createPurchaseOrder } from "../../checkout/services/checkoutService";
import { showError } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";

const MP_PUBLIC_KEY =
  import.meta.env.VITE_MERCADOPAGO_PUBLIC_KEY ||
  "TEST-20bf0407-c11b-4eeb-ba3b-f7241af6c545";

initMercadoPago(MP_PUBLIC_KEY, { locale: "es-AR" });

const MercadoPagoWallet = ({ userID, userEmail, arrayItems }) => {
  const [preferenceId, setPreferenceId] = useState(null);

  useEffect(() => {
    let active = true;
    const buildPreference = async () => {
      try {
        const data = await createPurchaseOrder({
          userID,
          userEmail,
          items: arrayItems,
        });
        if (active && data?.body?.id) {
          setPreferenceId(data.body.id);
        }
      } catch (error) {
        if (active) {
          showError(getErrorMessage(error, "No se pudo iniciar el pago con Mercado Pago"));
        }
      }
    };

    buildPreference();
    return () => {
      active = false;
    };
  }, [userID, userEmail, arrayItems]);

  return (
    <div className="w-full">
      {preferenceId ? (
        <Wallet initialization={{ preferenceId }} />
      ) : (
        <div className="flex w-full items-center justify-center">
          <Spinner color="primary" size="lg" />
        </div>
      )}
    </div>
  );
};

export default MercadoPagoWallet;
