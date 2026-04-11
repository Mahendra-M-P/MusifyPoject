public class AuthResponseDto
{
    public int UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Image { get; set; }
    public bool IsPremium { get; set; }
    public string UserType { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
}