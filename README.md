# Edge & Fade Barbers

A one-page website for Edge & Fade, a fictional barber shop in Toronto.

**Live:** https://ishorbastolabiz.github.io/barber-landing/

## Who it's for

Customers who want to see prices, check opening hours and find the shop, mostly on their phones.

## Features

- Services with prices, opening hours, address and a directions link
- An "open now" message based on Toronto time
- Contact form with checks for missing fields and invalid emails
- Mobile menu and responsive layout

## How it's built

Plain HTML, CSS and JavaScript, with no build step. Formspree handles the contact form, and GitHub Pages hosts the site.

## Run it

There is nothing to install. Download the repository and open `index.html` in a browser.

## Data and privacy

- Contact form messages are sent to [Formspree](https://formspree.io), which passes them on to the site owner.
  This repository stores no messages.
- To use the form on your own copy, change the form's `action` in `index.html` to your own Formspree form.
- Fonts load from Google Fonts, so Google receives a request when the page opens.
