# Pineapple Co - Gestão de Infraestrutura de TI

Sistema web para gerenciamento de ativos e infraestrutura de tecnologia da informação.

A aplicação permite o controle de usuários, equipamentos, servidores e chamados técnicos, além da visualização da topologia da rede corporativa por meio de uma interface simples e intuitiva.

## Funcionalidades

* Dashboard com indicadores operacionais
* Gestão de usuários
* Gestão de equipamentos
* Gestão de servidores
* Gestão de chamados técnicos
* Visualização da topologia da rede
* Operações completas de CRUD (Create, Read, Update e Delete)

## Tecnologias Utilizadas

### Backend

* Node.js
* Express.js
* MySQL
* mysql2

### Frontend

* HTML5
* CSS3
* JavaScript

## Estrutura do Projeto

```text
pineapple-co-gestao-ti/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── db.js
│
├── frontend/
│   ├── assets/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── database/
│   └── database.sql
│
└── README.md
```

## Banco de Dados

O sistema utiliza o banco de dados:

```sql
pineapple_co
```

Principais entidades:

* Usuários
* Equipamentos
* Servidores
* Chamados

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/Gaab-R/pineapple-co-gestao-ti.git
```

### 2. Acessar o projeto

```bash
cd pineapple-co-gestao-ti
```

### 3. Instalar dependências

```bash
cd backend
npm install
```

### 4. Criar o banco de dados

```sql
CREATE DATABASE pineapple_co;
```

Execute o script localizado em:

```text
database/database.sql
```

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `backend`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=pineapple_co
DB_PORT=3306
PORT=3000
```

### 6. Iniciar o servidor

```bash
npm start
```

### 7. Acessar a aplicação

```text
http://localhost:3000
```

## Módulos

### Dashboard

Exibe indicadores gerais do ambiente.

### Usuários

Gerenciamento de usuários e departamentos.

### Equipamentos

Controle de dispositivos e ativos de infraestrutura.

### Servidores

Gerenciamento de servidores e seus respectivos serviços.

### Chamados

Registro e acompanhamento de solicitações e incidentes técnicos.

### Topologia

Visualização simplificada da arquitetura da rede corporativa.

## Licença

Projeto disponibilizado para fins de estudo, demonstração e desenvolvimento de software.
