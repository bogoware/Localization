using System.Globalization;
using Bogoware.Localization.AspNetCore;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace Bogoware.Localization.AspNetCore.Tests.Fixtures;

/// <summary>
/// Setup with diagnostics enabled and the invariant culture, the default of the option, as default culture.
/// </summary>
public sealed class DiagnosticsInvariantCultureFixture : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            services.AddBogowareLocalization(
                registry: b => b.AddFromAssembly(typeof(Program).Assembly),
                middleware: options =>
                {
                    // Set explicitly: the sample host sets en-US
                    options.DefaultCulture = CultureInfo.InvariantCulture;
                    options.SupportedCultures.AddRange([
                        new CultureInfo("en-US"),
                        new CultureInfo("it-IT"),
                    ]);
                    options.EnableDiagnostics = true;
                });
        });
    }
}
