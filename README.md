Controle de Estoque Fullstack

Sistema fullstack de controle de estoque desenvolvido com React (frontend) e ASP.NET Core (backend).

Funcionalidades:
- Listagem de produtos
- Cadastro de produtos
- Edição de produtos
- Exclusão de produtos
- Controle de estoque baixo
- Controle de validade
- Status automático

Tecnologias:
Frontend: React, JavaScript, CSS, Axios
Backend: C#, ASP.NET Core, Entity Framework, SQL Server

Como rodar o projeto:

Pré-requisitos:
- Node.js
- .NET SDK
- SQL Server

Backend:
cd backend
dotnet restore
dotnet ef database update
dotnet run

Frontend:
cd frontend
npm install
npm run dev

API:
GET /produtos
POST /produtos
PUT /produtos/{id}
DELETE /produtos/{id}