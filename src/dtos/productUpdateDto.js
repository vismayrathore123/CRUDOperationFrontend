// productUpdateDto.js
export const updateProductDto = (data) => {
  return {
    name: data.name,
    price: Number(data.price),
    quantity: Number(data.quantity),
  };
};