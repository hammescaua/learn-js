export let cart = JSON.parse(localStorage.getItem("cart"));

if (!cart) {
  cart = [
    { productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", quantity: 2, deliveryOptionId: '1' },
    { productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d", quantity: 1, deliveryOptionId: '2' },
  ];
}

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function calculateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  return cartQuantity;
}

export function addToCart(productId) {
  const itemQuantity = Number(
    document.querySelector(`.js-quantity-selector-${productId}`).value,
  );

  const matchingItem = cart.find(
    (cartItem) => cartItem.productId === productId,
  );

  if (matchingItem) {
    matchingItem.quantity += itemQuantity;
  } else {
    cart.push({
      productId,
      quantity: itemQuantity,
      deliveryOptionId: "1"
    });
  }

  saveToStorage();
}

export function updateQuantity(productId, newQuantity) {
  const matchingItem = cart.find((c) => c.productId === productId);

  if (matchingItem) {
    // If newQuantity is 0 or less, remove the item
    if (Number(newQuantity) <= 0) {
      const newCart = [];
      cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });
      cart = newCart;
    } else {
      matchingItem.quantity = Number(newQuantity);
    }
    saveToStorage();
  }
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem = cart.find(
    (cartItem) => cartItem.productId === productId,
  );

  if (matchingItem) {
    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
}