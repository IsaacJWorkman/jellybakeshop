# To do before launch

This repo is public on GitHub, so don't put private details in this file.

## Food rules (Texas)
The baking is done in a home kitchen, so the Texas cottage food rules apply. Confirm the details with the state, not with this list.

- [ ] Confirm the current cottage food rules with the state health department (DSHS)
  - Overview: https://www.dshs.texas.gov/retail-food-establishments/permits-retail-food-establishments/texas-cottage-food-production
  - Law (SB 541): https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00541F.htm
  - Questions: foodestablishments@dshs.texas.gov or 512-834-6753
- [ ] Get the exact label wording. It must be shown to online buyers **before** they pay, so it needs a place on the site
- [ ] Decide whether to register with DSHS. A registration number can go on labels in place of a home address
- [ ] Check whether anything on the menu needs refrigeration. Those foods require registration and have extra rules
- [ ] Ask whether shipping baked goods is allowed. The law removed mail order as a sales method
- [ ] Ask about sales tax on artwork and baked goods

## From the client
- [ ] Colors and official logo (colors are at the top of `style.css`; the tab icon is `favicon.svg`)
- [ ] Menu items, descriptions, allergens and prices (`menu.html`)
- [ ] Art photos, titles, sizes and prices (`art.html`)
- [ ] Bio and photo (`about.html`)
- [ ] Own baking photos or video to replace the stock ones
- [ ] Pickup or delivery area, and how much notice orders need

To find every placeholder, search the project for `PLACEHOLDER`.

## Domain and email
- [x] Buy jellybakeshop.com (registered through Netlify, expires 2027-12-23)
- [ ] Check for auto renew on the domain
- [ ] Agree with the client on who owns the domain account
- [ ] Get email for the domain. Plan: try the Zoho Mail free plan (https://www.zoho.com/mail/custom-domain-email.html), then add its email records in Netlify
- [ ] Add the new address to the site footer

## Netlify
- [x] Connect the domain
- [x] Put the `launch-prep` changes on `main` so Netlify publishes them
- [x] Turn on form detection under Forms, then redeploy: https://docs.netlify.com/manage/forms/setup/
- [x] Add an email notification for new requests (switch it to the shop address later): https://docs.netlify.com/manage/forms/notifications/
- [ ] Make the project public: https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/
- [x] Send a test request and check that it arrives
- [ ] Look through every page on a phone, and have the client look it over
- [ ] Turn off GitHub Pages once the new site works

## Later
- [ ] Choose how to take payment (Stripe or Square payment links; nothing is set up yet). Finish the food rules above first
- [x] Replace `baking.mp4` with a smaller version (now 2.2 MB). Phones get a photo instead
