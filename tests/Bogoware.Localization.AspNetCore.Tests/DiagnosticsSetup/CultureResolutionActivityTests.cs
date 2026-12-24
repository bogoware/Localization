using System.Text.Json;
using AwesomeAssertions;
using Bogoware.Localization.AspNetCore.Tests.Fixtures;

namespace Bogoware.Localization.AspNetCore.Tests.DiagnosticsSetup;

public sealed class CultureResolutionActivityTests(
    DiagnosticsSetupFixture factory,
    DiagnosticsInvariantCultureFixture invariantCulture,
    DiagnosticsWithBufferingFixture withBuffering,
    DefaultSetupFixture withoutDiagnostics)
    : IClassFixture<DiagnosticsSetupFixture>,
        IClassFixture<DiagnosticsInvariantCultureFixture>,
        IClassFixture<DiagnosticsWithBufferingFixture>,
        IClassFixture<DefaultSetupFixture>
{
    [Theory]
    [InlineData("it-IT", "it-IT", "AcceptLanguageHeaderRequestCultureProvider")]
    [InlineData("fr-FR", "en-US", "default")]
    [InlineData(null, "en-US", "default")]
    public async Task Culture_Resolution_Is_Traced(string? acceptLanguage, string culture, string source)
        => ShouldHaveTracedTheCulture(await RequestTrace.SendAsync(factory, acceptLanguage), culture, source);

    [Fact]
    public async Task The_Traced_Culture_Is_The_One_Of_The_Texts()
    {
        var trace = await RequestTrace.SendAsync(factory, url: "/api/orders/1?culture=en-US&ui-culture=it-IT");

        ShouldHaveTracedTheCulture(trace, "it-IT", "QueryStringRequestCultureProvider");
        StatusOf(trace).Should().StartWith("L'ordine");
    }

    [Fact]
    public async Task The_Invariant_Culture_Is_Traced_By_Name()
        => ShouldHaveTracedTheCulture(await RequestTrace.SendAsync(invariantCulture), "invariant", "default");

    [Fact]
    public async Task Culture_And_Response_Are_Both_Traced_With_Response_Buffering()
    {
        var trace = await RequestTrace.SendAsync(withBuffering, "it-IT");

        trace.Activities.Select(a => a.OperationName)
            .Should().BeEquivalentTo([RequestTrace.CultureResolution, RequestTrace.Response]);
        trace.Activities.Single(a => a.OperationName == RequestTrace.Response)
            .GetTagItem("bogoware.localization.path").Should().Be("/api/orders/1");
        StatusOf(trace).Should().StartWith("L'ordine");
    }

    [Fact]
    public async Task Nothing_Is_Traced_Without_Diagnostics()
        => (await RequestTrace.SendAsync(withoutDiagnostics, "it-IT")).Activities.Should().BeEmpty();

    private static void ShouldHaveTracedTheCulture(RequestTrace trace, string culture, string source)
    {
        var activity = trace.Activities.Should().ContainSingle().Subject;

        activity.OperationName.Should().Be(RequestTrace.CultureResolution);
        activity.GetTagItem("bogoware.localization.culture").Should().Be(culture);
        activity.GetTagItem("bogoware.localization.culture_source").Should().Be(source);
    }

    private static string? StatusOf(RequestTrace trace)
    {
        using var doc = JsonDocument.Parse(trace.Body);
        return doc.RootElement.GetProperty("status").GetString();
    }
}
