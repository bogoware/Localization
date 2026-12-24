using System.Collections.Concurrent;
using System.Diagnostics;
using AwesomeAssertions;
using Bogoware.Localization.AspNetCore.Diagnostics;
using Bogoware.Localization.AspNetCore.Tests.Fixtures;
using Microsoft.AspNetCore.Mvc.Testing;

namespace Bogoware.Localization.AspNetCore.Tests.DiagnosticsSetup;

public sealed class CultureResolutionActivityTests(
    DiagnosticsSetupFixture factory,
    DefaultSetupFixture withoutDiagnostics) : IClassFixture<DiagnosticsSetupFixture>, IClassFixture<DefaultSetupFixture>
{
    private const string Operation = "bogoware.localization.culture_resolution";

    [Theory]
    [InlineData("it-IT", "it-IT", "AcceptLanguageHeaderRequestCultureProvider")]
    [InlineData("fr-FR", "en-US", "default")]
    [InlineData(null, "en-US", "default")]
    public async Task Culture_Resolution_Is_Traced(string? acceptLanguage, string culture, string source)
    {
        var activity = (await TraceAsync(factory, acceptLanguage)).Should().ContainSingle().Subject;

        activity.GetTagItem("bogoware.localization.culture").Should().Be(culture);
        activity.GetTagItem("bogoware.localization.culture_source").Should().Be(source);
    }

    [Fact]
    public async Task Culture_Resolution_Is_Not_Traced_Without_Diagnostics()
        => (await TraceAsync(withoutDiagnostics, "it-IT")).Should().BeEmpty();

    /// <summary>
    /// The culture activities of one request. The listener hears the whole process, so the request carries
    /// a trace of its own to tell its activities from those of the tests that run at the same time.
    /// </summary>
    private static async Task<IReadOnlyList<Activity>> TraceAsync(
        WebApplicationFactory<Program> host, string? acceptLanguage)
    {
        var stopped = new ConcurrentQueue<Activity>();
        using var listener = new ActivityListener
        {
            ShouldListenTo = source => source.Name is BogowareLocalizationActivitySource.SourceName or "Microsoft.AspNetCore",
            Sample = (ref ActivityCreationOptions<ActivityContext> _) => ActivitySamplingResult.AllData,
            ActivityStopped = stopped.Enqueue
        };
        ActivitySource.AddActivityListener(listener);

        var trace = ActivityTraceId.CreateRandom();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/orders/1");
        request.Headers.Add("traceparent", $"00-{trace}-{ActivitySpanId.CreateRandom()}-01");
        if (acceptLanguage is not null)
            request.Headers.AcceptLanguage.ParseAdd(acceptLanguage);

        using var response = await host.CreateClient().SendAsync(request);
        response.EnsureSuccessStatusCode();

        return stopped.Where(a => a.OperationName == Operation && a.TraceId == trace).ToList();
    }
}
