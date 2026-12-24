using System.Collections.Concurrent;
using System.Diagnostics;
using Bogoware.Localization.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc.Testing;

namespace Bogoware.Localization.AspNetCore.Tests.DiagnosticsSetup;

/// <summary>
/// The body of a response and the library's activities that its request emitted.
/// </summary>
internal sealed record RequestTrace(string Body, IReadOnlyList<Activity> Activities)
{
    public const string CultureResolution = "bogoware.localization.culture_resolution";
    public const string Response = "bogoware.localization.response";

    /// <summary>
    /// Sends one request and listens to it. The listener hears the whole process, so the request carries
    /// a trace of its own to tell its activities from those of the tests that run at the same time.
    /// </summary>
    public static async Task<RequestTrace> SendAsync(
        WebApplicationFactory<Program> host, string? acceptLanguage = null, string url = "/api/orders/1")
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
        using var request = new HttpRequestMessage(HttpMethod.Get, url);
        request.Headers.Add("traceparent", $"00-{trace}-{ActivitySpanId.CreateRandom()}-01");
        if (acceptLanguage is not null)
            request.Headers.AcceptLanguage.ParseAdd(acceptLanguage);

        using var response = await host.CreateClient().SendAsync(request);
        response.EnsureSuccessStatusCode();
        var body = await response.Content.ReadAsStringAsync();

        return new RequestTrace(body, stopped
            .Where(a => a.Source.Name == BogowareLocalizationActivitySource.SourceName && a.TraceId == trace)
            .ToList());
    }
}
