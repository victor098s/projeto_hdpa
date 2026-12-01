# HDPA

Aplicação web de apoio aos estudos para vestibulares. O projeto reúne um banco de questões organizado por vestibular, tema e tópico, páginas de conteúdo para ENEM, USP, UNICAMP, UNESP e PUC-Campinas, além de telas de login e desempenho.

## Tecnologias

- **Frontend:** React 19, React Router e Vite.
- **Backend:** Node.js, Express 5 e JWT.
- **Banco de dados:** PostgreSQL, acessado pelo pacote `pg`.

## Estrutura

```text
.
├── backend/                 # API Express e acesso ao PostgreSQL
└── frontend/
    └── hdpaMaster/          # Aplicação React + Vite
```

## Requisitos

- Node.js e npm.
- Uma instância PostgreSQL acessível.
- Banco configurado com a tabela `cliente` (colunas `email` e `senha`) e a view `por_vestibular`, usada para listar e filtrar questões.

## Configuração

### Backend

Crie `backend/.env` com as credenciais do seu ambiente:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nome_do_banco
DB_USER=usuario
DB_PASSWORD=senha
CHAVE_JWT=uma_chave_secreta
```

Instale as dependências e inicie a API:

```bash
cd backend
npm install
node app.js
```

A API escuta em `http://localhost:3000`.

### Frontend

Em outro terminal:

```bash
cd frontend/hdpaMaster
npm install
npm run dev
```

Use a URL local informada pelo Vite no terminal. O login e o banco de questões estão configurados para acessar a API em `http://localhost:3000`.

## Rotas da API

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | Público | Autentica com `{ "email": "...", "password": "..." }` e retorna um JWT. |
| `GET` | `/porVest` | JWT | Lista registros da view `por_vestibular`. |
| `GET` | `/selectView` | JWT | Rota prevista para filtrar questões por vestibular, tema, tópicos e relevância. |

Para rotas protegidas, envie `Authorization: Bearer <token>`.

## Scripts do frontend

Execute na pasta `frontend/hdpaMaster`:

```bash
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run preview  # pré-visualiza o build
npm run lint     # análise estática com ESLint
```

## Material de apoio

O frontend inclui os arquivos `src/assets/MANUAL DO USUÁRIO.pdf` e `src/assets/SIMULADOS.pdf`.
