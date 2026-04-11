using System.Data;
using Dapper;
using Microsoft.Data.SqlClient;

public class MusifyDbService
{
    private readonly string _connectionString;

    public MusifyDbService(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("DefaultConnection is missing.");
    }

    private IDbConnection CreateConnection()
    {
        return new SqlConnection(_connectionString);
    }

    public async Task<T?> QueryFirstOrDefaultAsync<T>(string procedure, object? parameters = null)
    {
        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<T>(
            procedure,
            parameters,
            commandType: CommandType.StoredProcedure
        );
    }

    public async Task<IEnumerable<T>> QueryAsync<T>(string procedure, object? parameters = null)
    {
        using var connection = CreateConnection();
        return await connection.QueryAsync<T>(
            procedure,
            parameters,
            commandType: CommandType.StoredProcedure
        );
    }

    public async Task<int> ExecuteAsync(string procedure, object? parameters = null)
    {
        using var connection = CreateConnection();
        return await connection.ExecuteAsync(
            procedure,
            parameters,
            commandType: CommandType.StoredProcedure
        );
    }
}