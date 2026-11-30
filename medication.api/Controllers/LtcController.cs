using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/ltc")]
public sealed class LtcController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public LtcController(IJsonDatabaseService databaseService) => _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<LtcDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        return Ok(database.Ltc);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<LtcDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Ltc.FirstOrDefault(x => x.Id == id);
        return item is null ? NotFound(new { message = "LTC instance with ID '" + id + "' was not found." }) : Ok(item);
    }
}
