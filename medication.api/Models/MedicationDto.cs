namespace Medication.Api.Models;

/// <summary>
/// Represents a medication's DTO with an ID and a name.
/// </summary>
public class MedicationDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}