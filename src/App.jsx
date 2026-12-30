import {BrowserRouter,Routes,Route} from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProductsPage from "./pages/ProductsPage"
import ProductsDetailPage from "./pages/ProductDetailPage"
import FavoritesPage from "./pages/FavoritesPage"
import CartPage from "./pages/CartPage"
import LoginPage from "./pages/LoginPage"
import CheckoutPage from "./pages/CheckoutPage"
import OrderSuccessPage from "./pages/OrderSuccessPage"
import NotFoundPage from "./pages/NotFoundPage"
import Header from "./components/layout/Header"
export default function App(){
  return(
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage/>} />
        <Route path="/products/:id" element={<ProductsDetailPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/favorites" element={<FavoritesPage/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
        <Route path="/order-success" element={<OrderSuccessPage/>} />
        <Route path="*" element={<NotFoundPage/>} />

      </Routes>
    </BrowserRouter>
  )
}