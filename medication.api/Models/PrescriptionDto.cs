namespace Medication.Api.Models;
public sealed class PrescriptionDto
{
    public string Id { get; set; } = string.Empty;
    public string PatientId { get; set; } = string.Empty;
    public string DrugId { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public int Refills { get; set; }
    public string DoctorId { get; set; } = string.Empty;
    public string FillDate { get; set; } = string.Empty;
}
