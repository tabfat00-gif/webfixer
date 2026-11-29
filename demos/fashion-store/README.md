
# MODE — Fashion Store Template

A responsive fashion e-commerce website template built with HTML, CSS, and JavaScript.

## Features

- Responsive design for desktop and mobile
- Product catalog with categories
- Product search and filtering
- Product details and image display
- Shopping cart with quantity controls
- Delivery options
- Algerian wilayas and communes selection
- Customizable store identity, colors, currency, and contact details

## Project Files

- `index.html` — Main store page
- `style.css` — Design and layout
- `script.js` — Store functionality
- `config.js` — Store settings and customization
- `products.js` — Product catalog
- `communes.json` — Algerian locations data

## 1. Customize Your Store

Open `config.js` to edit your store information.

### Brand Identity

Change the store name, tagline, and descriptions:

```js
storeName: "YOUR STORE",
storeTagline: "Your slogan",
storeDescription: "Your store description",
pageTitle: "YOUR STORE — Online Shop",
```

### Contact Information

Update your contact details:

```js
contact: {
  email: "your@email.com",
  whatsapp: "YOUR_PHONE_NUMBER",
  instagram: "",
  facebook: ""
},
```

Use your WhatsApp number with country code and without the `+` sign.

### Theme Colors

Customize the store colors:

```js
theme: {
  dark: "#171717",
  muted: "#777777",
  cream: "#f5f1eb",
  accent: "#0f766e",
  white: "#ffffff",
  border: "#eeeeee"
},
```

### Currency

Set your preferred currency and symbol:

```js
currency: "USD",
currencySymbol: "$",
```

### Delivery Settings

Set delivery prices and the free delivery threshold:

```js
deliverySettings: {
  home: 10,
  office: 6,
  freeDeliveryMinimum: 150
}
```

## 2. Manage Products

Open `products.js` to edit the product catalog.

Each product contains:

- `id` — Unique product ID
- `name` — Product name
- `category` — Product category
- `price` — Product price
- `image` — Product image URL
- `description` — Product description

Example:

```js
{
  id: 9,
  name: "New Product",
  category: "women",
  price: 49,
  image: "https://example.com/product.jpg",
  description: "Product description."
}
```

Available example categories:

- `men`
- `women`
- `accessories`

Use a unique ID for every product.

## 3. Run the Store Locally

You can run the template using Python:

```bash
python3 -m http.server 8000
```

Then open:

http://localhost:8000

## 4. Publish Your Store

Upload the project files to a web hosting service that supports static websites.

The main entry file must remain `index.html`.

## Important Notes

- This template does not include a real payment gateway.
- Checkout is a demonstration flow and does not process real payments.
- Orders are not automatically stored or sent to a server.
- Hosting, domain registration, and payment integration are separate services.
- Replace all demo products, images, and contact information before using the store for a real business.

## Support

Contact your template provider for customization and technical support.
