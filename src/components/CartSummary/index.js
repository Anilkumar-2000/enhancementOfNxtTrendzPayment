import './index.css'

import Popup from 'reactjs-popup'
import CartContext from '../../context/CartContext'
import {useState} from 'react'

const CartSummary = () => {
  const [paymentMethod, setPaymentMethod] = useState('')
  const [confirmEnable, setConfirmEnable] = useState(true)
  const [isPaymentDone, setPaymentDone] = useState(false)

  const handlePayment = method => {
    setPaymentMethod(method)

    if (method === 'cash') {
      setConfirmEnable(false)
    } else {
      setConfirmEnable(true)
    }
  }

  const confirmOrderHandler = () => {
    setPaymentDone(true)
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        console.log(cartList)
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
              <p className="cart-list-length">
                {cartList.length} Items in cart
              </p>
              <Popup
                trigger={
                  <button type="button" className="checkout-button">
                    Checkout
                  </button>
                }
                modal
              >
                {close => (
                  <>
                    <div className="modal-controller-container">
                      {isPaymentDone ? (
                        <div className="payment-success-view-container">
                          <h3>Your order has been placed successfully</h3>
                        </div>
                      ) : (
                        <div className="modal">
                          <button
                            className="close"
                            type="button"
                            onClick={close}
                          >
                            &times;
                          </button>
                          <div className="header">
                            {' '}
                            <h1>Payment Details</h1> <p>Payment Method</p>{' '}
                          </div>
                          <div className="content">
                            <label className="radio-input" htmlFor="card">
                              <input
                                id="card"
                                type="radio"
                                name="payment"
                                disabled
                              />
                              Card
                            </label>
                            <label className="radio-input" htmlFor="netBanking">
                              <input
                                id="netBanking"
                                type="radio"
                                disabled
                                name="payment"
                                value="netBanking"
                              />
                              Net Banking
                            </label>
                            <label className="radio-input" htmlFor="UPI">
                              <input
                                id="UPI"
                                value="UPI"
                                type="radio"
                                name="payment"
                                disabled
                              />
                              UPI
                            </label>
                            <label className="radio-input" htmlFor="wallet">
                              <input
                                id="wallet"
                                value="wallet"
                                type="radio"
                                disabled
                                name="payment"
                              />
                              wallet
                            </label>
                            <label htmlFor="cashOnDelivery">
                              <input
                                id="cashOnDelivery"
                                value="cashOnDelivery"
                                type="radio"
                                name="payment"
                                onClick={() => handlePayment('cash')}
                              />
                              Cash on Delivery
                            </label>
                          </div>
                          <div>
                            <h3>Order Details</h3>

                            <p>Quantity : {cartList.length}</p>
                            <p>Total Price: RS {totalAmount}/-</p>
                          </div>
                          <button
                            onClick={confirmOrderHandler}
                            disabled={confirmEnable}
                            className={
                              confirmEnable
                                ? 'disabled-btn'
                                : 'confirm-order-btn'
                            }
                          >
                            Confirm Order
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Popup>
            </div>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
