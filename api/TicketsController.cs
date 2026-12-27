using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/tickets")]
public class TicketsController(HelpDeskDb db) : ControllerBase
{
    [HttpGet]
    public async Task<List<Ticket>> List(string? search, TicketStatus? status)
    {
        var query = db.Tickets.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(t => EF.Functions.Like(t.Title, $"%{search}%"));
        if (status is not null)
            query = query.Where(t => t.Status == status);
        return await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Ticket>> Get(int id)
    {
        var ticket = await db.Tickets.FindAsync(id);
        return ticket is null ? NotFound() : ticket;
    }

    [HttpPost]
    public async Task<ActionResult<Ticket>> Create(TicketInput input)
    {
        var ticket = new Ticket
        {
            Title = input.Title, Description = input.Description,
            Priority = input.Priority, Status = TicketStatus.Open
        };
        db.Tickets.Add(ticket);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = ticket.Id }, ticket);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, TicketInput input)
    {
        var ticket = await db.Tickets.FindAsync(id);
        if (ticket is null) return NotFound();
        ticket.Title = input.Title;
        ticket.Description = input.Description;
        ticket.Priority = input.Priority;
        ticket.Status = input.Status;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var ticket = await db.Tickets.FindAsync(id);
        if (ticket is null) return NotFound();
        db.Tickets.Remove(ticket);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
