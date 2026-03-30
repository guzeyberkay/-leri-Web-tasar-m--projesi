using System.ComponentModel.DataAnnotations.Schema;

namespace Web_API.Models;

public class MenuItem
{
    public int Id { get; set; }
    public int CategoryId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public string? ImageUrl { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal Price { get; set; }

    public bool IsChefSpecial { get; set; }
    public bool IsVegan { get; set; }
    public bool IsSpicy { get; set; }
    public Category? Category { get; set; }
}