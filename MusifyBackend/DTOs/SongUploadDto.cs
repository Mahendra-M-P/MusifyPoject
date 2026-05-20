public class SongUploadDto
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? CoverImageUrl { get; set; }
    public string AudioUrl { get; set; } = string.Empty;
    public int DurationSeconds { get; set; }
    public int LanguageId { get; set; }
    public List<int>? CategoryIds { get; set; }
}