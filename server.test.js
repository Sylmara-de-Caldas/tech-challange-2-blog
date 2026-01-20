const request = require('supertest');
const app = require('./server');

describe('Testes de Integração da API de Blog', () => {
  
  it('Deve listar todos os posts (GET /posts)', async () => {
    const response = await request(api).get('/posts');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('Deve criar um novo post com sucesso (POST /posts)', async () => {
    const novoPost = {
      title: "Post de Teste Unitário",
      content: "Conteúdo gerado pelo Jest",
      author: "Robô de Testes"
    };

    const response = await request(api)
      .post('/posts')
      .send(novoPost);

    expect(response.status).toBe(201);
    expect(response.body.title).toBe(novoPost.title);
  });

  it('Deve retornar 404 para um post inexistente (GET /posts/:id)', async () => {
    const response = await request(api).get('/posts/9999');
    expect(response.status).toBe(404);
  });
});