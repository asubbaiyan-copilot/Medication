using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/patients")]
public sealed class PatientsController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public PatientsController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<PatientDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Patients);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PatientDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Patients.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Patient with ID '" + id + "' was not found." }) : Ok(item);
    }
}
