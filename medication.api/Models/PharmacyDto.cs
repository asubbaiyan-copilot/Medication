namespace Medication.Api.Models;
public sealed class PharmacyDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string ZipCode { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string PharmacyType { get; set; } = string.Empty;
    public string? DocutrackInstanceId { get; set; }
    public string? LtcInstanceId { get; set; }
    public bool Active { get; set; }
}
