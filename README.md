# PHOENIXSEC website

## Local preview

1. Install the current LTS version of Node.js from https://nodejs.org.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the address it prints.

## Production deployment

Run `npm run build`. This creates the `dist` folder. Upload the *contents* of `dist` to a static website host.

### Easy host choices

- **Vercel:** Import the project from GitHub or drag the project folder into Vercel. Build command: `npm run build`; output folder: `dist`.
- **Netlify:** Import from GitHub or manually deploy the `dist` folder after building. Build command: `npm run build`; publish directory: `dist`.
- **Cloudflare Pages:** Connect a GitHub repository. Build command: `npm run build`; build output directory: `dist`.

The contact form is visual only at the moment. Connect it to an email/form provider before using it for real inquiries.
