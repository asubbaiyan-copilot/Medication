using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Authorize]
[Route("api/continents")]
public sealed class ContinentsController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public ContinentsController(IJsonDatabaseService databaseService) => _databaseService = databaseService;
    [HttpGet]
    public async Task<ActionResult<List<ContinentDto>>> GetAll(CancellationToken ct) => Ok((await _databaseService.GetDatabaseAsync(ct)).Continents);
    [HttpGet("{id}")]
    public async Task<ActionResult<ContinentDto>> GetById(string id, CancellationToken ct)
    {
        var item = (await _databaseService.GetDatabaseAsync(ct)).Continents.FirstOrDefault(x => x.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
        return item is null ? NotFound() : Ok(item);
    }
    [HttpGet("search")]
public async Task<ActionResult<IEnumerable<ContinentDto>>> ContinentSearch(
        [FromQuery] string? term, CancellationToken ct)
    {
    var database =
        await _databaseService.GetDatabaseAsync(ct);

    if (string.IsNullOrWhiteSpace(term))
    {
        return Ok(database.Continents);
    }

    var results = database.Continents
        .Where(x =>
            x.Name.StartsWith(
                term.Trim(),
                StringComparison.OrdinalIgnoreCase))
        .ToList();

    return Ok(results);
    }
    [HttpGet("{continentId}/countries")]
    public async Task<ActionResult<List<CountryDto>>> GetCountries(string continentId, CancellationToken ct)
    {
        var item = (await _databaseService.GetDatabaseAsync(ct)).Continents.FirstOrDefault(x => x.Id.Equals(continentId, StringComparison.OrdinalIgnoreCase));
        return item is null ? NotFound() : Ok(item.Countries);
    }
    [HttpGet("{continentId}/countries/{countryId}")]
    public async Task<ActionResult<CountryDto>> GetCountry(string continentId, string countryId, CancellationToken ct)
    {
        var continent = (await _databaseService.GetDatabaseAsync(ct)).Continents.FirstOrDefault(x => x.Id.Equals(continentId, StringComparison.OrdinalIgnoreCase));
        if (continent is null) return NotFound();
        var country = continent.Countries.FirstOrDefault(x => x.Id.Equals(countryId, StringComparison.OrdinalIgnoreCase));
        return country is null ? NotFound() : Ok(country);
    }
}
