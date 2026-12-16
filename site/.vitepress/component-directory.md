## Caravel

Caravel brings routes, configuration and services together in an ASP.NET Core app. [Build and run your first app][overview-quick-start].

## Clarion

Clarion is the optional EF Core data layer. Use it in an existing .NET app to [query and update your models][clarion].

## Bosun

The Bosun CLI is the tool you run as `caravel`. [Install Bosun and create an app with caravel new][overview-quick-start]. The [PowerShell installer guide][installer] lists the versions supported by that catalog.

## Fathom

Caravel Fathom supports two workflows for AI-assisted development. Both work without a model or a separate Fathom installation.

- [Inspect a project with Bosun][agent-context]. Run `caravel agent:manifest` to see which Caravel packages the project declares without running the app.
- [Register an application tool in Core][fathom-tools]. The app checks the caller's permission on every invocation, including reads. A denied request stops before the operation runs.

Network MCP and hosted model workflows are future work.

## Packages

### Clinimatix.Caravel.Core

[Register services and configure your application.][configuration]

### Clinimatix.Caravel.AspNetCore

[Map routes and run an ASP.NET Core app.][getting-started]

### Clinimatix.Caravel.Clarion

[Query and update C# models with Entity Framework Core.][clarion]

### Clinimatix.Caravel.Bosun

[Install the caravel command-line tool to create and inspect projects.][overview-quick-start]

### Clinimatix.Caravel.Auth

[Add local accounts with ASP.NET Core Identity.][authentication]

### Clinimatix.Caravel.Auth.Windows

[Sign intranet users in with Windows authentication.][windows-authentication]

### Clinimatix.Caravel.Events

[Dispatch an in-process event to listeners.][events]

### Clinimatix.Caravel.Queues

[Persist background jobs and retry failed work.][queues]

### Clinimatix.Caravel.Scheduling

[Enqueue a recurring job.][scheduling]

### Clinimatix.Caravel.Mail

[Compose, capture or send email.][mail]

### Clinimatix.Caravel.Notifications

[Deliver a notification through a mail or SMS channel.][notifications]

### Clinimatix.Caravel.Storage

[Stream files to named local storage locations.][storage]

### Clinimatix.Caravel.Storage.Azure

[Use Azure Blob Storage through the optional adapter for Storage.][azure-storage]

Identity is an application starter choice. Ship's Checklist is a tutorial. Caching and observability are guide topics.
