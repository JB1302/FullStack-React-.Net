using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private static readonly List<ProductDto> Products = new()
    {
        new() {
            Id="gpu-rtx4060", Name="GeForce RTX 4060 8GB", Brand="NVIDIA",
            Price=189000, Stock=8, Category="GPU",
            ImageUrl="https://upload.wikimedia.org/wikipedia/commons/7/7a/Graphic_card.jpg"
        },
        new() {
            Id="cpu-ryzen5-5600", Name="Ryzen 5 5600", Brand="AMD",
            Price=74900, Stock=10, Category="CPU",
            ImageUrl="https://upload.wikimedia.org/wikipedia/commons/e/ed/Intel_CPU_Celeron_G3930_Kaby_Lake_perspective.jpg"
        }
    };

    [HttpGet]
    public IActionResult Get() => Ok(Products);

    [HttpGet("{id}")]
    public IActionResult GetById(string id)
    {
        var p = Products.FirstOrDefault(x => x.Id == id);
        return p is null ? NotFound() : Ok(p);
    }
}
