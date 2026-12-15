---
title: "Overview"
sourcePath: README.md
---

# Clinimatix Caravel

Clinimatix Caravel is an open-source framework for building .NET applications with ASP.NET Core and Entity Framework Core. Inspired by Laravel, it offers named routes, data access and a command-line tool for creating and running apps. Choose the packages your app needs.

Caravel **26.1 is a release candidate**. [Features](#what-you-can-build) | [Quick start](#quick-start) | [Documentation](/v/dev/index) | [Status](#project-status)

In a web app's `Program.cs`, this route responds to `GET /hello/Ada` with `Hello, Ada!`.

```csharp
using Caravel.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.AddCaravel();
var app = builder.Build();
app.UseCaravel();

app.Routes(routes =>
    routes.Get("/hello/{name}", (string name) => $"Hello, {name}!")
        .Name("greeting"));

// Let `caravel route:list` inspect the routes without starting the web server.
if (await app.ExportCaravelRoutesAsync(args)) return;
await app.RunAsync();
```

## What you can build

- **Routing.** Define typed handlers, name routes and group endpoints. Apply ASP.NET Core authorization policies to your routes.
- **Clarion data access.** Query plain C# models with LINQ, and add timestamps, soft deletes, factories, and seeders. EF Core's relationships, transactions, and concurrency controls are still there when you need them. [Meet Clarion](/v/dev/clarion).
- **Bosun tooling.** The `caravel` command creates Razor or API apps, runs development sessions, lists routes, generates models, jobs and listeners, and manages migrations. [Data commands](/v/dev/bosun-data) | [Development sessions](/v/dev/development).
- **Authentication.** Local Identity accounts with opt-in registration, email confirmation, password recovery and authenticator-app MFA, Windows authentication for intranets, and recipes for OpenID Connect sign-in and bearer-token APIs. [Set up authentication](/v/dev/authentication).
- **Events.** Dispatch events to ordered, scoped listeners and test them with a recording fake. [Use events](/v/dev/events).
- **Durable background work.** Save typed jobs in your database, renew leases for longer work, retry failures, replay dead letters, and enqueue recurring work on fixed intervals. Use an outbox to save a pending job in the same transaction as the data change that triggered it. [Queues](/v/dev/queues) | [Scheduling](/v/dev/scheduling).
- **Mail and notifications.** Compose transactional email with templates and attachments, queue delivery, and choose replaceable mail or SMS channels. Development captures make messages easy to test. [Mail](/v/dev/mail) | [Notifications](/v/dev/notifications).
- **Storage disks.** Stream files into named, application-owned directories with safe, create-only writes, or opt into [Azure Blob storage](/v/dev/azure-storage) with native conditional transfers. [Use storage](/v/dev/storage).
- **Application services.** Service providers, async startup, `.env` configuration, built-in validation, consistent HTTP errors, and queue metrics through standard .NET diagnostics.
- **Starters and samples.** Razor and API starters, an optional Identity starter with a browser command flow, data and worker samples, and an [authenticated backend sample](/v/dev/backend-sample) that takes you from sign-in to durable processing to reporting.

The packages are available on NuGet.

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

Install the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0). The starter uses HTTPS. If you haven't set up a local development certificate, run `dotnet dev-certs https --trust`.

From the directory where you want to create `MyApp`, install Bosun (the `caravel` CLI), create a Razor app and start it. Pin the tool and packages to the same release, currently [`26.1.3-rc3`](https://github.com/Clinimatix/Caravel/releases/tag/v26.1.3-rc3).

```powershell
dotnet tool install --global Clinimatix.Caravel.Bosun --version 26.1.3-rc3
caravel new MyApp
caravel serve --project MyApp
```

Open the HTTPS address printed by the server. On the `MyApp` home page, follow **Try the named endpoint** to `/hello`. It returns `Hello from Clinimatix Caravel`. Press Ctrl+C to stop the server, then run `caravel route:list --project MyApp` from the same directory. Look for the `GET /hello` route named `hello`.

To use a local framework checkout instead, run these commands from its root:

```powershell
dotnet run --project src/Caravel.Bosun -- new MyApp --framework-source .
dotnet run --project src/Caravel.Bosun -- serve --project MyApp
```

Use `caravel new MyApi --stack api` for an API with request validation, OpenAPI and a health endpoint. Use `caravel new MyWorkspace --stack identity` for a web app with password sign-in and workspace access checks. Its generated README explains how to create the database and a test account. For file watching, run `caravel dev --project MyApp`.

To add Caravel to an existing application, install only the [packages you need](https://www.nuget.org/profiles/Clinimatix) with an exact version, for example `dotnet add package Clinimatix.Caravel.AspNetCore --version 26.1.3-rc3`. Keep all first-party packages on the same version and review regenerated lock files. [Upgrading to RC3](/v/dev/upgrading) covers package pins, lock files and earlier schema changes. [GitHub release ZIPs](https://github.com/Clinimatix/Caravel/releases) remain available for [local-feed installation](/v/dev/release-policy#using-a-release-zip).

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

**`26.1.3-rc3`** is available for prerelease evaluation. It adds [Fathom](/v/dev/fathom-tools) commands for inspecting projects and a registry for tools an application can expose. The [changelog](/v/dev/changelog) lists changes by release, including the account-recovery fix in `26.1.3-rc2`.

- **Databases:** SQL Server, PostgreSQL, and SQLite are supported and tested. MariaDB is planned once a provider compatible with EF Core 10 is available. See [database providers](/v/dev/database-providers).
- **Integration limits:** the Identity starter provides password sign-in/sign-out and work-item forms; complete account/MFA screens and external identity need application integration. Azure credentials, provisioning, scanning and cloud retention require separate setup and qualification.
- **Planned work:** see the [roadmap](/v/dev/roadmap) for features under consideration.
- **Evaluating a prerelease:** pin the version and keep a rollback plan. See [versions and releases](/v/dev/release-policy) for compatibility and support.

## License and stewardship

Clinimatix Caravel is developed and maintained by Clinimatix, LLC and available under the [MIT license](https://github.com/Clinimatix/Caravel/blob/b9457513b01eac9091d5c1058231a22468159028/LICENSE), with original authorship preserved. Contributions, bug reports, and ideas are welcome. See [Contributing](/v/dev/contributing) and [Security](/v/dev/security).

Clinimatix Caravel is not affiliated with Laravel or Laravel, Inc.
