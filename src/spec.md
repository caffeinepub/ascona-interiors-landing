# Ascona Interiors Landing

## Current State

The landing page currently features:
- Auto-scrolling hero banner with 3 images rotating every 5 seconds:
  1. Ascona Interiors Logo (Kitchen renovation Yeronga QLD)
  2. IMG-20250923-WA0005.jpg
  3. WALK IN WARDROBE Brisbane Ascona Interiors.jpg
- Bold tagline displayed across all sections
- Three main sections: Home, About Us, Contact Us
- Contact details and free quote form

## Requested Changes (Diff)

### Add
- None

### Modify
- **Hero Banner Images**: Remove the Ascona Interiors logo image from the rotating hero banner carousel, keeping only the two product/interior images

### Remove
- Ascona Interiors logo from the home page banner rotation (but keep it available in the assets folder for potential future use)

## Implementation Plan

1. **Frontend Update**:
   - Modify the hero banner component to use only 2 images instead of 3
   - Update the image array to exclude `/assets/uploads/Ascona-Interiors-Logo_-Kitchen-renovation-Yeronga-QLD-1.png`
   - Keep the auto-scroll functionality working with the remaining 2 images
   - Ensure smooth transitions continue to work properly

## UX Notes

- The rotating banner will now showcase only the interior/product images (walk-in wardrobe and the other interior shot)
- This creates more focus on the actual work/products rather than branding
- The logo can still be used elsewhere on the site if needed (e.g., header/footer)
