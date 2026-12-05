---
title: "Overview"
sourcePath: README.md
---

# Clinimatix Caravel

**Expressive applications. Native .NET foundations.**

Clinimatix Caravel is an open-source application framework that brings expressive routing, approachable data access, and integrated command-line tools to .NET. Inspired by Laravel's attention to developer experience, it builds on ASP.NET Core and Entity Framework Core, so the .NET tools and libraries you already know stay within reach.

Use the whole framework, or pick just the packages you need.

Caravel **26.1 is a release candidate**. [Features](#what-you-can-build) · [Quick start](#quick-start) · [Documentation](/v/dev/index) · [Status](#project-status)

```csharp
using Caravel.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.AddCaravel();
var app = builder.Build();
app.UseCaravel();

app.Routes(routes =>
    routes.Get("/hello/{name}", (string name) => $"Hello, {name}!")
        .Name("greeting"));

// Lets `caravel route:list` inspect your routes; otherwise does nothing.
if (await app.ExportCaravelRoutesAsync(args)) return;
await app.RunAsync();
```

## What you can build

- **Expressive routing.** Typed handlers, named routes, and route groups, with ASP.NET Core authorization and metadata at hand.
- **Clarion data access.** Query plain C# models with LINQ, and add timestamps, soft deletes, factories, and seeders. EF Core's relationships, transactions, and concurrency controls are still there when you need them. [Meet Clarion](/v/dev/clarion).
- **Bosun tooling.** The `caravel` command creates Razor or API apps, runs development sessions, lists routes, generates models, jobs and listeners, and manages migrations. [Data commands](/v/dev/bosun-data) · [Development sessions](/v/dev/development).
- **Authentication that fits .NET.** Local Identity accounts with opt-in registration, email confirmation, password recovery and authenticator-app MFA, Windows authentication for intranets, and recipes for OpenID Connect sign-in and bearer-token APIs. [Set up authentication](/v/dev/authentication).
- **Simple events.** Dispatch events to ordered, scoped listeners and test them with a recording fake. [Use events](/v/dev/events).
- **Durable background work.** Save typed jobs in your database, renew leases for longer work, retry failures, replay dead letters, and enqueue recurring work on fixed intervals. An application outbox commits dispatch intent alongside business data. [Queues](/v/dev/queues) · [Scheduling](/v/dev/scheduling).
- **Mail and notifications.** Compose transactional email with templates and attachments, queue delivery, and choose replaceable mail or SMS channels. Development captures make messages easy to test. [Mail](/v/dev/mail) · [Notifications](/v/dev/notifications).
- **Storage disks.** Stream files into named, application-owned directories with safe, create-only writes, or opt into [Azure Blob storage](/v/dev/azure-storage) with native conditional transfers. [Use storage](/v/dev/storage).
- **A cohesive foundation.** Service providers, async startup, `.env` configuration, built-in validation, consistent HTTP errors, and queue metrics through standard .NET diagnostics.
- **Practical starting points.** Razor and API starters, an optional Identity starter with a browser command flow, data and worker samples, and an [authenticated backend sample](/v/dev/backend-sample) that takes you from sign-in to durable processing to reporting.

It is organized into optional packages, so you can take as much or as little as you like:

| Package | What it gives you |
| --- | --- |
| `Clinimatix.Caravel.Core` | Configuration and service providers |
| `Clinimatix.Caravel.AspNetCore` | Routing and web defaults for ASP.NET Core |
| `Clinimatix.Caravel.Clarion` | Data access on EF Core; works in any .NET app |
| `Clinimatix.Caravel.Bosun` | The `caravel` command-line tool |
| `Clinimatix.Caravel.Auth` | ASP.NET Core Identity with secure defaults |
| `Clinimatix.Caravel.Auth.Windows` | Windows (Negotiate) authentication for intranet apps |
| `Clinimatix.Caravel.Events` | In-process events and scoped listeners |
| `Clinimatix.Caravel.Queues` | Durable database jobs and workers |
| `Clinimatix.Caravel.Scheduling` | Fixed-interval schedules that enqueue jobs |
| `Clinimatix.Caravel.Storage` | Streaming local storage disks |
| `Clinimatix.Caravel.Storage.Azure` | Optional Azure Blob transfers with native ETags, ranges and revision conditions |
| `Clinimatix.Caravel.Mail` | SMTP email, templates, attachments, capture and queued delivery |
| `Clinimatix.Caravel.Notifications` | Mail/SMS channels, capture and an optional Twilio adapter |

## Quick start

You'll need the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0). Nothing else is required: no database server, Node, or Docker.

The current prerelease is **[`26.1.3-rc3`](https://github.com/Clinimatix/Caravel/releases/tag/v26.1.3-rc3)**. All thirteen packages are available on NuGet; pin the exact version when installing Bosun or libraries. [GitHub releases](https://github.com/Clinimatix/Caravel/releases) and [NuGet](https://www.nuget.org/profiles/Clinimatix) are the canonical distribution locations; see [prerelease installation](/v/dev/release-policy#using-prerelease-packages).

```powershell
dotnet tool install --global Clinimatix.Caravel.Bosun --version 26.1.3-rc3
caravel new MyApp
caravel serve --project MyApp
```

You can also run directly from a source checkout of the revision you intend to use:

```powershell
# Run from the root of your selected framework checkout.
# Create a new app that references this checkout, then run it
dotnet run --project src/Caravel.Bosun -- new MyApp --framework-source .
dotnet run --project src/Caravel.Bosun -- serve --project MyApp
```

Building a backend? Add `--stack api` for request validation, OpenAPI and a health endpoint. Choose `caravel new MyWorkspace --stack identity` for editable local accounts, current workspace authorization, versioned commands, durable receipts and a browser form. Follow the generated README to restore tools, review/apply migrations and seed a synthetic account explicitly. Use `dev --project MyApp` when you want .NET to watch for changes.

Other handy commands:

```powershell
caravel route:list --project MyApp   # list your routes
caravel doctor                       # check your setup
```

To add Caravel to an existing application, install only the [packages you need](https://www.nuget.org/profiles/Clinimatix) with an exact version, for example `dotnet add package Clinimatix.Caravel.AspNetCore --version 26.1.3-rc3`. Keep all first-party packages on the same version and deliberately review regenerated dependency locks. [Upgrading to RC3](/v/dev/upgrading) covers package pins, lock files and earlier schema changes. [GitHub release ZIPs](https://github.com/Clinimatix/Caravel/releases) remain available for [local-feed installation](/v/dev/release-policy#using-a-release-zip).

## Learn more

- [Getting started](/v/dev/getting-started): app setup, service providers, validation, and security defaults
- [Configuration](/v/dev/configuration): settings files, `.env`, and environment variables
- [Clarion](/v/dev/clarion): models, queries, soft deletes, factories, and seeders
- [Database providers](/v/dev/database-providers): which databases work today
- [Authentication](/v/dev/authentication): accounts, sign-in and policies
- [Queues](/v/dev/queues) and [the backend sample](/v/dev/backend-sample): durable background work, end to end
- [Dependency maintenance](/v/dev/dependency-maintenance): advisories, compatible updates and supported-line fixes
- [All documentation](/v/dev/index)

## Project status

**`26.1.3-rc3`** is published for prerelease evaluation, with the model-free Fathom development foundation and the in-process application tool registry. The earlier **`26.1.3-rc2`** maintenance release fixes account-recovery recipient handling and services .NET/ASP.NET Core dependencies to 10.0.15, preserving SqlClient 6.1.8, RC2 APIs and the .NET 10 baseline. Published RC2 packages remain unchanged. Caravel includes the application foundation, Clarion data layer, authentication, durable background work, mail and notifications, and Bosun tooling. Work toward stable focuses on fixes, upgrade validation and real-application feedback. See the [changelog](/v/dev/changelog).

- **Databases:** SQL Server, PostgreSQL, and SQLite are supported and tested. MariaDB is planned once an EF Core 10–compatible provider is available. See [database providers](/v/dev/database-providers).
- **Integration limits:** the Identity starter provides password sign-in/sign-out and work-item forms; complete account/MFA screens and external identity need application integration. Azure credentials, provisioning, scanning and cloud retention require separate setup and qualification.
- **Coming next:** passkeys, calendar scheduling, additional cloud storage, more notification channels and starter kits, and AI tooling. See the [roadmap](/v/dev/roadmap).
- **Adoption:** ready for deliberate prerelease evaluation and integration, with exact version pins and a rollback plan. This is not yet a stable release or compatibility commitment; see [versions and releases](/v/dev/release-policy).

This version is a fresh start that replaces an earlier prototype.

## License and stewardship

Clinimatix Caravel is developed and maintained by Clinimatix, LLC and available under the [MIT license](https://github.com/Clinimatix/Caravel/blob/9ae596d6ab6e45e0b5d2771853af4341ea7a5564/LICENSE), with original authorship preserved. Contributions, bug reports, and ideas are welcome. See [Contributing](/v/dev/contributing) and [Security](/v/dev/security).

Clinimatix Caravel is not affiliated with Laravel or Laravel, Inc.
