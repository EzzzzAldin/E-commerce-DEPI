import { useState } from "react";
import { Routes, Route, useNavigate, useSearchParams } from "react-router";
import Layout from "./components/layouts/Layout";
import Home from "./pages/Home";
import CartView from "./components/cart/CartView";
import NotFound from "./components/ui/NotFound";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import Reviews from "./components/product/Reviews";
import LoginForm from "./components/auth/LoginForm";
import SignUpForm from "./components/auth/SignUpForm";
import CheckoutView from "./components/checkout/CheckoutView";
import ProductConfirmation from "./components/checkout/ProductConfirmation";

function App() {
  // L1 => Data => (Sates & Global Data)
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  // L2 => API Calls
  // L3 => Handler

  const increaseCartHandler = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };
  const addToCartHandler = (product) => {
    // console.log(product.id);

    // Check Product
    const inCart = cart.some((item) => item.id === product.id);
    // If Not New product Call increaseCartHandler
    if (inCart) {
      increaseCartHandler(product.id);
    } else {
      // Add New Product
      setCart([...cart, { ...product, qty: 1 }]);
    }
    navigate("/cart");
  };

  const searchHandler = (event) => {
    const nextParams = new URLSearchParams(searchParams);
    const value = event.target.value;

    if (value) {
      nextParams.set("search", value);
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams, { replace: true });
  };

  let cartCount = 0;
  for (const item of cart) {
    cartCount += item.qty;
  }

  // L4 => Jsx
  return (
    <>
      <Routes>
        <Route
          element={
            <Layout
              cartCount={cartCount}
              onSearchChange={searchHandler}
              searchValue={search}
            />
          }
        >
          <Route
            path="/"
            element={<Home onAddToCart={addToCartHandler} search={search} />}
          />
          <Route
            path="/cart"
            element={<CartView items={cart} onIncrease={increaseCartHandler} />}
          />
          <Route path="/products/:id" element={<ProductDetailsPage />}>
            <Route path="reviews" element={<Reviews />} />
          </Route>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/checkout" element={<CheckoutView />} />
          <Route path="/order-confirmation" element={<ProductConfirmation />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
