using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class LikesController : ControllerBase
{
    private readonly MusifyDbService _db;

    public LikesController(MusifyDbService db)
    {
        _db = db;
    }

    [Authorize]
    [HttpPost("{songId}")]
    public async Task<IActionResult> LikeSong(int songId)
    {
        if (songId <= 0)
            return BadRequest("Valid songId is required.");

        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            await _db.ExecuteAsync(
                "sp_LikeSong",
                new
                {
                    user_id = userId,
                    song_id = songId
                });

            return Ok(new { message = "Song liked successfully." });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpDelete("{songId}")]
    public async Task<IActionResult> UnlikeSong(int songId)
    {
        if (songId <= 0)
            return BadRequest("Valid songId is required.");

        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            await _db.ExecuteAsync(
                "sp_UnlikeSong",
                new
                {
                    user_id = userId,
                    song_id = songId
                });

            return Ok(new { message = "Song unliked successfully." });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpGet("my-liked")]
    public async Task<IActionResult> GetMyLikedSongs()
    {
        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var likedSongs = await _db.QueryAsync<dynamic>(
                "sp_User_GetLikedSongs",
                new { user_id = userId });

            var result = likedSongs.Select(s => new
            {
                id = s.song_id,
                title = s.title,
                artist = s.stage_name,
                image = s.cover_image_url,
                audio = s.audio_url,
                durationSeconds = s.duration_seconds,
                liked = true,
                likedAt = s.liked_at,
                languageName = s.language_name
            });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}