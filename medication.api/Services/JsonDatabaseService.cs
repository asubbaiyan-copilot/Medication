using System.Text.Json;
using Medication.Api.Models;
namespace Medication.Api.Services;
public sealed class JsonDatabaseService : IJsonDatabaseService
{
    private readonly string _databaseFilePath;
    private readonly JsonSerializerOptions _serializerOptions = new() { PropertyNameCaseInsensitive = true };
    public JsonDatabaseService(IConfiguration configuration, IWebHostEnvironment environment)
    {
       var configuredPath =
             configuration["DatabaseFilePath"] ?? "../drug-search-app/db.json";

        _databaseFilePath = Path.GetFullPath(
            configuredPath,
            environment.ContentRootPath);
    }
    public async Task<DatabaseDto> GetDatabaseAsync(CancellationToken cancellationToken = default)
    {
        if (!File.Exists(_databaseFilePath)) throw new FileNotFoundException($"The database file was not found at '{_databaseFilePath}'.", _databaseFilePath);
        await using var stream = File.OpenRead(_databaseFilePath);
        return await JsonSerializer.DeserializeAsync<DatabaseDto>(stream, _serializerOptions, cancellationToken)
            ?? throw new InvalidOperationException("The db.json file could not be deserialized.");
    }
}
