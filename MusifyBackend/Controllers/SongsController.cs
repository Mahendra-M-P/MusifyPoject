using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class SongsController : ControllerBase
{
    private readonly MusifyDbService _db;
    private readonly CloudinaryService _cloudinaryService;

    public SongsController(MusifyDbService db, CloudinaryService cloudinaryService)
    {
        _db = db;
        _cloudinaryService = cloudinaryService;
    }

    [HttpGet("approved")]
    public async Task<IActionResult> GetAllApproved()
    {
        try
        {
            var songs = await _db.QueryAsync<dynamic>("sp_Song_GetAllApproved");

            var result = songs.Select(s => new
            {
                id = s.song_id,
                title = s.title,
                artist = s.stage_name,
                image = s.cover_image_url,
                audio = s.audio_url,
                durationSeconds = s.duration_seconds,
                description = s.description
            });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("{songId}")]
    public async Task<IActionResult> GetById(int songId)
    {
        try
        {
            var song = await _db.QueryFirstOrDefaultAsync<Song>(
                "sp_Song_GetById",
                new { song_id = songId });

            if (song == null)
                return NotFound("Song not found.");

            return Ok(song);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] string keyword)
    {
        if (string.IsNullOrWhiteSpace(keyword))
            return BadRequest("Keyword is required.");

        try
        {
            var songs = await _db.QueryAsync<Song>(
                "sp_Song_Search",
                new { keyword });

            return Ok(songs);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("trending")]
    public async Task<IActionResult> GetTrending()
    {
        try
        {
            var songs = await _db.QueryAsync<Song>("sp_Song_GetTrending");
            return Ok(songs);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize(Roles = "Artist")]
    [HttpPost("upload")]
    public async Task<IActionResult> Upload(SongUploadDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
            return BadRequest("Title is required.");

        if (string.IsNullOrWhiteSpace(dto.AudioUrl))
            return BadRequest("AudioUrl is required.");

        if (dto.DurationSeconds <= 0)
            return BadRequest("DurationSeconds must be greater than 0.");

        if (dto.LanguageId <= 0)
            return BadRequest("Valid LanguageId is required.");

        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var artist = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_GetProfile",
                new { user_id = userId });

            if (artist == null)
                return BadRequest("User profile not found.");

            if (artist.artist_id == null)
            {
                var stageName = (string?)artist.user_name ?? User.Identity?.Name ?? "Artist";
                var userImage = (string?)artist.image;

                await _db.ExecuteAsync(
                    "sp_Artist_CreateProfile",
                    new
                    {
                        user_id = userId,
                        stage_name = stageName,
                        bio = "Artist profile auto-created.",
                        image = userImage
                    });

                artist = await _db.QueryFirstOrDefaultAsync<dynamic>(
                    "sp_User_GetProfile",
                    new { user_id = userId });
            }

            if (artist == null || artist.artist_id == null)
                return BadRequest("Artist profile not found.");

            var song = await _db.QueryFirstOrDefaultAsync<Song>(
                "sp_Song_Upload",
                new
                {
                    artist_id = (int)artist.artist_id,
                    title = dto.Title,
                    description = dto.Description,
                    cover_image_url = dto.CoverImageUrl,
                    audio_url = dto.AudioUrl,
                    duration_seconds = dto.DurationSeconds,
                    language_id = dto.LanguageId
                });

            if (song != null && dto.CategoryIds != null && dto.CategoryIds.Any())
            {
                foreach (var categoryId in dto.CategoryIds)
                {
                    await _db.ExecuteAsync(
                        "sp_Song_AddCategory",
                        new
                        {
                            song_id = song.song_id,
                            category_id = categoryId
                        });
                }
            }

            return Ok(song);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize(Roles = "Artist")]
    [HttpPost("upload-with-files")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> UploadWithFiles([FromForm] SongUploadWithFilesDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
            return BadRequest("Title is required.");

        if (dto.AudioFile == null || dto.AudioFile.Length == 0)
            return BadRequest("AudioFile is required.");

        if (dto.DurationSeconds <= 0)
            return BadRequest("DurationSeconds must be greater than 0.");

        if (dto.LanguageId <= 0)
            return BadRequest("Valid LanguageId is required.");

        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var artist = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_GetProfile",
                new { user_id = userId });

            if (artist == null)
                return BadRequest("User profile not found.");

            if (artist.artist_id == null)
            {
                var stageName = (string?)artist.user_name ?? User.Identity?.Name ?? "Artist";
                var userImage = (string?)artist.image;

                await _db.ExecuteAsync(
                    "sp_Artist_CreateProfile",
                    new
                    {
                        user_id = userId,
                        stage_name = stageName,
                        bio = "Artist profile auto-created.",
                        image = userImage
                    });

                artist = await _db.QueryFirstOrDefaultAsync<dynamic>(
                    "sp_User_GetProfile",
                    new { user_id = userId });
            }

            if (artist == null || artist.artist_id == null)
                return BadRequest("Artist profile not found.");

            var coverImageUrl = dto.CoverImage != null
                ? await _cloudinaryService.UploadImageAsync(dto.CoverImage)
                : null;

            var audioUrl = await _cloudinaryService.UploadAudioAsync(dto.AudioFile);

            var song = await _db.QueryFirstOrDefaultAsync<Song>(
                "sp_Song_Upload",
                new
                {
                    artist_id = (int)artist.artist_id,
                    title = dto.Title,
                    description = dto.Description,
                    cover_image_url = coverImageUrl,
                    audio_url = audioUrl,
                    duration_seconds = dto.DurationSeconds,
                    language_id = dto.LanguageId
                });

            if (song != null && dto.CategoryIds != null && dto.CategoryIds.Any())
            {
                foreach (var categoryId in dto.CategoryIds)
                {
                    await _db.ExecuteAsync(
                        "sp_Song_AddCategory",
                        new
                        {
                            song_id = song.song_id,
                            category_id = categoryId
                        });
                }
            }

            return Ok(song);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpPost("{songId}/play")]
    public async Task<IActionResult> RecordPlay(int songId)
    {
        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            await _db.ExecuteAsync(
                "sp_Song_RecordPlay",
                new
                {
                    user_id = userId,
                    song_id = songId
                });

            return Ok("Play recorded.");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpPost("{songId}/download")]
    public async Task<IActionResult> DownloadSong(int songId)
    {
        if (songId <= 0)
            return BadRequest("Valid songId is required.");

        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            await _db.ExecuteAsync(
                "sp_DownloadSong",
                new
                {
                    user_id = userId,
                    song_id = songId
                });

            return Ok(new { message = "Song downloaded successfully." });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpGet("my-downloads")]
    public async Task<IActionResult> GetMyDownloads()
    {
        try
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var downloads = await _db.QueryAsync<dynamic>(
                "sp_User_GetDownloads",
                new { user_id = userId });

            var result = downloads.Select(d => new
            {
                id = d.song_id,
                title = d.title,
                artist = d.stage_name,
                image = d.cover_image_url,
                audio = d.audio_url,
                durationSeconds = d.duration_seconds,
                downloadedAt = d.downloaded_at,
                languageName = d.language_name
            });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}