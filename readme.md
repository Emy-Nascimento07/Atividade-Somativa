Projeto 8: Biblioteca Pessoal de Livros

Conceito: Um serviço para catalogar os livros que uma pessoa possui.

Modelo de Dados (Objeto livro ):
id : Number (único)
titulo : String
autor : String
genero : String

Endpoints Essenciais (CRUD):

i. POST /livros - Adiciona um novo livro.
ii. GET /livros - Lista todos os livros.
iii. GET /livros/:id - Busca um livro específico por ID.
iv. PUT /livros/:id - Atualiza um livro por ID.
v. DELETE /livros/:id - Deleta um livro por ID.


Endpoint de Desafio:
GET /livros/autor/:nomeDoAutor - Retorna todos os livros de um autor específico.