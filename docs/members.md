---
title: Members
---

**Members** at `/app/ns/<namespace>/members` lists the people who can access a shared namespace. Personal namespaces don't have members and don't show this item in the sidebar.

<!-- screenshot: /app/ns/<ns>/members — Members page on a shared namespace, with several roles listed -->

Open **Add member**, enter an existing user's handle, and choose a role. The default role is Developer. Owners can grant any role, including Owner. Admins can add members except as Owner.

<!-- screenshot: /app/ns/<ns>/members — Add member dialog with a handle entered and role set to Developer -->

| Role | Access |
| --- | --- |
| Owner | Full control, including ownership and namespace deletion. |
| Admin | Manage members, domains, and namespace resources. Cannot change owners. |
| Developer | Deploy and configure services, and other writable resources. |
| Viewer | View services and resources without making changes. Cannot read secret values or browse volume file contents. |

Owners and admins can change a member's role from the list (admins cannot change owners). A shared namespace must keep at least one owner, so the last owner's role can't be removed or lowered. You can remove members you are allowed to manage.

Email verification and [account approval](get-started/create-account.md) are required for changes, regardless of role.

Credits, limits, and deleting the namespace are on [Settings](settings.md).
