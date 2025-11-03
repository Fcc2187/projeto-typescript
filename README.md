# Projeto CRUD de Tarefas 📝

Uma API REST simples e eficiente para gerenciamento de tarefas (CRUD), construída com TypeScript, Fastify e Zod para validação.

## 🚀 Sobre o Projeto

Este projeto é um backend focado em performance para um sistema de "To-Do List". Ele utiliza **Fastify** pela sua baixa sobrecarga (low overhead) e **Zod** para garantir que todos os dados que entram e saem da API sejam tipados e validados corretamente.

O banco de dados utilizado é o **Quick.db** (que por sua vez utiliza **Better-SQLite3**), oferecendo uma solução de banco de dados baseada em arquivo, simples e rápida para desenvolvimento local.

---

## 💻 Tecnologias Utilizadas

* **Framework:** Fastify
* **Linguagem:** TypeScript
* **Validação de Schema:** Zod
* **Banco de Dados:** Quick.db (com Better-SQLite3)
* **Utilitários de Console:** Consola e Chalk
* **Ambiente de Desenvolvimento:** tsx (para hot-reload e execução direta de TS)

---

## 🌐 Endpoints da API

A API expõe os seguintes endpoints para o gerenciamento de tarefas:

#### `POST /`
**Criar uma nova tarefa.**

* Cria e armazena uma nova tarefa no banco de dados.

#### `GET /`
**Listar todas as tarefas.**

* Retorna um array com todas as tarefas cadastradas.

#### `GET /:id`
**Obter uma tarefa por ID.**

* Retorna os detalhes de uma tarefa específica, buscando pelo seu `id`.

#### `PATCH /:id`
**Atualizar uma tarefa.**

* Atualiza parcialmente (patch) os dados de uma tarefa existente (ex: mudar o `name` ou o `status`).

#### `DELETE /:id`
**Deletar uma tarefa.**

* Remove uma tarefa do banco de dados pelo seu `id`.