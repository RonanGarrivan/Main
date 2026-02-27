# Smart Recipe & Nutrition Tracker

A fully client-side web application for recipe storage, AI meal analysis, macro + micronutrient tracking, personalized targets, and nutrient education.

## Run

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Features

- Secure sign-up/login using SHA-256 hashed passwords in browser storage
- Persistent recipe, daily log, and settings data via localStorage
- Recipe CRUD with ingredient grams, serving size support, photo URL, and automatic recalculation
- AI text and photo-assisted meal estimation with probabilistic confidence score
- Daily tracking dashboard with nutrient bars and most-eaten meals
- Optional meal timestamp logging
- Global dark mode toggle
- Settings-managed nutrient targets with automatic personalized calculations + manual overrides
- Detailed nutrient education modal for vitamins, minerals, and key compounds

## Notes

- Built-in food database values are per 100g and used for real-time recalculation.
- Photo analyzer uses heuristic fallback logic (no external model API required).
