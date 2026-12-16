using AutoMapper;
using CrossCutting.CQRS.Commands;
using CrossCutting.CQRS.Commands.Create;
using CrossCutting.CQRS.Queries;
using Domain.Entities;
using Repository.UnitOfWork.Abstractions;

namespace xUnit.Test.CrossCutting.CQRS;

public sealed class CqrsCommandHandlerTests
{
    [Fact]
    public async Task GetAllHandler_ReturnsRepositoryResults()
    {
        var expected = new[] { new Usuario(), new Usuario() };
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        repository.Setup(item => item.GetAll()).ReturnsAsync(expected);
        var unitOfWork = CreateUnitOfWork(repository);
        var sut = new GetAllQueryHandler<Usuario>(unitOfWork.Object);

        var result = await sut.Handle(new GetAllQuery<Usuario>(new Usuario()), CancellationToken.None);

        Assert.Same(expected, result);
    }

    [Fact]
    public async Task GetByIdHandler_MapsQueryAndReturnsMatchingEntity()
    {
        var queryEntity = new Usuario();
        var mapped = new Usuario();
        var expected = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        repository.Setup(item => item.Get(mapped.Id)).ReturnsAsync(expected);
        var unitOfWork = CreateUnitOfWork(repository);
        var mapper = new Mock<IMapper>();
        mapper.Setup(item => item.Map<Usuario>(It.IsAny<object>())).Returns(mapped);
        var sut = new GetByIdQueryHandler<Usuario>(unitOfWork.Object, mapper.Object);

        var result = await sut.Handle(new GetByIdQuery<Usuario>(queryEntity), CancellationToken.None);

        Assert.Same(expected, result);
        repository.Verify(item => item.Get(mapped.Id), Times.Once);
    }

    [Fact]
    public async Task CreateHandler_MapsInsertsAndCommitsEntity()
    {
        var entity = new Usuario();
        var mapped = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        var unitOfWork = CreateUnitOfWork(repository);
        var mapper = new Mock<IMapper>();
        mapper.Setup(item => item.Map<Usuario>(It.IsAny<object>())).Returns(mapped);
        repository.Setup(item => item.Insert(mapped)).Returns(Task.CompletedTask);
        unitOfWork.Setup(item => item.CommitAsync()).Returns(Task.CompletedTask);
        var sut = new CreateCommandHandler<Usuario>(unitOfWork.Object, mapper.Object);

        var result = await sut.Handle(new CreateCommand<Usuario>(entity), CancellationToken.None);

        Assert.Same(mapped, result);
        repository.Verify(item => item.Insert(mapped), Times.Once);
        unitOfWork.Verify(item => item.CommitAsync(), Times.Once);
    }

    [Fact]
    public async Task DeleteHandler_WhenEntityExists_DeletesAndCommits()
    {
        var entity = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        var unitOfWork = CreateUnitOfWork(repository);
        var mapper = CreateMapper(entity);
        repository.Setup(item => item.Get(entity.Id)).ReturnsAsync(entity);
        repository.Setup(item => item.Delete(entity.Id)).Returns(Task.CompletedTask);
        unitOfWork.Setup(item => item.CommitAsync()).Returns(Task.CompletedTask);
        var sut = new DeleteCommandHandler<Usuario>(unitOfWork.Object, mapper.Object);

        var result = await sut.Handle(new DeleteCommand<Usuario>(entity), CancellationToken.None);

        Assert.Same(entity, result);
        repository.Verify(item => item.Delete(entity.Id), Times.Once);
        unitOfWork.Verify(item => item.CommitAsync(), Times.Once);
    }

    [Fact]
    public async Task DeleteHandler_WhenEntityIsMissing_ThrowsAndDoesNotCommit()
    {
        var entity = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        var unitOfWork = CreateUnitOfWork(repository);
        repository.Setup(item => item.Get(entity.Id)).ReturnsAsync((Usuario?)null);
        var sut = new DeleteCommandHandler<Usuario>(unitOfWork.Object, CreateMapper(entity).Object);

        await Assert.ThrowsAsync<InvalidOperationException>(
            () => sut.Handle(new DeleteCommand<Usuario>(entity), CancellationToken.None));

        unitOfWork.Verify(item => item.CommitAsync(), Times.Never);
    }

    [Fact]
    public async Task UpdateHandler_WhenEntityExists_UpdatesAndCommits()
    {
        var entity = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        var unitOfWork = CreateUnitOfWork(repository);
        repository.Setup(item => item.Get(entity.Id)).ReturnsAsync(entity);
        repository.Setup(item => item.Update(entity)).Returns(Task.CompletedTask);
        unitOfWork.Setup(item => item.CommitAsync()).Returns(Task.CompletedTask);
        var sut = new UpdateCommandHandler<Usuario>(unitOfWork.Object, CreateMapper(entity).Object);

        var result = await sut.Handle(new UpdateCommand<Usuario>(entity), CancellationToken.None);

        Assert.Same(entity, result);
        repository.Verify(item => item.Update(entity), Times.Once);
        unitOfWork.Verify(item => item.CommitAsync(), Times.Once);
    }

    [Fact]
    public async Task UpdateHandler_WhenEntityIsMissing_ThrowsAndDoesNotCommit()
    {
        var entity = new Usuario();
        var repository = new Mock<IUnitOfWorkRepository<Usuario>>();
        var unitOfWork = CreateUnitOfWork(repository);
        repository.Setup(item => item.Get(entity.Id)).ReturnsAsync((Usuario?)null);
        var sut = new UpdateCommandHandler<Usuario>(unitOfWork.Object, CreateMapper(entity).Object);

        await Assert.ThrowsAsync<InvalidOperationException>(
            () => sut.Handle(new UpdateCommand<Usuario>(entity), CancellationToken.None));

        unitOfWork.Verify(item => item.CommitAsync(), Times.Never);
    }

    private static Mock<IUnitOfWork<Usuario>> CreateUnitOfWork(Mock<IUnitOfWorkRepository<Usuario>> repository)
    {
        var unitOfWork = new Mock<IUnitOfWork<Usuario>>();
        unitOfWork.SetupGet(item => item.Repository).Returns(repository.Object);
        return unitOfWork;
    }

    private static Mock<IMapper> CreateMapper(Usuario entity)
    {
        var mapper = new Mock<IMapper>();
        mapper.Setup(item => item.Map<Usuario>(It.IsAny<object>())).Returns(entity);
        return mapper;
    }
}
