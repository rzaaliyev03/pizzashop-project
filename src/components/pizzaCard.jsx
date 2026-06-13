import { memo } from "react";

function PizzaCard({ pizza, cartList, setCartList, setToasts }) {

  const addToCart = () => {
    setCartList((prev) => {
      const exists = prev.find((item) => item.id === pizza.id);

      if (exists) {
        return prev.map((item) =>
          item.id === pizza.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...pizza, qty: 1 }];
    });
// toast
    const id = Date.now();

    setToasts((prev) => [
      ...prev,
      { id, text: `${pizza.name} added successfully` },
    ]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition border border-gray-200 overflow-hidden">

      <img
        src={pizza.img}
        className="w-full h-52 object-cover"
        onError={(e) => (e.target.src = "/onError.avif")}
      />

      <div className="p-4">

        <h2 className="font-bold text-blue-600">
          {pizza.name}
        </h2>

        <p className="text-gray-500 text-sm">{pizza.dsc}</p>

        <div className="flex justify-between mt-2">
          <span className="text-green-600 font-bold">
            ${pizza.price}
          </span>

          <span>⭐ {pizza.rate}</span>
        </div>

        <button
          onClick={addToCart}
          className="
            w-full mt-3
            bg-gradient-to-r from-blue-500 to-cyan-500
            text-white py-2 rounded-xl
            hover:scale-105 active:scale-95
            transition
          "
        >
          ➕ Add to Cart
        </button>

      </div>
    </div>
  );
}

export default memo(PizzaCard);