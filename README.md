# Pineapple Co - Gestao de Infraestrutura de TI

Prototipo academico web para gerenciamento simples da arquitetura tecnologica da Pineapple Co.

O sistema foi adaptado a partir de uma base CRUD existente em Node.js, Express, MySQL, HTML, CSS e JavaScript puro. A proposta e manter a arquitetura MVC original e transformar os modulos da pizzaria em um prototipo navegavel de gestao de TI.

## Funcionalidades

- Dashboard com contadores de equipamentos, servidores, chamados e usuarios.
- CRUD de equipamentos.
- CRUD de servidores.
- CRUD de usuarios.
- CRUD de chamados.
- Pagina estatica com a topologia geral da rede.

## Stack

- Node.js
- Express
- MySQL
- HTML
- CSS
- JavaScript

Nao utiliza Docker, servicos em nuvem, autenticacao avancada ou dependencias alem das ja usadas no projeto original.

## Estrutura

```text
backend/
  controllers/
  models/
  routes/
  db.js
  server.js

frontend/
  index.html
  script.js
  style.css

database.sql
database/database.sql
```

## Banco de dados

O script `database.sql` cria o banco `pineapple_co`, as tabelas necessarias e dados de demonstracao.

Tabelas:

- `usuarios`
- `equipamentos`
- `servidores`
- `chamados`

Campos principais:

```sql
usuarios (
  id,
  nome,
  email,
  cargo,
  departamento
)

equipamentos (
  id,
  nome,
  tipo,
  ip,
  status
)

servidores (
  id,
  nome,
  funcao,
  sistema_operacional,
  ip
)

chamados (
  id,
  titulo,
  descricao,
  status,
  data_abertura
)
```

Status de chamados:

- Aberto
- Em Atendimento
- Resolvido
- Fechado

Status de equipamentos:

- Ativo
- Em Manutencao
- Inativo

## Dados de demonstracao

O script inclui exemplos coerentes com o projeto da Pineapple Co:

- Switch Master
- Cisco ISR 4331
- Servidor ERP
- Servidor Banco de Dados
- Servidor Web
- Servidor Administracao de Rede
- Computadores de RH e TI
- Usuarios de RH, TI, Administracao e Engenharia
- Chamados de conectividade, inventario e servidores

## Configuracao

No backend, crie ou ajuste o arquivo `backend/.env` com os dados locais do MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=pineapple_co
PORT=3000
```

O arquivo `.env` e ignorado pelo `.gitignore`.

## Como executar

1. Importe o banco no MySQL:

```bash
mysql -u root -p < database.sql
```

2. Instale as dependencias do backend:

```bash
cd backend
npm install
```

3. Inicie o servidor:

```bash
npm start
```

4. Acesse no navegador:

```text
http://localhost:3000
```

## Rotas da API

```text
GET    /api/health
GET    /api/dashboard

GET    /api/usuarios
GET    /api/usuarios/:id
POST   /api/usuarios
PUT    /api/usuarios/:id
DELETE /api/usuarios/:id

GET    /api/equipamentos
GET    /api/equipamentos/:id
POST   /api/equipamentos
PUT    /api/equipamentos/:id
DELETE /api/equipamentos/:id

GET    /api/servidores
GET    /api/servidores/:id
POST   /api/servidores
PUT    /api/servidores/:id
DELETE /api/servidores/:id

GET    /api/chamados
GET    /api/chamados/:id
POST   /api/chamados
PUT    /api/chamados/:id
DELETE /api/chamados/:id
```

## O que foi reaproveitado

- Estrutura MVC do backend.
- Express como servidor principal.
- Conexao MySQL com `mysql2/promise`.
- CRUDs de listagem, cadastro, edicao e remocao.
- Frontend em pagina unica com navegacao por secoes.
- Formularios, tabelas, alertas e botoes de acao.

## O que foi adaptado

- Clientes viraram usuarios.
- Produtos viraram equipamentos.
- Funcionarios/cargos viraram servidores.
- Pedidos viraram chamados.
- Tela inicial virou dashboard.
- Identidade visual foi alterada para Pineapple Co.
- Banco de dados foi substituido por tabelas do dominio de infraestrutura de TI.

## O que foi removido

- Modulo de pagamentos.
- Referencias visuais e textuais da pizzaria.
- Assets e fontes tematicas de pizza.
- Migracoes antigas que nao fazem parte do escopo da Pineapple Co.

## O que foi criado

- Endpoint de dashboard.
- Pagina de topologia da rede.
- Script SQL completo com dados de demonstracao.
- Configuracao local por variaveis de ambiente.
