import { Link } from "react-router";
import styles from "./navbar.module.css"

export function Navbar({currentOrder}) {
    return <div className={styles.navbar}>
                <h1>PAWNSHOP</h1>
                <div className={styles.navLinks}>
                    <Link className={styles.navBtn} to="/">HOME</Link>
                    <br/>
                    <Link className={styles.navBtn} to="/shop">SHOP</Link>
                    <br/>
                    <Link className={styles.navBtn} to="/cart">CHECKOUT</Link>
                    <br/>
                    <Link className={styles.navBtn} to="/about">ABOUT</Link>
                </div>
                <div className={styles.cartSection}>
                    <img src="./public/assets/shopping-cart.jpg" alt="icon of a shopping cart" id={styles.cartImg} />
                    <span>{currentOrder ? 
                        currentOrder.reduce((acc, entry) => acc + entry.amount, 0) : 0}
                    </span>   
                </div>
            </div>
}