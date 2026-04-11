public class Song
{
    public int song_id { get; set; }
    public int artist_id { get; set; }
    public string title { get; set; } = string.Empty;
    public string? description { get; set; }
    public string? cover_image_url { get; set; }
    public string audio_url { get; set; } = string.Empty;
    public int duration_seconds { get; set; }
    public int language_id { get; set; }
    public string approval_status { get; set; } = string.Empty;
    public bool is_published { get; set; }
    public long total_plays { get; set; }
    public long total_likes { get; set; }
    public long total_downloads { get; set; }
    public DateTime created_at { get; set; }
    public DateTime? updated_at { get; set; }

    public string? stage_name { get; set; }
    public string? language_name { get; set; }
}