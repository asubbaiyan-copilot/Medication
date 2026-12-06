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
    [ProducesResponseType<List<PrescriptionDto>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> GetAll(
        [FromQuery] string patientId,
        [FromQuery] int limit = 10,
        CancellationToken cancellationToken = default)
    {
        if (limit < 0)
        {
            return BadRequest(new { message = "Limit must be zero or greater." });
        }

        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var prescriptions = database.Prescriptions
            .Where(prescription => string.Equals(
                prescription.PatientId,
                patientId,
                StringComparison.OrdinalIgnoreCase))
            .ToList();

        var result = limit > 0
            ? prescriptions.Take(limit).ToList()
            : prescriptions;

        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PrescriptionDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Prescriptions.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Prescription with ID '" + id + "' was not found." }) : Ok(item);
    }
}
