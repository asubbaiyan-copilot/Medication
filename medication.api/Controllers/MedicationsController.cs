using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/medications")]
public sealed class MedicationsController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public MedicationsController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<MedicationDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Drugs);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<MedicationDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Drugs.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Medication with ID '" + id + "' was not found." }) : Ok(item);
    }
}
