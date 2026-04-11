public class Artist
{
    public int artist_id { get; set; }
    public int user_id { get; set; }
    public string stage_name { get; set; } = string.Empty;
    public string? bio { get; set; }
    public string? image { get; set; }
    public DateTime created_at { get; set; }
}