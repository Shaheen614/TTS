# Helpdesk ticket tracker
ASP.NET Core 10 Web API, Entity Framework Core, SQLite and Angular.

Features: create, view, edit and delete tickets; search by title; filter by status.

## Run the API
    cd api
    dotnet run --urls http://localhost:5000

## Run the web app (second terminal)
Needs Node.js.

    cd web
    npm install
    npm start -- --proxy-config proxy.conf.json

Open http://localhost:4200.

## Not yet included
Login and roles, comments, pagination, unit tests.
