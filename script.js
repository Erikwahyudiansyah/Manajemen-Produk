const form = document.querySelector('.product-form');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const categoryInput = document.getElementById('category');
const stockInput = document.getElementById('stock');
const tableBody = document.getElementById('productTable');

let products = [];
let editIndex = null;

form.addEventListener('submit', function (e) {
  e.preventDefault();

  priceInput.addEventListener('input', function () {
    this.value = this.value.replace(/[^0-9]/g, '');
  });

  const product = {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    category: categoryInput.value.trim(),
    stock: stockInput.value.trim()
  };

  if (!product.name || !product.price || !product.category || !product.stock) {
    alert('Semua field harus diisi!');
    return;
  }

  if (editIndex === null) {
    products.push(product);
  } else {
    products[editIndex] = product;
    editIndex = null;
    form.querySelector('button').textContent = 'Simpan Produk';
  }

  saveToLocalStorage();
  renderProducts();
  form.reset();
});

function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
}


function renderProducts() {
  tableBody.innerHTML = '';

  products.forEach((product, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${product.name}</td>
      <td>${formatRupiah(product.price)}</td>
      <td>${product.category}</td>
      <td>${product.stock}</td>
      <td>
        <button onclick="editProduct(${index})">Edit</button>
        <button onclick="deleteProduct(${index})">Hapus</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}


function deleteProduct(index) {
  const confirmDelete = confirm('Apakah Anda yakin ingin menghapus produk ini?');
  if (!confirmDelete) return;

  products.splice(index, 1);
  saveToLocalStorage();
  renderProducts();
}

function editProduct(index) {
  const product = products[index];

  nameInput.value = product.name;
  priceInput.value = product.price;
  categoryInput.value = product.category;
  stockInput.value = product.stock;

  editIndex = index;
  form.querySelector('button').textContent = 'Update Produk';
}

function saveToLocalStorage() {
  localStorage.setItem('products', JSON.stringify(products));
}

function loadproducts() {
  const data = localStorage.getItem('products');

  if (data) {
    products = JSON.parse(data);
    renderProducts();
  }
}

loadproducts();