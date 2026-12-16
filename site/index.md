---
title: Documentation
---

# Build with Clinimatix Caravel

Use Caravel to build ASP.NET Core apps on .NET 10 LTS. Bosun is the `caravel` command-line tool. Clarion adds data access on EF Core.

Explore the components and packages for [Public Preview 3](components/26.1.5-rc3.md) or [unreleased development](components/dev.md).

::: info 26.1 Public Preview 3
**26.1.5-rc3** is available on [NuGet](https://www.nuget.org/profiles/Clinimatix) and as a [release ZIP](https://github.com/Clinimatix/Caravel/releases/tag/v26.1.5-rc3). This patch updates Windows authentication and mail dependencies and improves Bosun shutdown. Use Fathom to inspect a project or expose tools inside your app. Your app decides who can run each tool. [Release notes](https://github.com/Clinimatix/Caravel/releases/tag/v26.1.5-rc3) · [Compatibility and adoption](v/26.1.5-rc3/release-policy.md).
:::

## Start building

[Build Ship's Checklist](learn/ships-checklist/index.md) from an empty project. Start with a web page, then try a terminal command or a SQLite-backed API.

- [Overview and quick start](v/26.1.5-rc3/overview.md)
- [Create an application](v/26.1.5-rc3/getting-started.md)
- [Browse every guide](v/26.1.5-rc3/index.md)

## Install the public preview

With the .NET 10 SDK installed, open a terminal in the folder where you want to create `MyApp`. Install [Bosun from NuGet](https://www.nuget.org/packages/Clinimatix.Caravel.Bosun/26.1.5-rc3), then create and run an application:

```powershell
dotnet tool install --global Clinimatix.Caravel.Bosun --version 26.1.5-rc3
caravel new MyApp
caravel serve --project MyApp
```

Open the local address printed by `caravel serve` to see the starter page. Press Ctrl+C to stop the app.

Keep all thirteen packages aligned at `26.1.5-rc3`. Review the [dependency updates for existing projects](v/26.1.5-rc3/dependency-maintenance.md).

### Start with an Identity application

```powershell
caravel new MyWorkspace --stack identity
```

Follow the README in `MyWorkspace` to restore its tools, apply migrations for both database contexts and create a test account. The starter includes SQLite migrations. If you choose SQL Server or PostgreSQL, supply migrations for that provider.

Open `/work-items`, sign in and mark an item complete. The starter includes password sign-in and sign-out. Add your own screens for registration, account recovery or multifactor authentication. The [authorized-command guide](v/26.1.5-rc3/authorized-commands.md) explains permission checks, revision conflicts and retries.

## A quick look at routing

This `Program.cs` defines a route named `greeting`. A request to `/hello/Ada` returns `Hello, Ada!`.

```csharp
using Caravel.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.AddCaravel();
var app = builder.Build();
app.UseCaravel();

app.Routes(routes =>
    routes.Get("/hello/{name}", (string name) => $"Hello, {name}!")
        .Name("greeting"));

if (await app.ExportCaravelRoutesAsync(args)) return;
await app.RunAsync();
```

## Compose the services you need

- [Clarion data access](v/26.1.5-rc3/clarion.md) covers models, queries, transactions and soft deletes on EF Core.
- [Authentication](v/26.1.5-rc3/authentication.md) covers local accounts, email confirmation, password recovery and multifactor authentication.
- [Authorized commands](v/26.1.5-rc3/authorized-commands.md) shows how to check permissions before changing a work item and handle retries.
- [Queues and workers](v/26.1.5-rc3/queues.md) explains how to queue a job, retry failures and recover interrupted work.
- [Mail](v/26.1.5-rc3/mail.md) and [notifications](v/26.1.5-rc3/notifications.md) cover sending and capturing email and SMS.
- [Storage](v/26.1.5-rc3/storage.md) and [Azure Blob storage](v/26.1.5-rc3/azure-storage.md) show how to stream files to a local directory or an existing Azure container.
- [Bosun data commands](v/26.1.5-rc3/bosun-data.md) generate models, migrations and seeders.

## Upgrade to RC3

Read [the upgrade guide](v/26.1.5-rc3/upgrading.md) and the [RC3 changelog](v/26.1.5-rc3/changelog.md) before upgrading. Update Bosun and every Caravel package reference you use to `26.1.5-rc3`, restore and review your lock files, then apply any reviewed application migrations explicitly. Existing generated applications are yours to maintain; updating Bosun does not rewrite them. See the [installation guidance](v/26.1.5-rc3/release-policy.md).

## Choose your documentation

Use the guides for your package version: [RC3](v/26.1.5-rc3/overview.md), [RC2](v/26.1.5-rc2/overview.md) or [RC1](v/26.1.0-rc1/overview.md). The [development docs](v/dev/overview.md) cover unreleased changes. Use the version selector or the [versions page](versions.md) to switch.

See the [roadmap](v/26.1.5-rc3/roadmap.md) for remaining limits and future work, including full account screens, passkeys, calendar scheduling and additional storage/notification adapters.

## Explore Fathom

[Choose a Fathom workflow](components/26.1.5-rc3.md#fathom) with RC3. Use the [package installation guide](v/26.1.5-rc3/release-policy.md#using-prerelease-packages) for this patch.
