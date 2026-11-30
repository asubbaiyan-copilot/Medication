using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/pharmacies")]
public sealed class PharmaciesController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public PharmaciesController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<PharmacyDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Pharmacies);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PharmacyDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Pharmacies.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Pharmacy with ID '" + id + "' was not found." }) : Ok(item);
    }
}
