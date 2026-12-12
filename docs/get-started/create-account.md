---
title: Create an account
description: "Sign up for angelbase, confirm your email to unlock creating and deploying, and add an optional redeem code for starting credit."
---

Signing up gives you an account and a personal namespace. Confirming your email approves the account, which you need before you can create, change, or deploy anything.

## Sign up

1. Open the console at `/app/login` and choose **Create account**.
2. Fill in **Full name**, **Email address**, **Handle**, and **Password**. The password needs at least 8 characters.
3. Optional: enter a **Redeem code** if you have one. Its credit is added to your personal namespace when you confirm your email.
4. Choose **Create account**. A Cloudflare check runs first; once it passes, you are signed in and taken to your personal namespace.

Your handle becomes the name of your personal namespace, so it shows up in your service addresses (`<service>.<handle>.…`). It can be up to 24 lowercase letters, digits, and dashes, and can't start or end with a dash or contain two dashes in a row. The console has no way to change it later.

![The Create account form](/img/get-started/sign-up.png)

## Verify your email

Until your email is confirmed, the console is read-only. A banner at the top says "Verify your email to create and deploy." You can look around, but you can't create, change, or deploy anything yet, and you can't create API keys or redeem codes.

1. Open the verification email and follow the link.
2. The page says "Email verified." Choose **Open console**, or **Sign in** if you're signed out.

The banner goes away on its own within about 30 seconds. If the link has expired, choose **Send the email again** in the banner. You can resend every couple of minutes.

## Account approval

Confirming your email approves your account. Roles in a shared namespace decide what you can do there, but every change, in any namespace, also needs an approved account.

If the banner says "This account is disabled.", your administrator has turned off access to your account. You can still sign in and look around. Ask your administrator to turn access back on; there's nothing to fix on your side. While an account is disabled, its personal API keys stop working too.

## Add credit later

To use a redeem code after sign-up, open **Profile** from the account menu, enter it under **Credits**, and choose **Add credits**. The credit goes to your personal namespace.
