# Zerro Mobile Homepage UI

A static responsive storefront concept for the Zerro curated marketplace, based on the StoreHippo mobile reference and the client product-page mockup.

## Preview

From this folder, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

- `index.html` contains the homepage sections and product content.
- `styles.css` contains desktop and mobile layouts.
- `app.js` handles the homepage mobile menu, banner controls, and sample product search.
- `product.html`, `product.css`, and `product.js` provide a responsive product detail preview for all products linked from the homepage, including a sample cart, quantity controls, wishlist, delivery check, FAQs, and related products.
- `assets/` contains the local logos, banners, category tiles, and product images.

Product names, images, and prices are taken from the homepage preview. Other product, seller, stock, and delivery details are clearly marked as placeholders. Cart and checkout do not connect to StoreHippo or a payment provider.

The downloaded reference snapshot is kept outside version control.
