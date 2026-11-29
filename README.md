# Sistema de Login e Cadastro com SQLite

Projeto web simples de autenticação de usuários. O sistema permite criar uma conta, fazer login e acessar uma página restrita (dashboard), salvando todos os dados localmente em um banco SQLite.

---

## O que o projeto faz

- **Cadastro (`cadastro.html` / `cadastro.js`):** Registra novos usuários e salva os dados no banco.
- **Login (`index.html` / `login.js`):** Verifica se o usuário e senha batem com o que está salvo no SQLite.
- **Dashboard (`dashboard.html` / `dashboard.js`):** Tela inicial que o usuário vê logo após conseguir entrar.

---

## Tecnologias

- HTML, CSS e JavaScript
- Node.js (servidor e rotas em `script.js`)
- SQLite (`database.sqlite`)

---

## Estrutura de Arquivos

```bash
├── cadastro.html       # Tela de registro
├── cadastro.js         # Lógica de cadastro
├── dashboard.html      # Tela interna pós-login
├── dashboard.js        # Lógica do dashboard
├── database.sqlite     # Banco de dados local
├── index.html          # Tela de login
├── login.js            # Lógica de autenticação
├── script.js           # Servidor Node.js
├── style.css           # Estilos das telas
└── package.json        # Dependências do projeto
```

---

## Como rodar na sua máquina

1. Baixe o projeto e entre na pasta:
   ```bash
   git clone https://github.com
   cd seu-repositorio
   ```

2. Instale os pacotes:
   ```bash
   npm install
   ```

3. Inicie o servidor:
   ```bash
   node script.js
   ```

4. Abra o navegador em `http://localhost:3000` *(ajuste a porta se necessário)*.
