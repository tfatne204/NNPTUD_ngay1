// =========================
// CÂU 1: Constructor Product
// =========================
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;                 // mã sản phẩm
    this.name = name;             // tên sản phẩm
    this.price = price;           // giá sản phẩm
    this.quantity = quantity;     // số lượng tồn kho
    this.category = category;     // danh mục
    this.isAvailable = isAvailable; // trạng thái bán
}

// =========================
// CÂU 2: Khởi tạo mảng products (>=6 SP, >=2 danh mục)
// =========================
const products = [
    new Product(1, "iPhone 15 Pro Max", 35000000, 5, "Phone", true),
    new Product(2, "Samsung Galaxy S24", 32000000, 0, "Phone", true),
    new Product(3, "AirPods Pro 2", 6200000, 20, "Accessories", true),
    new Product(4, "Apple Watch Ultra", 21000000, 3, "Accessories", true),
    new Product(5, "MacBook Pro M3", 52000000, 2, "Laptop", true),
    new Product(6, "Chuột Logitech", 1200000, 15, "Accessories", false)
];

// =========================
// CÂU 3: Tạo mảng mới chỉ chứa name, price
// =========================
const nameAndPrice = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log("Câu 3 - Name & Price:", nameAndPrice);

// =========================
// CÂU 4: Lọc sản phẩm còn hàng (quantity > 0)
// =========================
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4 - Sản phẩm còn hàng:", inStockProducts);

// =========================
// CÂU 5: Kiểm tra có SP giá > 30.000.000 không
// =========================
const hasProductOver30M = products.some(p => p.price > 30000000);
console.log("Câu 5 - Có SP > 30 triệu:", hasProductOver30M);

// =========================
// CÂU 6: Tất cả Accessories có đang bán không
// =========================
const accessoriesSelling = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);

console.log("Câu 6 - Accessories đang bán:", accessoriesSelling);

// =========================
// CÂU 7: Tính tổng giá trị kho hàng
// Giá trị kho = price * quantity
// =========================
const totalInventoryValue = products.reduce(
    (total, p) => total + p.price * p.quantity,
    0
);
console.log("Câu 7 - Tổng giá trị kho:", totalInventoryValue);

// =========================
// CÂU 8: for...of in ra Tên - Danh mục - Trạng thái
// =========================
console.log("Câu 8:");
for (const p of products) {
    console.log(
        `Tên: ${p.name} - Danh mục: ${p.category} - Trạng thái: ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
    );
}

// =========================
// CÂU 9: for...in in tên thuộc tính & giá trị
// =========================
console.log("Câu 9:");
for (const key in products[0]) {
    console.log("Tên thuộc tính:", key);
    console.log("Giá trị:", products[0][key]);
}

// =========================
// CÂU 10: Danh sách tên SP đang bán & còn hàng
// =========================
const sellingAndInStockNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);

console.log("Câu 10 - SP đang bán & còn hàng:", sellingAndInStockNames);
