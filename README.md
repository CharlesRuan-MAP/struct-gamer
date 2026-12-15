# Struct Gamer

Loja de periféricos gamers criada no processo seletivo da Struct

## Tecnologias utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite
- NextAuth
- bcryptjs

## Configuração do ambiente

### 1. Instalar as dependências

```bash
npm ci
```

### 2. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto utilizando
o `.env.example` como referência.

Preencha as seguintes variáveis:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET=""
ADMIN_NAME="Admin"
ADMIN_EMAIL=""
ADMIN_PASSWORD=""
```

Defina seu próprio e-mail e senha de administrador.

### 3. Gerar a chave de autenticação

```bash
npx auth secret
```

Verifique se a chave AUTH_SECRET foi gerada no
arquivo `.env` ou `.env.local`.

IMPORTANTE: Nao compartilhe ou envie suas credenciais ao GitHub.

### 4. Configurar o banco de dados

```bash
npx prisma migrate deploy
npx prisma generate
```

### 5. Criar o administrador inicial

```bash
npx prisma db seed
```

O administrador será criado com as credenciais
definidas no arquivo `.env`.

Caso o administrador já exista, o seed nao criará
um usuário duplicado nem alterará sua senha. E aparecerá uma mensagem de "ja criado"

### 6. Executar o projeto

```bash
npm run dev
```

Acesse http://localhost:3000

## Autenticação e autorização

O sistema utiliza NextAuth com autenticação por e-mail
e senha, sessões JWT e senhas protegidas com bcrypt.

Existem dois níveis de permissão:

- USER: usuário comum.
- ADMIN: administrador.

A função isAdmin(), disponível em lib/authorization.ts,
verifica no servidor se o usuário possui permissão administrativa.

Deve ser utilizada nas páginas e operações administrativas do CRUD.

## Organização das branches

- main: versão estável do projeto.
- develop: integração das funcionalidades.
- feature/*: desenvolvimento de funcionalidades.