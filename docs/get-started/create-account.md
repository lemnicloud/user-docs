---
title: Create an account
description: "Create an angelcloud account and a personal namespace, then confirm your email so you can create and deploy services."
---

Signing up gives you an account and a personal namespace. You need to confirm your email before you can create or deploy anything.

## Sign up

1. Open the console at `/app/login` and choose **Create account**.
2. Fill in **Full name**, **Email address**, **Handle** and **Password**. The password needs at least 8 characters.
3. Choose **Create account**. You are signed in and taken to your personal namespace.

Your handle becomes the name of your personal namespace, so it shows up in your service addresses (`<service>.<handle>.…`). It can be up to 24 lowercase letters, digits and dashes. The console has no way to change it later.

![The Create account form](/img/get-started/sign-up.png)

## Verify your email

Until your email is confirmed, the console is read-only. A banner at the top says "Verify your email to create and deploy." You can look around, but you can't create or deploy anything yet.

1. Open the verification email and follow the link.
2. The page says "Email verified." Choose **Open console**, or **Sign in** if you're signed out.

The banner goes away on its own within about 30 seconds. If the link has expired, choose **Send the email again** in the banner. You can resend every couple of minutes.

<!-- screenshot: /app/ns/<ns>: unverified account; the "Verify your email to create and deploy." banner at the top of the console -->

If the banner says "This account is disabled.", an administrator has turned off access to your account. Contact them; there's nothing to fix on your side.
