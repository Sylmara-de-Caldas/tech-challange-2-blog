# 📚 Blog Educacional API - Tech Challenge

Esta é uma API REST robusta desenvolvida para a gestão de postagens em um blog educacional. O projeto utiliza tecnologias modernas de containerização, mapeamento objeto-relacional (ORM) e automação de testes.

## 🛠️ Tecnologias Utilizadas

- **Runtime:** Node.js v20
- **Framework Web:** Express
- **Banco de Dados:** PostgreSQL 16
- **ORM:** Prisma (v5.22.0)
- **Containerização:** Docker & Docker Compose
- **Testes:** Jest & Supertest
- **CI/CD:** GitHub Actions

## 🏗️ Arquitetura do Projeto

A aplicação utiliza o **Prisma** como ponte entre o código JavaScript e o banco de dados PostgreSQL, garantindo tipagem e segurança nas operações de CRUD dentro de um ambiente isolado via Docker.



## 🚀 Como Executar o Projeto

### Pré-requisitos
- Docker e Docker Compose instalados.
- Ambiente Linux/Ubuntu ou WSL2.

### Passo a Passo
1. **Clonar o Repositório:**
   ```bash
   git clone <https://github.com/Sylmara-de-Caldas/tech-challange-2-blog.git>
   cd TechChallange2

2. **Subir os Containers:**
   Este comando criará a API e o Banco de Dados automaticamente em segundo plano.
   ```bash
   docker-compose up --build -d

3. **Sincronizar o Banco de Dados:**
   Com os containers ativos, execute o comando abaixo para que o Prisma crie automaticamente as tabelas e colunas no PostgreSQL:
   ```bash
   docker-compose exec app npx prisma db push

   ---

**Dica técnica:** Lembre-se que este comando deve ser rodado sempre que você fizer qualquer alteração no arquivo `schema.prisma`. 

Deseja agora o próximo bloco, que seria a **Documentação da API (Endpoints)**?

---

## 🧪 4. Qualidade e Cobertura de Testes

O projeto garante a estabilidade das funções críticas através de testes de integração utilizando **Jest** e **Supertest**. A cobertura foca nos requisitos de criação, listagem, busca e tratamento de erros, garantindo que a lógica de negócio permaneça íntegra após alterações.

**Para rodar a suíte de testes dentro do container:**
```bash
docker-compose exec app npm test
```

**Nota** : Os testes validam os endpoints REST, verificando códigos de status (200, 201, 204, 404) e a estrutura dos dados retornados pelo banco de dados.

## ⚙️ 5. CI/CD (GitHub Actions)

A automação de integração contínua está configurada no diretório `.github/workflows/ci.yml`. O workflow é acionado automaticamente em cada `push` para o repositório, garantindo que o código passe pelos seguintes estágios:

1. **Setup:** Instalação da versão correta do Node.js (v20).
2. **Build:** Instalação limpa de todas as dependências do projeto.
3. **Prisma Generate:** Geração dos artefatos do Prisma Client para garantir a integração com o banco.
4. **Validation:** Verificação de sintaxe e execução de testes automatizados para prevenir regressões de código.

---
Desenvolvido por **Sylmara** como entrega do Tech Challenge.

