
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

let products = [];

// Read CSV file
async function loadProducts() {
    try {
        const response = await fetch("practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file could not be loaded.");
        }

        const csvData = await response.text();

        const rows = csvData.trim().split(/\r?\n/);

        if (rows.length <= 1) {
            productContainer.innerHTML =
                "<p>No products available.</p>";
            return;
        }

        const headers = rows[0].split(",").map(h => h.trim());

        const requiredFields = [
            "product_id",
            "name",
            "category",
            "price",
            "stock"
        ];

        if (!requiredFields.every(field => headers.includes(field))) {
            throw new Error("Required CSV columns are missing.");
        }

        const validProducts = [];
        let rejectedCount = 0;

        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(",");
            const product = {};

            headers.forEach((header, index) => {
                product[header] = (values[index] || "").trim();
            });

            const price = Number(product.price);
            const stock = Number(product.stock);

            const isValid =
                product.product_id &&
                product.name &&
                product.category &&
                product.price !== "" &&
                product.stock !== "" &&
                Number.isFinite(price) &&
                Number.isFinite(stock) &&
                price >= 0 &&
                stock >= 0;

            if (!isValid) {
                rejectedCount++;
                continue;
            }

            product.price = price;
            product.stock = stock;

            validProducts.push(product);
        }

        products = validProducts;

        console.log("Total valid products:", products.length);
        console.log("Rejected records:", rejectedCount);

        displayProducts(products);

        if (rejectedCount > 0) {
            productContainer.insertAdjacentHTML(
                "beforebegin",
                `<p class="data-warning">
                    ${rejectedCount} invalid record(s) were excluded.
                    Check the browser console for details.
                </p>`
            );
        }

    } catch (error) {
        productContainer.innerHTML =
            `<p class="error-message">${error.message}
            Please check your CSV file.</p>`;

        console.error(error);
    }
}

// Display product cards
function displayProducts(productList) {
    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML =
            "<p>No matching products found.</p>";
        return;
    }

    productList.forEach(product => {

        const stockStatus = product.stock > 0
            ? "In Stock"
            : "Out of Stock";

        const stockClass = product.stock > 0
            ? "in-stock"
            : "out-of-stock";

        const card = document.createElement("div");
        card.className = "product-card";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const id = document.createElement("p");
        id.textContent = "Product ID: " + product.product_id;

        const category = document.createElement("p");
        const categoryIcons = {
    Electronics: "fa-laptop",
    Office: "fa-briefcase",
    Accessories: "fa-gem",
    Home: "fa-house"
};

const icon = categoryIcons[product.category] || "fa-box";

category.innerHTML =
    `<i class="fa-solid ${icon}"></i> Category: `;

category.append(document.createTextNode(product.category));

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "Price: " + product.price;

        const stock = document.createElement("p");
        stock.className = "stock " + stockClass;
        stock.textContent =
            stockStatus + " (" + product.stock + ")";

        card.append(title, id, category, price, stock);

        productContainer.appendChild(card);
    });
}

// Search products
function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.product_id.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Event listeners
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Start application
loadProducts();
