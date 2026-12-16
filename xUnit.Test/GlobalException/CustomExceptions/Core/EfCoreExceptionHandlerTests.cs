using GlobalException.CustomExceptions.Core;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace xUnit.Test.GlobalException.CustomExceptions.Core;

public sealed class EfCoreExceptionHandlerTests
{
    [Fact]
    public async Task HandleAsync_ConcurrencyConflict_WritesConflictResponse()
    {
        var context = CreateContext();

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new DbUpdateConcurrencyException("conflict"),
            Mock.Of<ILogger>());

        Assert.True(handled);
        Assert.Equal(StatusCodes.Status409Conflict, context.Response.StatusCode);
        Assert.Contains("alterado ou removido", await ReadBody(context));
    }

    [Theory]
    [InlineData(true, StatusCodes.Status400BadRequest)]
    [InlineData(false, StatusCodes.Status500InternalServerError)]
    public async Task HandleAsync_DatabaseUpdateFailure_ReturnsExpectedResponse(bool foreignKey, int expectedStatus)
    {
        var context = CreateContext();
        var innerException = foreignKey ? new Exception("FOREIGN KEY constraint") : new Exception("database unavailable");

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new DbUpdateException("update failed", innerException),
            Mock.Of<ILogger>());

        Assert.True(handled);
        Assert.Equal(expectedStatus, context.Response.StatusCode);
        Assert.Contains("error", await ReadBody(context));
    }

    [Fact]
    public async Task HandleAsync_InvalidOperation_ReturnsNotFound()
    {
        var context = CreateContext();

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new InvalidOperationException(),
            Mock.Of<ILogger>());

        Assert.True(handled);
        Assert.Equal(StatusCodes.Status404NotFound, context.Response.StatusCode);
    }

    [Fact]
    public async Task HandleAsync_NullReference_ReturnsInternalServerError()
    {
        var context = CreateContext();

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new NullReferenceException(),
            Mock.Of<ILogger>());

        Assert.True(handled);
        Assert.Equal(StatusCodes.Status500InternalServerError, context.Response.StatusCode);
    }

    [Fact]
    public async Task HandleAsync_ArgumentException_ReturnsBadRequestWithMessage()
    {
        var context = CreateContext();

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new ArgumentException("invalid input"),
            Mock.Of<ILogger>());

        Assert.True(handled);
        Assert.Equal(StatusCodes.Status400BadRequest, context.Response.StatusCode);
        Assert.Contains("invalid input", await ReadBody(context));
    }

    [Fact]
    public async Task HandleAsync_UnhandledException_ReturnsFalseWithoutWritingResponse()
    {
        var context = CreateContext();

        var handled = await EfCoreExceptionHandler.HandleAsync(
            context,
            new NotSupportedException(),
            Mock.Of<ILogger>());

        Assert.False(handled);
        Assert.Equal(StatusCodes.Status200OK, context.Response.StatusCode);
        Assert.Equal(0, context.Response.Body.Length);
    }

    private static DefaultHttpContext CreateContext()
    {
        var context = new DefaultHttpContext();
        context.Response.Body = new MemoryStream();
        return context;
    }

    private static async Task<string> ReadBody(HttpContext context)
    {
        context.Response.Body.Position = 0;
        using var reader = new StreamReader(context.Response.Body);
        return await reader.ReadToEndAsync();
    }
}
