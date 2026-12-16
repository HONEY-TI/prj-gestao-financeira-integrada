using AppHost.Resources.Groups;

var builder = DistributedApplication.CreateBuilder(args);

builder.AddResourceGroups();

builder.Build().Run();
