using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Medication.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/doctors")]
public sealed class DoctorsController(IJsonDatabaseService databaseService) : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService = databaseService;

    [HttpGet]
    [EndpointSummary("Get all doctors")]
    [ProducesResponseType<List<DoctorDto>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<List<DoctorDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Doctors);
    }

    [HttpGet("{id}")]
    [EndpointSummary("Get a doctor by ID")]
    [ProducesResponseType<DoctorDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<DoctorDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Doctors.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "Doctor with ID '" + id + "' was not found." }) : Ok(item);
    }
}
