import { NavLink } from "react-router-dom"
export default function Header() {
    return (
        <div className="header">
            
            <h1>ShopZone</h1>
            <div>
                <NavLink to="/products" >Produits</NavLink>
                <NavLink to="/favoris" >♡</NavLink>
                <NavLink to="/cart" >🛒</NavLink>
            </div>




        </div>
    )
}