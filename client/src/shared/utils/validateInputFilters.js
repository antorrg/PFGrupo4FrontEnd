const validateInputFilters = (newPrices, setErrorPrices) => {
  const auxMinPrice = Number(newPrices.minPrice);
  const auxMaxPrice = Number(newPrices.maxPrice);

  let pricesError = "";
  if (auxMinPrice < 0 || auxMaxPrice < 0) {
    pricesError = "Los precios no deben ser menores a 0";
  } else if (auxMaxPrice && auxMinPrice > auxMaxPrice) {
    pricesError = "El precio mínimo no debe ser mayor al máximo";
  }

  setErrorPrices({ prices: pricesError });
  return pricesError === "";
};

export default validateInputFilters;
