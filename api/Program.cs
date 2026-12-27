using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<HelpDeskDb>(o => o.UseSqlite("Data Source=helpdesk.db"));
builder.Services.AddControllers().AddJsonOptions(o =>
    o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

var app = builder.Build();

// Creates the database on first run
using (var scope = app.Services.CreateScope())
    scope.ServiceProvider.GetRequiredService<HelpDeskDb>().Database.EnsureCreated();

app.MapControllers();
app.Run();
