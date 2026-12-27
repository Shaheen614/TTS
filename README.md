# Helpdesk ticket tracker
ASP.NET Core 10 Web API, Entity Framework Core, SQLite and Angular.

Features: create, view, edit and delete tickets; search by title; filter by status.

## Run the API
    cd api
    dotnet run --urls http://localhost:5000

## Run the web app (second terminal)
Needs Node.js and the Angular CLI (`npm install -g @angular/cli`).
Do this once, from the project root, to add Angular's standard files around the source here:

    mv web web-src
    ng new web --defaults --skip-git
    cp -r web-src/. web/
    rm -r web-src web/src/app/app.spec.ts

Then:

    cd web
    ng serve --proxy-config proxy.conf.json

Open http://localhost:4200.

## Not yet included
Login and roles, comments, pagination, unit tests.
