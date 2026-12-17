# Struct Gamer

Loja de periféricos gamers criada no processo seletivo da Struct.

Loja de periféricos gamer desenvolvida em grupo no programa trainee da Struct, com catálogo conectado a banco de dados, autenticação e gerenciamento administrativo de produtos.

## Funcionalidades

- Homepage com categorias e produtos em destaque carregados do banco de dados.
- Catálogo de produtos com filtro por categoria.
- Landing page institucional.
- Login e logout com e-mail e senha.
- Painel administrativo com CRUD de produtos, restrito a ADMIN.
- Botão **Painel Admin** na navegação, exibido somente para ADMIN.
- Seed de administrador, categorias, produtos de exemplo e usuário comum opcional.
- Carrinho no navegador, com alteração de quantidades e remoção de itens.
- Checkout simulado: a confirmação não cobra nem registra um pedido. A finalização real da compra está **em andamento**.

## Tecnologias

Versões declaradas no `package.json`; quando há faixa de versão, a versão resolvida no `package-lock.json` é indicada entre parênteses.

| Tecnologia | Versão |
| --- | --- |
| Next.js | 16.4.6 |
| React / React DOM | 19.3.0 |
| TypeScript | `^5` |
| Tailwind CSS | 4.3.3 |
| Prisma CLI / `@prisma/client` | `^7.10.1` (7.10.1 no lockfile) |
| NextAuth | `^5.0.0-beta.32` (5.0.0-beta.32 no lockfile) |
| Prisma SQLite adapter | `^7.10.1` |
| bcryptjs | `^3.0.3` |

## Pré-requisitos

- Node.js: **recomendado: Node 22 ou superior (a confirmar)**. O projeto não declara uma versão mínima em `package.json`.
- npm: instalado junto com o Node.js. A versão mínima não está especificada (**a confirmar**).

## Configuração do ambiente

Os comandos do Prisma devem ser executados na pasta do projeto, depois de instalar as dependências.

### 1. Clonar o repositório

Substitua `URL_DO_REPOSITORIO` pelo endereço Git oficial do projeto (**a confirmar**).

```powershell
git clone URL_DO_REPOSITORIO
cd struct-gamer
```

### 2. Instalar dependências

```powershell
npm ci
```

### 3. Criar o arquivo `.env`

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
| `DATABASE_URL` | Localização do banco SQLite usado pelo Prisma. |
| `AUTH_SECRET` | Segredo usado pelo NextAuth para proteger a sessão JWT. |
| `ADMIN_NAME` | Nome do administrador criado pelo seed; opcional, usa `Admin` se omitido. |
| `ADMIN_EMAIL` | E-mail de login do administrador; necessário para o seed criar a conta. |
| `ADMIN_PASSWORD` | Senha de login do administrador; necessária para o seed e armazenada como hash bcrypt. |
| `DEMO_USER_NAME` | Nome do usuário comum de teste; opcional, usa `Cliente Teste` se omitido. |
| `DEMO_USER_EMAIL` | E-mail de login do usuário comum de teste; junto com a senha, habilita sua criação pelo seed. |
| `DEMO_USER_PASSWORD` | Senha do usuário comum de teste; junto com o e-mail, habilita sua criação pelo seed. |

### 4. Gerar o segredo de autenticação

```powershell
npx auth secret
```

Confira se `AUTH_SECRET` ficou definido no `.env`. Se o comando gravar o segredo em outro arquivo local, copie-o para `AUTH_SECRET` no `.env`. Nunca inclua o valor do segredo neste README ou no Git.

### 5. Gerar o cliente e preparar o banco

```powershell
npx prisma generate
npx prisma migrate deploy
```

O cliente Prisma é gerado localmente em `generated/prisma`.

### 6. Popular o banco

```powershell
npx prisma db seed
```

### 7. Iniciar o projeto

```powershell
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

O banco local `dev.db` e a pasta `generated/` são ignorados pelo Git. O `.env` também é ignorado; somente `.env.example` é versionado.

### Scripts disponíveis

| Comando | Ação |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a build de produção. |
| `npm run start` | Inicia a aplicação em produção após a build. |
| `npm run lint` | Executa o ESLint. |

## Seed e dados iniciais

O seed está registrado em `prisma.config.ts` para executar `tsx prisma/seed.ts`. Ele cria ou garante:

- **6 categorias:** Mouses, Teclados, Headsets, Monitores, Cadeiras e Acessórios.
- **Produtos de exemplo:** até 12 produtos, distribuídos pelas categorias.
- **Administrador:** criado com `ADMIN_EMAIL` e `ADMIN_PASSWORD`; `ADMIN_NAME` é opcional.
- **Usuário comum de teste:** criado quando `DEMO_USER_EMAIL` e `DEMO_USER_PASSWORD` estão configurados; `DEMO_USER_NAME` é opcional.

O seed é idempotente para os dados já existentes e pode ser executado novamente: não duplica categorias, produtos com os mesmos nomes ou contas existentes com os e-mails configurados. Ele não atualiza a senha de uma conta ADMIN já existente. Se o e-mail configurado para o administrador pertencer a um usuário comum, o seed informa o conflito em vez de promovê-lo.

Para zerar o banco local, pare o servidor e use:

```powershell
npx prisma migrate reset
```

O comando apaga os dados locais e recria o banco pelas migrations. O seed está configurado no Prisma; para garantir os dados iniciais, execute também `npx prisma db seed`.

Como alternativa para o banco SQLite de desenvolvimento (`dev.db`), pare o servidor e apague somente esse arquivo na pasta do projeto.

PowerShell:

```powershell
Remove-Item .\dev.db
```

Linux:

```bash
rm ./dev.db
```

Depois, aplique as migrations e rode o seed novamente.

## Como testar os papéis

1. Configure `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env` e execute `npx prisma db seed`.
2. Entre em `/login` com essas credenciais. A navbar deve exibir **Painel Admin**.
3. Configure `DEMO_USER_EMAIL` e `DEMO_USER_PASSWORD` no `.env` e rode o seed para criar um usuário comum.
4. Saia da conta ADMIN e entre com as credenciais de demonstração. O painel não será exibido e o acesso às páginas administrativas será bloqueado.

O papel é copiado para o JWT durante o login. Se o papel de uma conta for alterado no banco, faça logout e login novamente para atualizar o papel da sessão.

## Rotas principais

| URL | Descrição | Acesso |
| --- | --- | --- |
| `/` | Homepage com categorias e produtos em destaque do banco. | Público |
| `/landing` | Landing page institucional com destaques de produtos. | Público |
| `/login` | Formulário de login por credenciais. | Público |
| `/catalogo` | Lista produtos; permite filtro por categoria. | Público |
| `/carrinho` | Mostra e permite alterar os itens do carrinho local. | Público |
| `/checkout` | Resumo e confirmação simulada da compra. | Público |
| `/admin/produtos` | Lista e administra produtos. | ADMIN |
| `/admin/produtos/novo` | Formulário para criar produto. | ADMIN |
| `/admin/produtos/[id]/editar` | Formulário para editar produto. | ADMIN |
| `/api/auth/[...nextauth]` | Endpoints do fluxo de autenticação NextAuth. | Público (endpoints de autenticação) |

## Autenticação e autorização

O NextAuth usa autenticação por credenciais (e-mail e senha) e sessões JWT. As senhas são comparadas com hashes bcrypt. O projeto usa os papéis:

- `USER`: usuário comum e papel padrão no modelo `User`.
- `ADMIN`: administrador autorizado a gerenciar produtos.

As páginas administrativas e cada Server Action de criar, editar ou excluir produto chamam `requireAdmin()` em `lib/require-admin.ts`. A função redireciona visitantes para `/login` e usuários que não sejam ADMIN para `/`.

A navbar exibe o botão **Painel Admin** conforme o papel da sessão, mas a visibilidade do botão não é a proteção de acesso: páginas e Server Actions verificam o papel no servidor.

Também existe `isAdmin()` em `lib/authorization.ts`, que consulta o papel atual no banco e retorna um booleano. Ela não é usada pelas páginas ou ações administrativas atuais; as duas funções têm comportamentos diferentes e permanecem separadas.

## Estrutura de pastas

```text
app/
  admin/produtos/  páginas e Server Actions do CRUD administrativo
  api/auth/        endpoint do NextAuth
  carrinho/        página do carrinho
  catalogo/        página do catálogo e filtro por categoria
  checkout/        checkout simulado
  components/      componentes de interface e estado do carrinho
  landing/         landing page institucional
  login/           página de login
  page.tsx         homepage
lib/               cliente Prisma e helpers de autorização
prisma/            schema, migrations e seed
```

Os componentes ficam em `app/components/`; não há uma pasta `components/` na raiz.

## Banco de dados

O projeto usa SQLite com Prisma. Os principais modelos são:

- `User`: nome, e-mail único, hash da senha, papel (padrão `USER`) e data de criação.
- `Category`: nome único e relação com produtos.
- `Product`: nome, descrição opcional, preço, URL da imagem, categoria opcional e data de criação.

Para criar uma migration durante o desenvolvimento, altere `prisma/schema.prisma` e execute:

```powershell
npx prisma migrate dev --name descricao
```

## Solução de problemas

### O Prisma tenta baixar uma versão incompatível

Execute os comandos do Prisma dentro da pasta do projeto e depois de instalar as dependências com `npm ci` (ou `npm install`). Fora da pasta do projeto, `npx prisma` pode baixar o Prisma 8, incompatível com a configuração deste projeto baseada no Prisma 7.

### NextAuth informa “problem with the server configuration”

Confira se `AUTH_SECRET` está definido no `.env` e reinicie o servidor depois de alterá-lo. Gere um segredo local com `npx auth secret`; não compartilhe nem versione o valor.

### O npm é bloqueado no Windows

No PowerShell, permita a execução de scripts para o usuário atual:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Fluxo de trabalho em equipe

- `main`: versão estável do projeto.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de funcionalidades.
- Abra Pull Requests para integrar alterações e solicite revisão antes de mesclar.
- Use os prefixos de commit `feat`, `fix`, `docs`, `refactor` e `chore`, conforme o tipo da alteração.

## Equipe e divisão de frentes

## 👥 Equipe

<table>
  <tr>
    <td align="center" width="220">
      <a href="https://github.com/CharlesRuan-MAP">
        <img src="https://github.com/CharlesRuan-MAP.png?size=100" width="90" alt="Nome do integrante"><br>
        <b>Charles Ruan</b>
      </a><br>
      <sub>Frente A · Autenticação e base do projeto</sub>
    </td>
    <td align="center" width="220">
      <a href="https://github.com/selksi">
        <img src="https://github.com/selksi.png?size=100" width="90" alt="Samuel Carvalho"><br>
        <b>Samuel Carvalho</b>
      </a><br>
      <sub>Frente B · Catálogo e CRUD da Área Administrativa</sub>
    </td>
    <td align="center" width="220">
      <a href="https://github.com/joaodias67">
        <img src="https://github.com/joaodias67.png?size=100" width="90" alt="João Dias"><br>
        <b>João Dias</b>
      </a><br>
      <sub>Frente C · Homepage e Landing Page</sub>
    </td>
  </tr>
</table>
