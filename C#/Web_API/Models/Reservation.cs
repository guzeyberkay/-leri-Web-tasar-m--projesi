namespace Web_API.Models;

public class Reservation
{
    public int Id { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;

    public DateTime ReservationDate { get; set; }

    public int GuestCount { get; set; } 

    public string? SpecialOccasion { get; set; }
    public string? SpecialRequests { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}