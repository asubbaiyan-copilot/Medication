namespace Medication.Api.Models;
public sealed class ContinentDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public List<CountryDto> Countries { get; set; } = [];
}
