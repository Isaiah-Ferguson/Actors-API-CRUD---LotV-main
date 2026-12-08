using api.Data;
using api.Repositories;
using api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//registering our AppDbContext so it can be handed to any class that asks for it
//UseSqlite means our database is a single file on disk (app.db)
//the connection string "DatabaseConnection" is read from appsettings.json
builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite(builder.Configuration.GetConnectionString("DatabaseConnection")));

//Registering our repository for depenedency injection
//whenever a class asks for IMovieRepository, give it our MovieRepository
builder.Services.AddScoped<IMovieRepository, MovieRepository>();
builder.Services.AddScoped<IMovieServices, MovieServices>();
builder.Services.AddScoped<IActorRepository, ActorRepository>();
builder.Services.AddScoped<IActorServices, ActorServices>();

//CORS stands for cross-origin resource sharing
//a CORS policy is our API telling the browser these origins aka frontend are allowed to call me
builder.Services.AddCors(options =>
{
    //Give the policy a name, "Frontend", so we can turn it on below
    options.AddPolicy("Frontend", policy =>
    {
        //the origins that are allowed (any)
        policy.AllowAnyOrigin()
        //allows any request headers, Content Type
        .AllowAnyHeader()
        //allow any HTTP Method: Get, Post, Put, Delete
        .AllowAnyMethod();
    });
});

//everything above registers services. Build() creates the app
//everything below sets up what happens with each request
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//sends any http:// request over to https://
app.UseHttpsRedirection();

//Turn on the "Frontend" Cors policy from above
app.UseCors("Frontend");

//checks [Authorize] attributes. We don't have any yet, but it comes baked in
app.UseAuthorization();

//this connects each controllers routes, like api/movies
app.MapControllers();

//start the server and wait for requests
app.Run();
