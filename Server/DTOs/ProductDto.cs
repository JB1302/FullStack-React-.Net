public class ProductDto
{
    public string Id { get; set; } = default!;
    public string Name { get; set; } = default!;
    public string Brand { get; set; } = default!;
    public int Price { get; set; }
    public int Stock { get; set; }
    public string Category { get; set; } = default!;
    public string? ImageUrl { get; set; }
}
