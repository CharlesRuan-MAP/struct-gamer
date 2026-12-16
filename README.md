# Struct Gamer

Loja de periféricos gamers criada no processo seletivo da Struct.

## Funcionalidades

- Homepage com destaques de produtos e atalhos para categorias.
- Landing page institucional em `/landing`.
- Login com e-mail e senha, além de logout pela navegação.
- Área administrativa com criação, listagem, edição e exclusão de produtos.
- Proteção da área administrativa por papel de usuário.
- Seed de categorias e de um administrador inicial para desenvolvimento.

> A homepage e a landing page usam produtos de demonstração. Os links do projeto apontam para `/catalogo`, mas essa rota ainda não está implementada.

## Tecnologias

Versões conforme `package.json` e versões resolvidas em `package-lock.json`:

| Tecnologia | Versão |
| --- | --- |
| Next.js | 16.4.6 |
| React | 19.3.0 |
| TypeScript | `^5` |
| Tailwind CSS | 4.3.3 |
| Prisma CLI | 7.10.1 |
| `@prisma/client` | 7.10.1 |
| NextAuth | 5.0.0-beta.32 |
| SQLite adapter (`@prisma/adapter-better-sqlite3`) | 7.10.1 |
| bcryptjs | `^3.0.3` |

## Pré-requisitos

- Node.js 20.19 ou superior na linha 20, 22.12 ou superior na linha 22, ou 24 ou superior. A versão mínima decorre das dependências travadas: o Prisma 7.10.1 exige essas faixas e o Next.js 16.4.6 exige Node.js 20.9 ou superior.
- npm, incluído com o Node.js.

## Configuração do ambiente

Execute os comandos dentro da pasta raiz do projeto.

### 1. Instalar as dependências

```bash
npm ci
```

### 2. Criar e configurar o `.env`

No PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux:

```bash
cp .env.example .env
```

Configure no `.env` as variáveis abaixo. Use valores próprios na sua máquina; não compartilhe nem envie o arquivo ao Git.

| Variável | Finalidade |
| --- | --- |
| `DATABASE_URL` | Caminho de conexão com o banco SQLite local. |
| `AUTH_SECRET` | Segredo usado pelo NextAuth para assinar e proteger a sessão. |
| `ADMIN_NAME` | Nome do administrador criado pelo seed; se omitido, o seed usa `Admin`. |
| `ADMIN_EMAIL` | E-mail de login do administrador criado pelo seed. |
| `ADMIN_PASSWORD` | Senha de login do administrador; o seed a armazena como hash bcrypt. |

### 3. Gerar o segredo de autenticação

```bash
npx auth secret
```

Confira se `AUTH_SECRET` está definido no `.env`. Se o comando gravar a chave em outro arquivo local, copie-a para `AUTH_SECRET` no `.env`. Não inclua o valor da chave no Git.

### 4. Preparar o banco

Depois de instalar as dependências e configurar o `.env`, aplique as migrations e gere o cliente Prisma:

```bash
npx prisma migrate deploy
npx prisma generate
```

### 5. Rodar o seed

```bash
npx prisma db seed
```

O seed cria as categorias e o administrador inicial. Para entender exatamente o que é criado e como repetir o seed, consulte [Seed e dados iniciais](#seed-e-dados-iniciais).

### 6. Iniciar o projeto

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

O banco `dev.db` e a pasta `generated/` são locais, estão no `.gitignore` e não devem ser enviados ao Git.

## Rotas principais

| URL | Descrição | Acesso |
| --- | --- | --- |
| `/` | Homepage com destaques e atalhos de categorias. | Público |
| `/landing` | Landing page institucional. | Público |
| `/login` | Formulário de login com credenciais. | Público |
| `/admin/produtos` | Lista e administra produtos. | ADMIN |
| `/admin/produtos/novo` | Formulário para criar produto. | ADMIN |
| `/admin/produtos/[id]/editar` | Formulário para editar produto. | ADMIN |
| `/api/auth/[...nextauth]` | Endpoints de autenticação do NextAuth. | Usado pelo fluxo de autenticação |

O logout é realizado pelo botão **Sair** na navegação. O projeto contém links para `/catalogo`, mas não há uma página implementada para essa URL nesta versão.

## Autenticação e autorização

O NextAuth usa autenticação por credenciais (e-mail e senha) e sessões JWT. As senhas são comparadas com hashes bcrypt. Há dois papéis usados pelo projeto:

- `USER`: usuário comum (papel padrão no modelo `User`).
- `ADMIN`: administrador, autorizado a acessar a área de produtos.

As páginas administrativas e cada Server Action de criar, editar ou excluir produto chamam `requireAdmin()`, em `lib/require-admin.ts`. A função redireciona usuários sem sessão para `/login` e usuários que não sejam ADMIN para `/`.

O papel é copiado para o JWT durante o login. Se o papel de um usuário for alterado no banco, encerre a sessão e faça login novamente para atualizar o papel usado na sessão.

Também existe `isAdmin()`, em `lib/authorization.ts`. Ela consulta o papel atual do usuário no banco e retorna um booleano, mas não é usada pelas páginas ou ações administrativas atuais. As duas funções têm comportamentos diferentes e permanecem separadas.

### Criar um administrador para testar

1. Defina `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env`.
2. Execute `npx prisma db seed`.
3. Entre em `/login` usando o e-mail e a senha definidos no `.env`.

O seed não altera a senha de um administrador que já exista com esse e-mail. Se o e-mail já estiver associado a um usuário `USER`, o seed informa o conflito em vez de promovê-lo.

## Estrutura de pastas

```text
app/
  admin/produtos/  páginas e Server Actions do CRUD administrativo
  api/auth/        endpoint do NextAuth
  components/      componentes de interface usados pelas páginas
  landing/         landing page
  login/           página de login
  page.tsx         homepage
lib/               cliente Prisma e helpers de autorização
prisma/            schema, migrations e seed
generated/         cliente Prisma gerado localmente
```

## Banco de dados

O projeto usa SQLite com Prisma. Os principais modelos são:

- `User`: nome, e-mail único, hash da senha, papel e data de criação.
- `Category`: nome único e relação com produtos.
- `Product`: nome, descrição opcional, preço, URL da imagem, categoria opcional e data de criação.

Para criar uma migration durante o desenvolvimento, altere o schema e execute:

```bash
npx prisma migrate dev --name descricao
```

## Seed e dados iniciais

O seed está configurado em `prisma.config.ts` para executar `tsx prisma/seed.ts`. Ele pode ser rodado novamente sem duplicar os dados que gerencia:

- **Categorias:** garante as categorias `Mouses`, `Teclados`, `Headsets`, `Monitores`, `Cadeiras` e `Acessórios` usando upsert. Se já existirem, não as altera.
- **Administrador:** lê `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` do ambiente. `ADMIN_NAME` é opcional e usa `Admin` como padrão; e-mail e senha são obrigatórios. A senha é armazenada como hash bcrypt.
- **Reexecução:** se já existir um administrador com o e-mail configurado, o seed não cria outro e não altera sua senha. Se o e-mail já pertencer a um usuário que não seja ADMIN, o seed falha para evitar promovê-lo silenciosamente.
- **Outros dados:** o seed atual não cria produtos nem usuários de exemplo.

## Solução de problemas

### O Prisma tenta baixar uma versão incompatível

Execute os comandos do Prisma a partir da pasta do projeto e somente depois de instalar as dependências com `npm ci` (ou `npm install`). Fora da pasta do projeto, `npx prisma` pode baixar o Prisma 8, que é incompatível com a configuração deste projeto, baseada no Prisma 7.

### NextAuth informa “problem with the server configuration”

Confira se `AUTH_SECRET` está definido no `.env` e reinicie o servidor de desenvolvimento depois de alterá-lo. Gere um segredo local com `npx auth secret`; não compartilhe nem versione o valor.

## Fluxo de trabalho em equipe

- `main`: versão estável do projeto.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de funcionalidades.
- Abra Pull Requests para integrar alterações e solicite revisão antes de mesclar.
- Use os prefixos de commit `feat`, `fix`, `docs`, `refactor` e `chore`, conforme o tipo da alteração.

## Equipe e divisão de frentes

- `<!-- preencher -->` Nome: ____________________; responsabilidade: ____________________.
- `<!-- preencher -->` Nome: ____________________; responsabilidade: ____________________.
- `<!-- preencher -->` Nome: ____________________; responsabilidade: ____________________.

## Itens a confirmar

- Nomes das pessoas da equipe e suas responsabilidades; preencher os marcadores acima.
