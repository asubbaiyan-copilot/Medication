using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Medication.Api.Models;

namespace Medication.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _configuration;

    public AuthController(IConfiguration configuration)
    {
        _configuration = configuration;
    }


    [HttpPost("login")]
    public IActionResult Login(LoginRequest request)
    {
        // Learning/demo only
        if (request.Username != "anand" ||
            request.Password != "test123")
        {
            return Unauthorized();
        }

        var claims = new[]
        {
            new Claim(
                ClaimTypes.Name,
                request.Username
            ),

            new Claim(
                ClaimTypes.Role,
                "User"
            )
        };


        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                _configuration["Jwt:Key"]!
            )
        );


        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );


        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],

            claims: claims,

            expires: DateTime.UtcNow.AddMinutes(
                int.Parse(_configuration["Jwt:ExpiryMinutes"]!)
            ),

            signingCredentials: credentials
        );


        var tokenString =
            new JwtSecurityTokenHandler()
                .WriteToken(token);


        return Ok(new
        {
            token = tokenString
        });
    }
}