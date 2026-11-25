# External Client Capture Form

Standalone, responsive demo-request experience for the Metamorphosys client journey. Host it on your marketing site (or any domain). Submissions are pushed to the automation API — the admin app does not host this form.

**Page shell:** `ContactPage` provides a focused Metamorphosys demo introduction, compact Guardian branding, and a minimal footer. `ClientCaptureForm.jsx` contains the accessible three-step flow (contact, company, verification), while `contact-page.css` owns the complete responsive visual system.

The customer does not choose an intention. The form presents **Metamorphosys Demo** as the product banner and submits that fixed value as both `intention_of_filling` and `service_requested` to preserve the backend contract.

For legacy workflow compatibility, the visible phone number is mirrored into the hidden `mobileCode` and `mobileNumber` fields. An off-screen honeypot blocks automated submissions before they reach the API.

## Flow

```
Marketing site (this package)  --POST multipart-->  Backend API  -->  Admin dashboard
```

## Setup

1. Backend (`backend/.env`):

```env
FORM_SUBMIT_SECRET=your-long-random-secret
CORS_ORIGINS=https://your-marketing-site.com,http://localhost:5173,http://localhost:5174
```

2. This form (`external-form/.env`):

```env
VITE_API_BASE_URL=https://your-api.example.com/api
VITE_FORM_SUBMIT_SECRET=your-long-random-secret
```

`VITE_FORM_SUBMIT_SECRET` must match `FORM_SUBMIT_SECRET`.

3. Run locally:

```bash
npm install
npm run dev
```

Form: `http://localhost:5174`

4. Deploy:

```bash
npm run build
```

Serve the `dist/` folder at the root of your website or under a subfolder. Asset paths are relative by default. If you need a fixed path, set `VITE_FORM_BASE_PATH` in the build process environment (for example, `/demo/`). Add the form's origin to `CORS_ORIGINS`.

## API contract

`POST {VITE_API_BASE_URL}/clients/submit`

Headers:

- `X-Form-Secret: <FORM_SUBMIT_SECRET>`

Body: `multipart/form-data` with at least:

- `company_name`, `contact_person`, `email`, `phone`, `intention_of_filling`
- identity file field (`idDocument` or any file part)
- optional capture fields (`fullName`, `jobRole`, …) for admin review

## Security note

This legacy setup exposes the submit token in the browser build: a `VITE_*` value is not a private credential. Before public use, route submission through a server-side endpoint that uses the token on the server, update the form to call that endpoint directly, and rotate any token previously included in a public build. Identity documents should not be used in deployment or smoke tests; the local browser checks use synthetic files.
