import {
  cart,
  removeFromCart,
  calculateCartQuantity,
  updateQuantity,
  updateDeliveryOption,
} from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {
  deliveryOptions,
  getDeliveryOption,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";

const today = dayjs();
const deliveryData = today.add(7, "day").format("dddd, MMMM D");

export function renderOrderSummary() {
  let cartSummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);

    const selectedDeliveryOptionId =
      cartItem.deliveryOptionId || deliveryOptions[0].id;
    const selectedDeliveryOption = getDeliveryOption(selectedDeliveryOptionId);

    const today = dayjs();
    const deliveryDate = today
      .add(selectedDeliveryOption.deliveryDays, "days")
      .format("dddd, MMMM D");
    const deliveryPrice =
      selectedDeliveryOption.priceCents === 0
        ? "FREE"
        : `$${formatCurrency(selectedDeliveryOption.priceCents)} - `;

    cartSummaryHTML += `
            <div class="cart-item-container 
                js-cart-item-container-${matchingProduct.id}">
                <div class="delivery-date">
                    Delivery date: ${deliveryDate}
                </div>

                <div class="cart-item-details-grid">
                    <img class="product-image"
                    src="${matchingProduct.image}">

                    <div class="cart-item-details">
                    <div class="product-name">
                        ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                        $${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity">
                        <span>
                        Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                        </span>
                        <span class="update-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                        Update
                        </span>
                        <span class="save-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                        Save
                        </span>
                        <input class="quantity-input" type="number" min="1" value="${cartItem.quantity}" />
                        <span class="delete-quantity-link link-primary js-delete-link"
                        data-product-id="${matchingProduct.id}">
                        Delete
                        </span>
                    </div>
                    </div>

                    <div class="delivery-options">
                    <div class="delivery-options-title">
                        Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                    </div>
                </div>
            </div>
        `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";

    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today
        .add(deliveryOption.deliveryDays, "days")
        .format("dddd, MMMM D");
      const deliveryPrice =
        deliveryOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)} - `;

      const isChecked =
        cartItem && deliveryOption.id === cartItem.deliveryOptionId;

      html += `
            <div class="delivery-option js-delivery-option" 
            data-product-id="${matchingProduct.id}" data-delivery-option-id="${deliveryOption.id}">
            <input type="radio" 
            ${isChecked ? "checked" : ""}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}" value="${deliveryOption.id}">
            <div>   
                <div class="delivery-option-date">
                ${deliveryDate}
                </div>
                <div class="delivery-option-price">
                ${deliveryPrice} Shipping
                </div>
            </div>
            </div>
        `;
    });

    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  function updateCartQuantity() {
    const checkoutQuantityElement = document.querySelector(
      ".js-checkout-quantity",
    );
    if (checkoutQuantityElement) {
      checkoutQuantityElement.innerHTML = `${calculateCartQuantity()} items`;
    }
  }

  updateCartQuantity();

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);

      // 15h: Instead of using DOM .remove(), regenerate the entire order summary HTML
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);

      const container = element.closest(".cart-item-container");
      const deliveryDateElement = container.querySelector(".delivery-date");
      const selectedOption = deliveryOptions.find(
        (option) => option.id === deliveryOptionId,
      );

      if (deliveryDateElement && selectedOption) {
        deliveryDateElement.innerHTML = `Delivery date: ${dayjs()
          .add(selectedOption.deliveryDays, "days")
          .format("dddd, MMMM D")}`;
      }

      renderOrderSummary(); // re-render to update delivery options prices and dates based on selection
      renderPaymentSummary();
    });
  });

  // Make Update open edit mode (show input + save)
  document.querySelectorAll(".update-quantity-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      const container = link.closest(".cart-item-container");
      if (container) {
        container.classList.add("is-editing-quantity");
        const input = container.querySelector(".quantity-input");
        if (input) input.focus();
      }
    });
  });

  // Handle Save: update cart data, DOM, and header quantity (with validation)
  document.querySelectorAll(".save-quantity-link").forEach((save) => {
    save.addEventListener("click", () => {
      const productId = save.dataset.productId;
      const container = save.closest(".cart-item-container");
      if (!container) return;
      const input = container.querySelector(".quantity-input");
      const newQty = Number(input && input.value) || 0;

      // Validation: allow integer 0..999
      if (!Number.isInteger(newQty) || newQty < 0 || newQty >= 1000) {
        alert("Quantidade inválida. Insira um número inteiro entre 0 e 999.");
        if (input) input.focus();
        return;
      }

      updateQuantity(productId, newQty);

      if (newQty <= 0) {
        // removed from cart
        container.remove();
      } else {
        const label = container.querySelector(".quantity-label");
        if (label) label.innerHTML = newQty;
      }

      container.classList.remove("is-editing-quantity");
      updateCartQuantity();
      renderPaymentSummary();
    });
  });

  // Allow Enter key in input to trigger Save
  document.querySelectorAll(".quantity-input").forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const container = input.closest(".cart-item-container");
        if (!container) return;
        const save = container.querySelector(".save-quantity-link");
        if (save) save.click();
      }
    });
  });
}

renderOrderSummary();
