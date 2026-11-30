namespace Medication.Api.Models;
public sealed class PrescriptionDto
{
    public string Id { get; set; } = string.Empty;
    public string PatientId { get; set; } = string.Empty;
    public string DrugId { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public int Refills { get; set; }
}
