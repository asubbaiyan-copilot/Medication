using Microsoft.AspNetCore.Mvc;
using Medication.Api.Models;

namespace Medication.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicationsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetMedications()
    {
         var medications = new List<MedicationDto>
        {
            new() { Id = 1, Name = "Lipitor" },
            new() { Id = 2, Name = "Metformin" },
            new() { Id = 3, Name = "Lisinopril" }
        };

        return Ok(medications);
    }
}