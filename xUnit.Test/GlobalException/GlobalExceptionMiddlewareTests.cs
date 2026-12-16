using GlobalException.CustomExceptions.Core;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace xUnit.Test.GlobalException;

public sealed class GlobalExceptionMiddlewareTests
{
    [Fact]
    public async Task InvokeAsync_CustomException_UsesItsStatusAndMessage()
    {
        var context = CreateContext();
        var middleware = CreateMiddleware(_ => throw new CustomException("business error", StatusCodes.Status403Forbidden));

        await middleware.InvokeAsync(context);

        Assert.Equal(StatusCodes.Status403Forbidden, context.Response.StatusCode);
        Assert.Contains("business error", await ReadBody(context));
    }

    [Fact]
    public async Task InvokeAsync_ArgumentException_ReturnsBadRequest()
    {
        var context = CreateContext();
        var middleware = CreateMiddleware(_ => throw new ArgumentException("bad argument"));

        await middleware.InvokeAsync(context);

        Assert.Equal(StatusCodes.Status400BadRequest, context.Response.StatusCode);
        Assert.Contains("bad argument", await ReadBody(context));
    }

    [Fact]
    public async Task InvokeAsync_UnexpectedException_ReturnsGenericServerError()
    {
        var context = CreateContext();
        var middleware = CreateMiddleware(_ => throw new NotSupportedException());

        await middleware.InvokeAsync(context);

        Assert.Equal(StatusCodes.Status500InternalServerError, context.Response.StatusCode);
        Assert.Contains("erro inesperado", (await ReadBody(context)).ToLowerInvariant());
    }

    [Fact]
    public async Task InvokeAsync_SuccessfulRequest_ContinuesPipeline()
    {
        var context = CreateContext();
        var nextCalled = false;
        var middleware = CreateMiddleware(_ =>
        {
            nextCalled = true;
            return Task.CompletedTask;
        });

        await middleware.InvokeAsync(context);

        Assert.True(nextCalled);
        Assert.Equal(StatusCodes.Status200OK, context.Response.StatusCode);
    }

    private static global::GlobalException.GlobalExceptionMiddleware CreateMiddleware(RequestDelegate next) =>
        new(next, Mock.Of<ILogger<global::GlobalException.GlobalExceptionMiddleware>>());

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
