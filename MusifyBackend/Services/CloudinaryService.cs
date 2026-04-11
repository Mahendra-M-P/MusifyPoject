using CloudinaryDotNet;
using CloudinaryDotNet.Actions;

public class CloudinaryService
{
    private readonly Cloudinary _cloudinary;

    public CloudinaryService(IConfiguration configuration)
    {
        var cloudName = configuration["CloudinarySettings:CloudName"];
        var apiKey = configuration["CloudinarySettings:ApiKey"];
        var apiSecret = configuration["CloudinarySettings:ApiSecret"];

        if (string.IsNullOrWhiteSpace(cloudName) ||
            string.IsNullOrWhiteSpace(apiKey) ||
            string.IsNullOrWhiteSpace(apiSecret))
        {
            throw new InvalidOperationException("Cloudinary settings are missing in appsettings.json.");
        }

        var account = new Account(cloudName, apiKey, apiSecret);
        _cloudinary = new Cloudinary(account);
    }

    public async Task<string?> UploadImageAsync(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return null;

        await using var stream = file.OpenReadStream();

        var uploadParams = new ImageUploadParams
        {
            File = new FileDescription(file.FileName, stream),
            Folder = "musify/images",
            UseFilename = true,
            UniqueFilename = true,
            Overwrite = false
        };

        var result = await _cloudinary.UploadAsync(uploadParams);

        if (result.Error != null)
            throw new Exception($"Image upload failed: {result.Error.Message}");

        if (result.SecureUrl == null)
            throw new Exception("Image upload failed: secure URL not returned.");

        return result.SecureUrl.ToString();
    }

    public async Task<string?> UploadAudioAsync(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return null;

        await using var stream = file.OpenReadStream();

        var extension = Path.GetExtension(file.FileName)?.ToLowerInvariant();

        if (extension != ".mp3" &&
            extension != ".wav" &&
            extension != ".m4a" &&
            extension != ".aac" &&
            extension != ".ogg" &&
            extension != ".flac")
        {
            throw new Exception("Only audio files like mp3, wav, m4a, aac, ogg, flac are allowed.");
        }

        var uploadParams = new VideoUploadParams
        {
            File = new FileDescription(file.FileName, stream),
            Folder = "musify/audio",
            UseFilename = true,
            UniqueFilename = true,
            Overwrite = false
        };

        var result = await _cloudinary.UploadAsync(uploadParams);

        if (result.Error != null)
            throw new Exception($"Audio upload failed: {result.Error.Message}");

        if (result.SecureUrl == null)
            throw new Exception("Audio upload failed: secure URL not returned.");

        return result.SecureUrl.ToString();
    }
}