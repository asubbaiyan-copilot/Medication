using Medication.Api.Models;
using Medication.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using System.Text.Json;
namespace Medication.Api.Controllers;
[ApiController]
[Authorize]
[Route("api/drugs")]
public sealed class DrugsController(IJsonDatabaseService databaseService) : ControllerBase
{
    private readonly IJsonDatabaseService _databaseService = databaseService;

    [HttpGet]
    public async Task<ActionResult<List<MedicationDto>>> GetAll(CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var etag = AddEtag(database.Drugs);
        if (IsNotModified(etag))
        {
            return StatusCode(StatusCodes.Status304NotModified);
        }

        return Ok(database.Drugs);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<MedicationDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var database = await _databaseService.GetDatabaseAsync(cancellationToken);
        var item = database.Drugs.FirstOrDefault(x => x.Id == id);
        if (item is null)
        {
            return NotFound(new { message = "Medication with ID '" + id + "' was not found." });
        }

        var etag = AddEtag(item);
        if (IsNotModified(etag))
        {
            return StatusCode(StatusCodes.Status304NotModified);
        }

        return Ok(item);
    }

    private string AddEtag(object value)
    {
        var json = JsonSerializer.SerializeToUtf8Bytes(value);
        var hash = Convert.ToHexString(SHA256.HashData(json));
        var etag = "\"" + hash + "\"";
        Response.Headers.ETag = etag;
        return etag;
    }

    private bool IsNotModified(string etag)
    {
        return Request.Headers.IfNoneMatch
            .SelectMany(value => value?.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries) ?? [])
            .Any(value => value == "*" || value.TrimStart('W', '/') == etag);
    }
}
