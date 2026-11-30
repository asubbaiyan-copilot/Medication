namespace Medication.Api.Models;
public sealed class MedicationDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Dose { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}
