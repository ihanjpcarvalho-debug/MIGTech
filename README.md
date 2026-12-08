# MIGTech

Trabalho feito por - Ihan José, Gabrielle Rodrigues e Mayã Noêmia.

desenvolvida para auxiliar no gerenciamento de fardamentos de uma instituição. Nesta primeira versão, o foco está na implementação da estrutura do sistema utilizando Node.js, Express, Sequelize, MySQL e Handlebars,com banco de dados relacional.

temos 3 cruds principais:
Categoria
Fardamento
Movimentações/Gerenciamento

## Como inicializar o servidor

1. Abra o terminal na pasta do projeto:
   powershell
   cd sistema-fardas

2. Instale as dependências:
   powershell
   npm install
3. Configure as variáveis do arquivo `.env`. Se ele ainda não existir, crie uma cópia do exemplo:
   powershell
   Copy-Item .env.example .env
   Configure o acesso ao MySQL e defina um valor para `SESSION_SECRET`. Se já houver um `.env`, mantenha suas configurações e edite-o sem sobrescrever.

4. Inicie o servidor em modo de desenvolvimento:
   powershell
   npm run dev
5. Acesse `http://localhost:3000`. Para criar uma conta, acesse `http://localhost:3000/registrar`.

Para encerrar o servidor, pressione `Ctrl+C` no terminal.
