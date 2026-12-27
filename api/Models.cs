using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

public enum TicketStatus { Open, InProgress, Closed }
public enum TicketPriority { Low, Medium, High }

public class Ticket
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public TicketStatus Status { get; set; }
    public TicketPriority Priority { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

// What the client is allowed to send
public class TicketInput
{
    [Required, StringLength(100)] public string Title { get; set; } = "";
    [StringLength(2000)] public string Description { get; set; } = "";
    public TicketStatus Status { get; set; }
    public TicketPriority Priority { get; set; } = TicketPriority.Medium;
}

public class HelpDeskDb(DbContextOptions<HelpDeskDb> options) : DbContext(options)
{
    public DbSet<Ticket> Tickets => Set<Ticket>();
}
