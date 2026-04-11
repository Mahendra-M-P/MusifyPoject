using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly MusifyDbService _db;
    private readonly JwtTokenHelper _jwtTokenHelper;

    public AuthController(MusifyDbService db, JwtTokenHelper jwtTokenHelper)
    {
        _db = db;
        _jwtTokenHelper = jwtTokenHelper;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.UserName) ||
            string.IsNullOrWhiteSpace(dto.Email) ||
            string.IsNullOrWhiteSpace(dto.Password))
        {
            return BadRequest("Username, email, and password are required.");
        }

        var hashedPassword = BCrypt.Net.BCrypt.HashPassword(dto.Password);

        try
        {
            var user = await _db.QueryFirstOrDefaultAsync<User>(
                "sp_Auth_RegisterUser",
                new
                {
                    user_name = dto.UserName,
                    email = dto.Email,
                    password_hash = hashedPassword,
                    image = dto.Image,
                    user_type = dto.UserType
                });

            return Ok(user);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
        {
            return BadRequest("Email and password are required.");
        }

        try
        {
            var user = await _db.QueryFirstOrDefaultAsync<User>(
                "sp_Auth_Login",
                new { email = dto.Email });

            if (user == null)
                return Unauthorized("User not found.");

            var isPasswordValid = BCrypt.Net.BCrypt.Verify(dto.Password, user.password_hash);

            if (!isPasswordValid)
                return Unauthorized("Invalid password.");

            var token = _jwtTokenHelper.GenerateToken(user);

            var response = new AuthResponseDto
            {
                UserId = user.user_id,
                UserName = user.user_name,
                Email = user.email,
                Image = user.image,
                IsPremium = user.is_premium,
                UserType = user.user_type,
                Token = token
            };

            return Ok(response);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}