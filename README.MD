# Projeto Univirtus Task API

API simples para gerenciamento de tarefas utilizando Node.js e Express.

## Instalação

1. **Clone o repositório:**

   ```powershell
   git clone https://github.com/Davidnasc233/projeto-univirtus-task-api.git
   cd projeto-univirtus-task-api
   ```

2. **Instale as dependências:**

   ```powershell
   npm install
   ```

3. **(Opcional) Instale nodemon para desenvolvimento:**
   ```powershell
   npm install --save-dev nodemon
   ```

## Uso

### Iniciar o servidor

```powershell
node src/api.js
```

Ou, para reiniciar automaticamente ao salvar arquivos (se instalou nodemon):

```powershell
npx nodemon src/api.js
```

O servidor estará disponível em: [http://localhost:3000](http://localhost:3000)

## Endpoints

- `POST /tasks` — Cria uma nova tarefa
  - Body JSON: `{ "task": "...", "responsible": "...", "due_date": "..." }`
- `GET /tasks` — Lista todas as tarefas
- `PUT /tasks/:id` — Atualiza uma tarefa
- `DELETE /tasks/:id` — Remove uma tarefa

## Exemplo de requisição (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/tasks" -Method Post -ContentType "application/json" -Body '{"task":"Desenvolvimento da API","responsible":"david 4772024","due_date":"20/10/2025"}'
```

## Observações

- As tarefas são armazenadas em memória (não persistem após reiniciar o servidor).
- Para produção, recomenda-se utilizar um banco de dados.
