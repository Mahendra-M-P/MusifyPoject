public class User
{
    public int user_id { get; set; }
    public string user_name { get; set; } = string.Empty;
    public string email { get; set; } = string.Empty;
    public string password_hash { get; set; } = string.Empty;
    public string? image { get; set; }
    public bool is_premium { get; set; }
    public string user_type { get; set; } = string.Empty;
    public DateTime created_at { get; set; }
}