namespace Medication.Api.Models;
public sealed class DocuTrackDto
{
    public string Id { get; set; } = string.Empty;
    public string InstanceId { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string SqlServerName { get; set; } = string.Empty;
    public string SoapEndpointUrl { get; set; } = string.Empty;
    public bool Active { get; set; }
}
