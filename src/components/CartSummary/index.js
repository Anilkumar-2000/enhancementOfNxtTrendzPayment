import './index.css'

import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      let totalAmount = 0

      cartList.forEach(each => {
        totalAmount += each.price * each.quantity
      })

      return (
        <div className="cart-summary-main-container">
          <div className="cart-summary-container">
            <h1 className="order-total-title">
              Order Total :
              <span className="total-price">Rs {totalAmount}/- </span>
            </h1>
            <p className="cart-list-length">{cartList.length} Items in cart</p>
            <button type="button" className="checkout-button">
              Checkout
            </button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
