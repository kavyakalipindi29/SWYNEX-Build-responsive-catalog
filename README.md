
# ShopEase – Responsive Product Catalog

## 1. Project Description
ShopEase is a responsive product catalog website developed as part of the Swynex Frontend Developer Internship task.

The application reads product information from a CSV file and displays products in a responsive card layout.

## 2. Technologies Used
- HTML5
- CSS3
- JavaScript
- CSV
- Font Awesome Icons

## 3. Project Features
- Responsive product card grid.
- Displays product ID, name, category, price and stock.
- Search products by name, category or product ID.
- Filter products by category.
- Shows In Stock and Out of Stock status.
- Validates product data.
- Rejects records with missing fields or invalid negative values.
- Displays an error when the CSV file cannot be loaded.

## 4. Input File
File name: practice-data.csv

Fields:
- product_id
- name
- category
- price
- stock

The supplied CSV contains 24 original product records.

## 5. How to Run the Project
1. Open the project folder in Visual Studio Code.
2. Make sure practice-data.csv is present.
3. Install the Live Server extension if necessary.
4. Right-click index.html.
5. Select Open with Live Server.
6. The product catalog will open in your browser.

## 6. Validation and Testing

| Test | Expected Result | Observed Result |
|---|---|---|
| Search Sample A | Matching products displayed | Passed |
| Electronics filter | Electronics products displayed | Passed |
| Stock = 0 | Out of Stock displayed | Passed |
| Missing CSV file | Error message displayed | Passed |
| Negative price | Invalid record excluded | Passed |

Screenshots of the validation tests are included as evidence.

## 7. Assumptions
- Product prices are treated as numeric values.
- Negative prices are invalid.
- Negative stock values are invalid.
- Zero stock is treated as Out of Stock.
- Original product IDs are retained, including repeated IDs.
- No currency symbol is assumed because the input file does not specify a currency.

## 8. Limitations
- The application uses a CSV file as its data source.
- The CSV parser assumes values do not contain unescaped commas.
- Internet access is required for externally hosted fonts and icons.

## 9. Conclusion
ShopEase successfully displays and filters product records using a responsive layout. Input validation and error handling were tested using normal, missing-file and invalid-data scenarios.
