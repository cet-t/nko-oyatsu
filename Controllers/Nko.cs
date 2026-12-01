using Microsoft.AspNetCore.Mvc;

namespace nko_oya2.Controllers;

[ApiController]
[Route("[controller]")]
public class NkoController : ControllerBase
{
    private static readonly char[] Summaries = [ 'お','ち','ん','こ','ま','う' ];

    [HttpGet(Name = "GetWeatherForecast")]
    public IEnumerable<WeatherForecast> Get()
    {
        return Enumerable.Range(1, 5).Select(index => new WeatherForecast
        {
            Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            TemperatureC = Random.Shared.Next(-20, 55),
            Summary = Summaries[Random.Shared.Next(Summaries.Length)]
        })
        .ToArray();
    }
}
