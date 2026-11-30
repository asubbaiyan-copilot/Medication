using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/prescriptions")]
public sealed class PrescriptionsController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public PrescriptionsController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<PrescriptionDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Prescriptions);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PrescriptionDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Prescriptions.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Prescription with ID '" + id + "' was not found." }) : Ok(item);
    }
}
