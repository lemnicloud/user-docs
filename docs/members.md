---
title: Members
description: "Add people to a shared angelbase namespace and assign Owner, Admin, Developer, or Viewer roles. What each role can do, and the last-owner rule."
---

**Members** at `/app/ns/<namespace>/members` lists the people who can access a shared namespace. Personal namespaces don't have members and don't show this item in the sidebar.

![Members page of the shared namespace angel, with an owner, a viewer, and the role descriptions](/img/members/list.png)

Open **Add member**, enter an existing user's handle, and choose a role. The default role is Developer. Owners can grant any role, including Owner. Admins can add members except as Owner.

![Add a member dialog with handle example and role Developer](/img/members/add-member.png)

| Role | Access |
| --- | --- |
| Owner | Full control, including ownership and namespace deletion. |
| Admin | Manage members, domains, and namespace resources. Cannot change owners. |
| Developer | Deploy and configure services, and other writable resources. |
| Viewer | View services and resources without making changes. Cannot read secret values or browse volume file contents. |

Owners and admins can change a member's role from the list (admins cannot change owners). A shared namespace must keep at least one owner, so the last owner's role can't be removed or lowered. You can remove members you are allowed to manage.

Every change also needs an [approved account](get-started/create-account.md#account-approval), whatever the role.

Credits, limits, and deleting the namespace are on [Settings](settings.md).
