# How customer reviews work (moderated)

A visitor clicks **"Add your review"** → fills the form → it is **emailed to you** (nothing is shown on the site yet). You decide what gets published.

## One-time setup (5 minutes)

1. Go to https://formspree.io and create a **free account** using **sapaann.broker@gmail.com**.
2. Create a new form. Copy its endpoint — it looks like `https://formspree.io/f/abcdwxyz`.
3. Open `src/App.jsx`, find this line near the top:
   ```js
   const REVIEW_FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'
   ```
   Replace `YOUR_FORM_ID` with your real form id.

After this, every submitted review arrives in your Gmail inbox.

## Approving a review (so everyone sees it)

When you get a review email you want to publish, add it to **`public/reviews.json`**.
It is a list `[ ... ]`. Add a new object at the **top** of the list:

```json
[
  {
    "name": "Customer Name",
    "role": "Business Owner",
    "tag": "Energy Vastu",
    "rating": 5,
    "quote": "Paste the customer's review text here."
  }
]
```

Multiple reviews are separated by commas:

```json
[
  { "name": "First", "role": "Client", "tag": "Aura Scanning", "rating": 5, "quote": "..." },
  { "name": "Second", "role": "Client", "tag": "Horoscope", "rating": 5, "quote": "..." }
]
```

Save the file and re-deploy (or it updates live if your host auto-deploys). The approved review now shows for **every visitor**. Reviews you have NOT added stay private.

> Tip: the 4 starter reviews are built into the site (in `src/App.jsx`, `SEED_REVIEWS`). The ones you approve via `reviews.json` appear **above** them.
