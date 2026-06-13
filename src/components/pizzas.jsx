import PizzaCard from "./PizzaCard";
import { pizzas } from "../data";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaShoppingCart } from "react-icons/fa";

function Pizzas() {
  const [inputValue, setInputValue] = useState("");
  const [cartList, setCartList] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // search
  const filteredPizzas = pizzas.filter((item) =>
    item.name.toLowerCase().includes(inputValue.toLowerCase())
  );






  const increaseQty = (id) => {
    setCartList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };





  const decreaseQty = (id) => {
    setCartList((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };





  const removeItem = (id) => {
    setCartList((prev) => prev.filter((item) => item.id !== id));
  };





 
  const totalPrice = cartList.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );





  const delivery = totalPrice >= 100 ? 0 : 5;
  const finalPrice = totalPrice + delivery;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">

    
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 80, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.8 }}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-xl"
            >
              ✅ {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* HEADER */}
      <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="container mx-auto flex justify-between items-center p-4">

          <h1 className="text-2xl font-bold text-blue-600">
            🍕 Pizza Shop
          </h1>

          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search pizza..."
            className="border p-2 rounded-lg w-[300px] focus:outline-blue-400"
          />

        </div>
      </div>

      {/* CONTENT */}
      <div className="pt-24 container mx-auto p-6">

        {/* 🍕 ANIMATED GRID */}
        <div className="grid grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPizzas.map((pizza) => (
              <motion.div
                key={pizza.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.25 }}
              >
                <PizzaCard
                  pizza={pizza}
                  cartList={cartList}
                  setCartList={setCartList}
                  setToasts={setToasts}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

    




      <div
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-5 rounded-full cursor-pointer shadow-xl hover:scale-110 active:scale-95 transition"
      >
        <FaShoppingCart size={22} />
      </div>

      




      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />
      )}





      {isOpen && (
        <div className="fixed left-0 top-0 w-[400px] h-screen bg-white z-50 shadow-2xl">

          <div className="p-4 bg-blue-600 text-white flex justify-between">
            <h2 className="font-bold">🛒 Cart</h2>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="p-4 space-y-4 overflow-y-auto h-[65%]">

            {cartList.length === 0 ? (
              <p className="text-gray-500">Cart is empty</p>
            ) : (
              cartList.map((item) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-xl"
                >
                  <h3 className="font-bold text-blue-600">
                    {item.name}
                  </h3>

                  <p>
                    {item.qty} x ${item.price}
                  </p>

                  <p className="text-green-600 font-bold">
                    ${(item.qty * item.price).toFixed(2)}
                  </p>

                  <div className="flex gap-2 mt-2">

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-300 px-2 rounded"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-gray-300 px-2 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-red-500 text-sm"
                    >
                      delete
                    </button>

                  </div>
                </div>
              ))
            )}

          </div>

         


         
          <div className="border-t p-4 bg-gray-50">

            <div className="flex justify-between">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-500">
              <span>Delivery:</span>
              <span>{delivery === 0 ? "Free 🚚" : `$${delivery}`}</span>
            </div>

            <div className="flex justify-between font-bold text-blue-600 mt-2">
              <span>Final:</span>
              <span>${finalPrice.toFixed(2)}</span>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Pizzas;