using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{
    private readonly MusifyDbService _db;

    public AdminController(MusifyDbService db)
    {
        _db = db;
    }

    [HttpGet("pending-songs")]
    public async Task<IActionResult> GetPendingSongs()
    {
        try
        {
            var songs = await _db.QueryAsync<Song>(
                "sp_Admin_GetPendingSongs");

            return Ok(songs);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("approve/{songId}")]
    public async Task<IActionResult> ApproveSong(int songId)
    {
        try
        {
            await _db.ExecuteAsync(
                "sp_Admin_ApproveSong",
                new { song_id = songId });

            return Ok("Song approved.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("reject/{songId}")]
    public async Task<IActionResult> RejectSong(int songId)
    {
        try
        {
            await _db.ExecuteAsync(
                "sp_Admin_RejectSong",
                new { song_id = songId });

            return Ok("Song rejected.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("dashboard")]
    public async Task<IActionResult> GetDashboard()
    {
        try
        {
            var data = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_Admin_GetDashboardCounts");

            return Ok(data);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}