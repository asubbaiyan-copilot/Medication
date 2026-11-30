using Medication.Api.Models;
namespace Medication.Api.Services;
public interface IJsonDatabaseService
{
    Task<DatabaseDto> GetDatabaseAsync(CancellationToken cancellationToken = default);
}
