# SJ Studio - Event Planner Website

A front-end event-planning website built with HTML, CSS and JavaScript.

## Features

- Event listings with registration buttons.
- Registration modal with name, email, phone and selected-event fields.
- Basic client-side form validation.
- Card and UPI payment-method selection interface.
- Registration form submission to a configured Google Apps Script endpoint.
- Responsive page sections and interactive visual effects.

## Technologies

HTML5, CSS3, JavaScript, Google Apps Script endpoint.

## Run locally

1. Clone this repository.
2. Open `into.html` in a browser.
3. The registration submission endpoint is configured in `intro.js`; update it with your own endpoint before using the form in another environment.

## Important implementation note

The card/UPI controls are a payment-method selection interface. This repository does not contain a verified payment-gateway integration, so it should not be treated as a live payment-processing system.
