export function run(input) {
  const targets = input.cart.lines
    .filter(line => line.quantity >= 3) // Solo líneas con 3 o más
    .map(line => {
      return {
        productVariant: {
          id: line.merchandise.id
        }
      };
    });

  if (targets.length === 0) return { discounts: [] };

  return {
    discounts: [
      {
        targets,
        value: {
          percentage: {
            value: "33.33" // El descuento equivalente a 1 gratis de 3
          }
        },
        message: "¡Promoción 3x2 aplicada!"
      }
    ],
    discountApplicationStrategy: "FIRST"
  };
}
