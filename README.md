# TOTP Code Generator

A minimalistic web application that generates Time-based One-Time Password (TOTP) codes. Built with React, TypeScript, and deployed on Cloudflare Workers.

## Features

- Generate TOTP codes from a secret key via URL parameter
- Display current code with countdown timer
- Preview next code (30 seconds ahead)
- One-click copy to clipboard
- Clean minimal wireframe design

## Usage

### Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

### Open the app with your secret

Navigate to:
```
http://localhost:5173/?secret=YOUR_BASE32_SECRET
```

Replace `YOUR_BASE32_SECRET` with your TOTP secret (base32-encoded string).

**Example:**
```
http://localhost:5173/?secret=JBSWY3DPEHPK3PXP
```

### Deploy

```bash
# Build and deploy to Cloudflare Workers
pnpm deploy
```

## How It Works

The app:
1. Reads the `secret` parameter from the URL
2. Generates TOTP codes using the [otpauth](https://github.com/hectorm/otpauth) library
3. Updates every second with:
   - Current 6-digit code
   - Countdown timer (30-second window)
   - Preview of next code
4. Allows copying the current code to clipboard

## Security Notes

- The secret is never sent to any server
- All TOTP generation happens client-side in the browser
- The secret remains in the URL for easy bookmarking (be cautious when sharing)

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **TOTP Library:** otpauth
- **Deployment:** Cloudflare Workers + Pages
- **Package Manager:** pnpm
