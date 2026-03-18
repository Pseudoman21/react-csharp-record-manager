var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowVite", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();
app.UseCors("AllowVite");

var records = new List<Record>
{
    new(1, "First Report",    "Finance", "Open",    "Initial quarterly finance report."),
    new(2, "Second Report",   "Legal",   "Closed",  "Contract review for vendor agreements."),
    new(3, "Third Report",      "HR",      "Pending", "New hire onboarding checklist."),
    new(4, "Fourth Report",     "Finance", "Open",    "Annual compliance audit documentation."),
    new(5, "Fifth Report", "IT",      "Closed",  "Infrastructure upgrade post-mortem."),
    new(6, "Sixth Report",   "Legal",   "Pending", "Partnership agreement draft."),
};

app.MapGet("/records", () => Results.Ok(records));

app.MapPut("/records/{id:int}", (int id, Record updated) =>
{
    var index = records.FindIndex(r => r.Id == id);
    if (index == -1) return Results.NotFound();
    records[index] = updated with { Id = id };
    return Results.Ok(records[index]);
});

app.Run("http://localhost:5050");

record Record(int Id, string Name, string Category, string Status, string Description);
