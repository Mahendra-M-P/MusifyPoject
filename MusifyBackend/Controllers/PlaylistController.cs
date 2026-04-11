using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class PlaylistController : ControllerBase
{
    private readonly MusifyDbService _db;

    public PlaylistController(MusifyDbService db)
    {
        _db = db;
    }

    [Authorize]
    [HttpPost("create")]
    public async Task<IActionResult> CreatePlaylist([FromBody] CreatePlaylistDto dto)
    {
        if (dto == null)
            return BadRequest("Request body is required.");

        if (string.IsNullOrWhiteSpace(dto.PlaylistName))
            return BadRequest("Playlist name is required.");

        try
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrWhiteSpace(userIdClaim))
                return Unauthorized("Invalid token.");

            var userId = int.Parse(userIdClaim);

            var result = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_Playlist_Create",
                new
                {
                    user_id = userId,
                    playlist_name = dto.PlaylistName,
                    description = dto.Description,
                    cover_image_url = dto.CoverImageUrl,
                    is_public = dto.IsPublic
                });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpGet("my")]
    public async Task<IActionResult> GetMyPlaylists()
    {
        try
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrWhiteSpace(userIdClaim))
                return Unauthorized("Invalid token.");

            var userId = int.Parse(userIdClaim);

            var playlists = await _db.QueryAsync<dynamic>(
                "sp_Playlist_GetByUser",
                new { user_id = userId });

            return Ok(playlists);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpPost("{playlistId}/add/{songId}")]
    public async Task<IActionResult> AddSong(int playlistId, int songId)
    {
        if (playlistId <= 0 || songId <= 0)
            return BadRequest("Valid playlistId and songId are required.");

        try
        {
            await _db.ExecuteAsync(
                "sp_Playlist_AddSong",
                new
                {
                    playlist_id = playlistId,
                    song_id = songId
                });

            return Ok("Song added to playlist.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpDelete("{playlistId}/remove/{songId}")]
    public async Task<IActionResult> RemoveSong(int playlistId, int songId)
    {
        if (playlistId <= 0 || songId <= 0)
            return BadRequest("Valid playlistId and songId are required.");

        try
        {
            await _db.ExecuteAsync(
                "sp_Playlist_RemoveSong",
                new
                {
                    playlist_id = playlistId,
                    song_id = songId
                });

            return Ok("Song removed from playlist.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpGet("{playlistId}/songs")]
    public async Task<IActionResult> GetPlaylistSongs(int playlistId)
    {
        if (playlistId <= 0)
            return BadRequest("Valid playlistId is required.");

        try
        {
            var songs = await _db.QueryAsync<dynamic>(
                "sp_Playlist_GetSongs",
                new { playlist_id = playlistId });

            return Ok(songs);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpDelete("{playlistId}")]
    public async Task<IActionResult> DeletePlaylist(int playlistId)
    {
        if (playlistId <= 0)
            return BadRequest("Valid playlistId is required.");

        try
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrWhiteSpace(userIdClaim))
                return Unauthorized("Invalid token.");

            var userId = int.Parse(userIdClaim);

            await _db.ExecuteAsync(
                "sp_Playlist_Delete",
                new
                {
                    playlist_id = playlistId,
                    user_id = userId
                });

            return Ok("Playlist deleted successfully.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}