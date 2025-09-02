import { useContext } from "react";
import { CartContext } from "../context/cartContext";
export default function ProdIncart() {
     const { cartItems, removeFromCart, increaseQty, decreaseQty } =
    useContext(CartContext);


  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">عربة التسوق فارغة</p>
      ) : (
        <div>
          {/* ✅ المنتجات */}
          <div className="grid md:grid-cols-2 gap-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 shadow-sm flex gap-4 items-center"
              >
                {/* صورة المنتج */}
                <img
                  src={item.imageURL}
                  alt={item.title}
                  className="w-32 h-32 object-contain"
                />

                {/* تفاصيل المنتج */}
                <div className="flex-1">
                  <p className="font-bold">Product: {item.name}</p>
                  <p>Category: {item.category}</p>
                  <p>Color: {item.color}</p>
                  <p>
                    Price:{" "}
                    <span className="line-through text-gray-400 mr-2">
                      {item.oldPrice}
                    </span>{" "}
                    <span className="font-semibold">{item.price} EGP</span>
                  </p>

                  {/* أزرار التحكم */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Remove From Cart
                    </button>

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="text-red-500 text-xl"
                    >
                      -
                    </button>
                    <span className="font-bold">{item.quantity}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="text-green-500 text-xl"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
       
          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold">
              Total: <span className="text-green-600">{total.toFixed(2)} EGP</span>
            </h2>
          </div>
        </div>
      )}
    </div>
    <div className="h-20">
        
    </div>
    </>
  )
}