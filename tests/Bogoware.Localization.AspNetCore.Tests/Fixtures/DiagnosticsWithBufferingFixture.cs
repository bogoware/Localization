using System.Globalization;
using Bogoware.Localization.AspNetCore;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace Bogoware.Localization.AspNetCore.Tests.Fixtures;

/// <summary>
/// Setup with diagnostics and the response-buffering middleware enabled together.
/// </summary>
public sealed class DiagnosticsWithBufferingFixture : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            services.AddBogowareLocalization(
                registry: b => b.AddFromAssembly(typeof(Program).Assembly),
                middleware: options =>
                {
                    options.DefaultCulture = new CultureInfo("en-US");
                    options.SupportedCultures.AddRange([
                        new CultureInfo("en-US"),
                        new CultureInfo("it-IT"),
                    ]);
                    options.EnableDiagnostics = true;
                    options.EnableResponseBuffering = true;
                });
        });
    }
}
