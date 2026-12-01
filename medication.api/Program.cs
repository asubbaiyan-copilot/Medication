using Medication.Api.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// -------------------------------------------------------
// Controllers
// -------------------------------------------------------

builder.Services.AddControllers();


// -------------------------------------------------------
// Services
// -------------------------------------------------------

builder.Services.AddSingleton<IJsonDatabaseService, JsonDatabaseService>();


// -------------------------------------------------------
// CORS
// -------------------------------------------------------

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularDevelopment", policy =>
    {
        policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


// -------------------------------------------------------
// JWT Configuration
// -------------------------------------------------------

var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is missing.");

var jwtIssuer = builder.Configuration["Jwt:Issuer"]
    ?? throw new InvalidOperationException("Jwt:Issuer is missing.");

var jwtAudience = builder.Configuration["Jwt:Audience"]
    ?? throw new InvalidOperationException("Jwt:Audience is missing.");


// -------------------------------------------------------
// Authentication
// -------------------------------------------------------

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey)
            ),
            
            ClockSkew = TimeSpan.Zero
        };
    });


// -------------------------------------------------------
// Authorization
// -------------------------------------------------------

builder.Services.AddAuthorization();


// -------------------------------------------------------
// OpenAPI + JWT Bearer security definition
// -------------------------------------------------------

builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer((document, context, cancellationToken) =>
    {
        document.Components ??= new OpenApiComponents();

        document.Components.SecuritySchemes ??=
            new Dictionary<string, IOpenApiSecurityScheme>();

        document.Components.SecuritySchemes["Bearer"] =
            new OpenApiSecurityScheme
            {
                Type = SecuritySchemeType.Http,
                Scheme = "bearer",
                BearerFormat = "JWT",
                Description = "Enter your JWT token"
            };

        document.Security ??= [];

        document.Security.Add(
            new OpenApiSecurityRequirement
            {
                [
                    new OpenApiSecuritySchemeReference(
                        "Bearer",
                        document
                    )
                ] = []
            });

        return Task.CompletedTask;
    });
});


// -------------------------------------------------------
// Build
// -------------------------------------------------------

var app = builder.Build();


// -------------------------------------------------------
// OpenAPI / Swagger UI
// -------------------------------------------------------

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint(
            "/openapi/v1.json",
            "Medication API v1"
        );
    });
}


// -------------------------------------------------------
// HTTP Pipeline
// -------------------------------------------------------

app.UseHttpsRedirection();

app.UseCors("AngularDevelopment");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();