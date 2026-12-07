namespace Medication.Api.Models;
public sealed class DatabaseDto
{
    public List<MedicationDto> Drugs { get; set; } = [];
    public List<PatientDto> Patients { get; set; } = [];
    public List<PrescriptionDto> Prescriptions { get; set; } = [];
    public List<DoctorDto> Doctors { get; set; } = [];
    public List<PharmacyDto> Pharmacies { get; set; } = [];
    public List<DocuTrackDto> Docutrack { get; set; } = [];
    public List<ContinentDto> Continents { get; set; } = [];
    public List<LtcDto> Ltc { get; set; } = [];
}
