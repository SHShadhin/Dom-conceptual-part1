const wishListBtns = document.querySelectorAll('.wish-list-btn');

wishListBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    const count = document.getElementById('product-count');
    let newCount = parseInt(count.innerText);
    newCount = newCount + 1;
    count.innerText = newCount;
  });
});

// add to cart btn event

const buttons = document.querySelectorAll('.add-to-cart-btn');
let cart = [];
for (let button of buttons) {
  // console.log(button)
  button.addEventListener('click', function (event) {
    const productCart = event.target.closest('.product-cart');
    // console.log(productCart)
    const categoryName = productCart.querySelector('.category-name').innerText;
    const productName = productCart.querySelector('.product-name').innerText
    const productPrice = parseInt(productCart.querySelector('.product-price').innerText,);
    // console.log(categoryName,productName,productPrice)
    const product = {
      category: categoryName,
      name: productName,
      price: productPrice,
      quantity: 1,
    }
    addToCart(product)
   })
}


function addToCart (product) {
  const existingItem = cart.find(item => item.name == product.name);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push(product)
  }
  updateCart()
}

let cartItemsDiv = document.getElementById('cartItems');
const itemsCount = document.getElementById('itemsCount')
const totalPrice = document.getElementById('totalPrice')

function updateCart() {
  cartItemsDiv.innerHTML = '';
  let total = 0;
  let totalItems = 0;

  cart.forEach(item => {
    total = total + (item.price * item.quantity);
    totalItems = totalItems + item.quantity;
    const newDiv = document.createElement('div');
    newDiv.innerHTML = `
      ${item.name} x ${item.quantity} = ${item.price * item.quantity}
    `
  cartItemsDiv.appendChild(newDiv);

  })
  itemsCount.innerText = totalItems;
  totalPrice.innerText = total;
}