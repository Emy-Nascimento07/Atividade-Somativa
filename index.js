import express from "express";

const app = express();
const PORT = 3000;
let proximoId = 6;

//ESSESNCIAS:
//GET
//POST
//PUT
//DELETE

//OPCIONAL:
//PATCH

// Middleware para "ensinar" o Express a lidar com JSON
app.use(express.json());

let livros = [
  { id: 1, nome: "Dom Casmurro", autor: "Machado de Assis", genero: "Romance" },
  { id: 2, nome: "É assim que acaba", autor: "Colleen Hoover", genero: "Romance" },
  { id: 3, nome: "O menino do pijama listrado", autor: "John Boyne", genero: "Fábula" },
  { id: 4, nome: "Diário de Um Banana", autor: "Jeff Kiney", genero: "Ficção" },
  { id: 5, nome: "Harry Potter", autor: "J. K. Rowlling", genero: "Aventura" }
];


// GET – pegar todos os livros
app.get("/livros", (req, res) => {
  res.json(livros);
});

// GET - Pegar um livro específico pelo ID
app.get("/livros/:id", (req, res) => {
  const id = Number(req.params.id);
  const livro = livros.find((livro) => livro.id === id);

  if (livro) {
    res.json(livro);
  } else {
    res.status(404).json({ mensagem: "Livro não encontrado" });
  }
});

// POST – adicionar novo livro
app.post("/livros", (req, res) => {
  const NovoLivro = req.body;

  // Lógica para atribuir um novo ID ao livro
  NovoLivro.id = proximoId++;

  livros.push(NovoLivro);

  res
    .status(201)
    .json({ mensagem: "Livro adicionado com sucesso!" });
});



// PUT – modificar um livro
app.put("/livros/:id", (req, res) => {
  const id = Number(req.params.id);
  const livroIndex = livros.findIndex((livro) => livro.id === id);

  if (livroIndex !== -1) {
    const { nome, autor, genero } = req.body;
    livros[livroIndex] = {
      id,
      nome,
      autor,
      genero,
    };
    res.json({ mensagem: "Livro atualizado com sucesso!"});
  } else {
    res.status(404).json({ mensagem: "Livro não encontrado para ser atualizado." });
  }
});


// DELETE – remover livro por ID
app.delete("/livros/:id", (req, res) => {
  const id = Number(req.params.id);

  livros = livros.filter((livro) => livro.id !== id);

  res.json({ mensagem: "Livro removido com sucesso!" });
});

// Endpoint de Desafio: Retornar livros de um autor específico
app.get("/livros/autor/:autor", (req, res) => {
  const autor = req.params.autor;
  const livrosDoAutor = livros.filter((livro) => livro.autor === autor);

  if (livrosDoAutor.length > 0) {
    res.json(livrosDoAutor);
  } else {
    res.status(404).json({ mensagem: "Nenhum livro encontrado para esse autor" });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});