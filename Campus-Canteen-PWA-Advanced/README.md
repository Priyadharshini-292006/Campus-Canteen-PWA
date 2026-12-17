# Campus Canteen PWA — Advanced Version

A responsive Progressive Web Application for a campus canteen. Built with HTML, CSS and vanilla JavaScript.

## Features
1. Responsive layout for desktop and mobile.
2. Food menu with categories and descriptions.
3. Search food by name or description.
4. Filter by Meals, Snacks and Drinks.
5. Sort by price or name.
6. Add items to cart.
7. Increase/decrease item quantities.
8. Remove items and clear the cart.
9. Automatic subtotal and total calculation.
10. Checkout form with student name, student ID and pickup time.
11. Order confirmation with a generated order number.
12. Order history saved in browser Local Storage.
13. Cart persistence after page refresh.
14. Install prompt on supported browsers.
15. Web App Manifest and Service Worker.
16. Offline app-shell caching after the first successful online load.

## Technologies and why they are used
- HTML5: semantic structure, forms and dialogs.
- CSS3: responsive grid, styling and mobile layout.
- JavaScript: menu rendering, searching, sorting, cart and checkout logic.
- Local Storage: persists cart and order history in the browser.
- Web App Manifest: supplies app name, theme and standalone display settings.
- Service Worker + Cache API: caches the app shell for offline reopening.

## Run in Visual Studio Code
1. Extract the ZIP file.
2. Open the `Campus-Canteen-PWA-Advanced` folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Use the localhost URL shown by Live Server.
6. Test search, filters, cart, checkout and order history.
7. For offline testing, load the app once successfully, then disconnect the internet and reload.

Do not open `index.html` directly using `file://`. Service workers require HTTPS or localhost.

## Publish using GitHub Pages
1. Create a public GitHub repository, for example `Campus-Canteen-PWA`.
2. Upload all files in this folder to the repository root.
3. Open Settings → Pages.
4. Choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then Save.
6. Wait for GitHub Pages to publish the site.

The URL will look like:
`https://YOUR-USERNAME.github.io/Campus-Canteen-PWA/`

## Academic project limitation
This is a frontend-only demonstration. Orders and order history are stored only in the current browser. There is no real canteen backend, live inventory, authentication, server database or payment gateway. The pickup time is a demo selection, not a live reservation.
