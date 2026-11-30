using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/docutrack")]
public sealed class DocuTrackController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public DocuTrackController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<DocuTrackDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Docutrack);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<DocuTrackDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Docutrack.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "DocuTrack instance with ID '" + id + "' was not found." }) : Ok(item);
    }
}
