using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Mvc;
namespace Medication.Api.Controllers;
[ApiController]
[Route("api/data")]
public sealed class DataController : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService;
    public DataController(IJsonDatabaseService databaseService) => _databaseService = databaseService;
    [HttpGet]
    public async Task<ActionResult<DatabaseDto>> GetAllData(CancellationToken ct) => Ok(await _databaseService.GetDatabaseAsync(ct));
}
