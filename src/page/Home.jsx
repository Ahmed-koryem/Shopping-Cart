import { useContext , useState } from "react";
import products from "../data/products.json";
import { CartContext } from "../context/cartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";


const selectSearch = ["Search by title", "Search by categories"];


export default function Home() {
  const [selected, setSelected] = useState("");
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Category:", selected, "Query:", query);
    
  };
  const {addToCart} = useContext(CartContext);
  const {addFevorite} = useContext(CartContext);
  return (
    <>
    <form
      onSubmit={handleSearch}
      className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg"
    >
      {/* Select */}
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="border rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
     
        {selectSearch.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
      </select>      
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by category"
        className="flex-1 border rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
      />
    </form>
    <div>
      
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">        

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              <img
                alt={product.title}
                src={product.imageURL}
                className="aspect-square w-full  rounded-md bg-white object-contain group-hover:opacity-75 lg:aspect-auto lg:h-70"
              />
              <div className="mt-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg text-gray-700">
                                         
                    Product : {product.title}
                    
                  </h3>
                  <h3 className="text-lg text-gray-700">
                    
                      <span aria-hidden="true" className="absolute inset-0" />
                      Category : {product.category}
                    
                  </h3>
                  <h3 className="text-lg text-gray-700">
                    
                      <span aria-hidden="true" className="absolute inset-0" />
                      Color : {product.color}
                    
                  </h3>
                  <h3 className="text-lg text-gray-700">
                    
                      <span aria-hidden="true" className="absolute inset-0" />
                      Price : <span className="line-through">{product.salePrice}</span> {product.price}
                    
                  </h3>                
                </div>
                <div className="flex  z-10 items-center justify-between">
                  <button className="mt-2 rounded-md cursor-pointer bg-blue-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  onClick={() => addToCart(product)}
                  >
                    Add to cart
                  </button>
                  <FontAwesomeIcon className="text-4xl cursor-pointer text-blue-800" icon={faHeart} onClick={()=> addFevorite(product)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  
    </div>
    </>
  );
}
