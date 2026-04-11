using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly MusifyDbService _db;

    public UserController(MusifyDbService db)
    {
        _db = db;
    }

    [Authorize]
    [HttpPost("activate-premium")]
    public async Task<IActionResult> ActivatePremium([FromBody] ActivatePremiumDto dto)
    {
        if (dto == null || dto.PlanDays <= 0)
            return BadRequest("Valid planDays is required.");

        try
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrWhiteSpace(userIdClaim))
                return Unauthorized("Invalid token.");

            var userId = int.Parse(userIdClaim);

            var result = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_ActivatePremium",
                new
                {
                    user_id = userId,
                    plan_days = dto.PlanDays
                });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [Authorize]
    [HttpGet("profile")]
    public async Task<IActionResult> GetProfile()
    {
        try
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrWhiteSpace(userIdClaim))
                return Unauthorized("Invalid token.");

            var userId = int.Parse(userIdClaim);

            var profile = await _db.QueryFirstOrDefaultAsync<dynamic>(
                "sp_User_GetProfile",
                new { user_id = userId });

            if (profile == null)
                return NotFound("User not found.");

            return Ok(profile);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}

public class ActivatePremiumDto
{
    public int PlanDays { get; set; }
}