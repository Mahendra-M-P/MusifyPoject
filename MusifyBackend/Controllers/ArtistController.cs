using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ArtistController : ControllerBase
{
    private readonly MusifyDbService _db;

    public ArtistController(MusifyDbService db)
    {
        _db = db;
    }

    private int? GetLoggedInUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(userIdClaim))
            return null;

        return int.Parse(userIdClaim);
    }

    [Authorize]
    [HttpPost("create-profile")]
    public async Task<IActionResult> CreateProfile(CreateArtistProfileDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.StageName))
            return BadRequest("StageName is required.");

        try
        {
            var userId = GetLoggedInUserId();

            if (userId == null)
                return Unauthorized("Invalid token.");

            var artist = await _db.QueryFirstOrDefaultAsync<Artist>(
                "sp_Artist_CreateProfile",
                new
                {
                    user_id = userId.Value,
                    stage_name = dto.StageName,
                    bio = dto.Bio,
                    image = dto.Image
                });

            return Ok(artist);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize(Roles = "Artist")]
    [HttpGet("my-songs")]
    public async Task<IActionResult> GetMySongs()
    {
        try
        {
            var userId = GetLoggedInUserId();

            if (userId == null)
                return Unauthorized("Invalid token.");

            var profile = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_GetProfile",
                new { user_id = userId.Value });

            if (profile == null)
                return BadRequest("User profile not found.");

            if (profile.artist_id == null)
            {
                var stageName = (string?)profile.user_name ?? User.Identity?.Name ?? "Artist";
                var userImage = (string?)profile.image;

                await _db.ExecuteAsync(
                    "sp_Artist_CreateProfile",
                    new
                    {
                        user_id = userId.Value,
                        stage_name = stageName,
                        bio = "Artist profile auto-created.",
                        image = userImage
                    });

                profile = await _db.QueryFirstOrDefaultAsync<dynamic>(
                    "sp_User_GetProfile",
                    new { user_id = userId.Value });
            }

            if (profile == null || profile.artist_id == null)
                return BadRequest("Artist profile not found.");

            var rawSongs = await _db.QueryAsync<dynamic>(
                "sp_Artist_GetMySongs",
                new { artist_id = (int)profile.artist_id });

            var songs = rawSongs.Select(s => new
            {
                id = s.id ?? s.song_id,
                title = s.title ?? s.song_title,
                artist = s.artist ?? s.artist_name ?? profile.stage_name ?? "Unknown Artist",
                image = s.image ?? s.cover_image_url ?? s.coverImageUrl,
                audio = s.audio ?? s.audio_url ?? s.audioUrl,
                durationSeconds = s.durationSeconds ?? s.duration_seconds ?? 0,
                description = s.description ?? "",
                languageId = s.languageId ?? s.language_id,
                status =
                    s.status ??
                    s.approval_status ??
                    s.approvalStatus ??
                    (
                        s.is_approved == null
                            ? "Pending"
                            : ((bool)s.is_approved ? "Approved" : "Pending")
                    )
            });

            return Ok(songs);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize(Roles = "Artist")]
    [HttpDelete("delete-song/{songId}")]
    public async Task<IActionResult> DeleteSong(int songId)
    {
        if (songId <= 0)
            return BadRequest("Valid songId is required.");

        try
        {
            var userId = GetLoggedInUserId();

            if (userId == null)
                return Unauthorized("Invalid token.");

            var profile = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_GetProfile",
                new { user_id = userId.Value });

            if (profile == null)
                return BadRequest("User profile not found.");

            if (profile.artist_id == null)
            {
                var stageName = (string?)profile.user_name ?? User.Identity?.Name ?? "Artist";
                var userImage = (string?)profile.image;

                await _db.ExecuteAsync(
                    "sp_Artist_CreateProfile",
                    new
                    {
                        user_id = userId.Value,
                        stage_name = stageName,
                        bio = "Artist profile auto-created.",
                        image = userImage
                    });

                profile = await _db.QueryFirstOrDefaultAsync<dynamic>(
                    "sp_User_GetProfile",
                    new { user_id = userId.Value });
            }

            if (profile == null || profile.artist_id == null)
                return BadRequest("Artist profile not found.");

            await _db.ExecuteAsync(
                "sp_Artist_DeleteSong",
                new
                {
                    song_id = songId,
                    artist_id = (int)profile.artist_id
                });

            return Ok("Song deleted successfully.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}