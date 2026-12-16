import { Select, SelectItem } from "@nextui-org/react";

const orderOptions = [
  { value: "none", label: "Sin orden" },
  { value: "ASC_N", label: "Nombre ascendente" },
  { value: "DESC_N", label: "Nombre descendente" },
  { value: "ASC_P", label: "Precio ascendente" },
  { value: "DESC_P", label: "Precio descendente" },
];

const GamesSort = ({ onApplyFilters, filters }) => {
  return (
    <div className="w-full flex justify-end mb-4">
      <Select
        aria-label="ordenamiento"
        placeholder="Sin Orden"
        classNames={{ base: "max-w-xs" }}
        size="sm"
        onChange={(event) => {
          onApplyFilters({
            ...filters,
            page: 0,
            order: event.target.value,
          });
        }}
      >
        {orderOptions.map((order) => (
          <SelectItem key={order.value} value={order.value}>
            {order.label}
          </SelectItem>
        ))}
      </Select>
    </div>
  );
};

export default GamesSort;
