using Microsoft.AspNetCore.Http;

public class SongUploadWithFilesDto
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public IFormFile? CoverImage { get; set; }
    public IFormFile AudioFile { get; set; } = default!;
    public int DurationSeconds { get; set; }
    public int LanguageId { get; set; }
    public List<int>? CategoryIds { get; set; }
}