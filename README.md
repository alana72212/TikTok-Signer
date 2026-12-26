# TikTok-Signer
This is a sandboxed project that hooks the function responsible for signing URLs and injects custom data.

This allows us to sign URLs on TikTok without the need to decompile or reverse their VM

This is an actively maintained project (unless I forget)

# Usage

You can find the source code of the project in `/src/`, which contains: 
- `/src/sdk.js` - The modified TikTok web SDK
- `/src/signer.js` - The custom executor for signing

To use this, edit a few fields in the `main.js` file:
- `URL` - This is the URL to sign; the example here is for the login flow
- `body` - These are the parameters the request must hash within the signatures
- `mstoken` - This is the `MsToken` session cookie
- `useragent` - This is the desired UserAgent to be hashed within the signatures

After that has been configured, execute `main.js` via `node main.js`

You should get output similar to this: 

```bash
E:\Projects\TikTok>node main.js
https://login-no1a.www.tiktok.com/passport/web/region/?aid=1988&app_name=tiktok_web&device_platform=web_pc&X-Dynosaur=M/1O9t8vf00vD5En2-epAe/oqLYVPFdo15ioXIGaruVONqg/BQpRSQCyKJaN4zXMFlonKFCZS6e5F1OAX8RvwL8YkNW2D6vetRLuZX4eB0gcdsZxM2XxhxXYajC-3kmcHvhEYC/krdoVE4xlW9qSzDvAZNfqUfYx7v2lurdMdy-YeyPKq2/y6SkmF-hHlLGg/QQfB4ij4PTVDScA/GY3755Pa5n363cYpuCzKM8r/KGpQU8j1HmViYjqHTTvn-3L9GhjuWPZlwuOqsk2gmVultkyHXXzkIPSR5hx2Is6pRGvQYUeKgpzo3dioQu0OpGug16gKsx1S04GVWa-nXljE81oHeJVi7HnI8yVuNHFt-KN6KYodQxTY9KbO4n4-MGW8kPCmlI=&msToken=mXZpn_1AJND6moq8RSB4vs1WrifViVYeP4Uj2mIprWvRRsrlfSWR2cWY-WD-orUojz99vIhcxwUDRdJTWi-0Tm89OB9p055zd8oiM2xlC5BW49ylsEsHbrTotpfOe0BwyGy0DCQ-_TIWoExQU_SQKmQkBl_9_KXvL796U9Qlzw==&X-Bogus=1&X-Gnarly=Mwrwh1ugbVJ-d4gXVTCmi3VGu0KsQC-UyVJiE/7/Zlp3gWlbPlwXA31xM7Kv57SWFzCVViwJcd3ta7HAn/8l3mpbSD2At59Km66iB-5TndnssUA7hXWZlaVmrjD8w9nwU1ExTxamnoQ3zmdFUjGeZ9L9jRCb2m5vX2wZ-i9-CMqtR9zDYyqo03/uzsaz2v3Y3qhpEsrSFgspPnsC9d4d5lcCRECP/xoIySIq8LMcpsmypbxOTDz8qKev7UoJs-PNWE3DnSCca2X/qZp5bQh9XvsAjX01LS/l6bDc2svVIwbk2uPcfXAI6Oci5BsIl9eAltNJVaQV-WH3
```

As you can see, it properly returns the signed URL containing: 
- `X-Bogus` - Now returns `1` always; used to be more
- `X-Gnarly` - Most recently updated
- `X-Dynosaur` - The latest signature added (replaces Bogus)

# Notice
- This repo is for educational purposes strictly
- This is meant to display how TikTok's web SDK operates
- This signer will be flagged for login & registration endpoints
  - Update the canvas fingerprint to randomize from a real device pool
- Please contact to purchase fully reversed algorithms
  - This allows you to forge every piece of the signatures
  
# Contact
- Email: `alana72212@proton.me`
- Telegram: `@searchy`

# Legal/DMCA 
⚠️I am fully compliant with any takedown request by order of TikTok, ByteDance, or associated parties ⚠️
