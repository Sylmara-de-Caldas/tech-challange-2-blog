const express = require('express');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// 1. POST /posts - Criação de Postagens
app.post('/posts', async (req, res) => {
  const { title, description, content, author } = req.body;
  try {
    const newPost = await prisma.post.create({
      data: { title, description, content, author },
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ error: "Erro ao criar postagem", details: error.message });
  }
});

// 2. GET /posts/search - Busca de Posts 
app.get('/posts/search', async (req, res) => {
  const { term } = req.query;
  try {
    const posts = await prisma.post.findMany({
      where: {
        OR: [
          { title: { contains: term, mode: 'insensitive' } },
          { content: { contains: term, mode: 'insensitive' } },
        ],
      },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Erro na busca" });
  }
});

// 3. GET /posts - Lista todas as postagens
app.get('/posts', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar posts" });
  }
});

// 4. GET /posts/:id - Leitura de Post específico
app.get('/posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
    });
    if (!post) return res.status(404).json({ error: "Post não encontrado" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar post" });
  }
});

// 5. PUT /posts/:id - Edição de Postagem
app.put('/posts/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content, description, author } = req.body;
  try {
    const updatedPost = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { title, content, description, author },
    });
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ error: "Erro ao atualizar post" });
  }
});

// 6. DELETE /posts/:id - Exclusão de Postagem
app.delete('/posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.post.delete({
      where: { id: parseInt(id) },
    });
    res.status(204).send(); // Sucesso sem conteúdo
  } catch (error) {
    res.status(400).json({ error: "Erro ao excluir post" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});

module.exports = app;