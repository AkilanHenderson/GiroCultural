<div align="center">
  <img src="src/main/resources/static/images/ingressos.png" alt="Logo do GiroCultural" width="110" />
  <h1>GiroCultural</h1>
  <p>
    Plataforma web para <strong>gestao de shows</strong>, <strong>reserva de ingressos</strong>
    e <strong>controle administrativo</strong>, com autenticacao JWT e frontend servido pelo Spring Boot.
  </p>
  <p>
    <img src="https://img.shields.io/badge/Java-17-orange" alt="Java 17" />
    <img src="https://img.shields.io/badge/Spring%20Boot-4.0.2-6DB33F" alt="Spring Boot 4.0.2" />
    <img src="https://img.shields.io/badge/Spring%20Security-JWT-2E8B57" alt="Spring Security JWT" />
    <img src="https://img.shields.io/badge/Database-H2-0078D4" alt="H2 Database" />
    <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-222222" alt="Frontend" />
    <img src="https://img.shields.io/badge/Status-Funcional-success" alt="Status funcional" />
  </p>
</div>

## Sobre o Projeto

O `GiroCultural` foi desenvolvido para reunir em uma unica aplicacao o fluxo completo de um sistema de eventos:

- autenticacao de usuarios
- cadastro de clientes
- exibicao e filtro de shows
- reserva e cancelamento de ingressos
- confirmacao de pagamento
- gerenciamento administrativo de shows, categorias e clientes
- consulta de relatorios

O projeto combina um backend em `Spring Boot` com frontend em `HTML`, `CSS` e `JavaScript`, servidos pelo proprio servidor da aplicacao.

## Demo Local

Depois de iniciar a aplicacao, a interface pode ser acessada em:

```text
http://localhost:8080/
```

Paginas principais:

- `/` -> login e cadastro
- `/pages/dashboard.html` -> area do cliente
- `/pages/minhas-reservas.html` -> reservas do cliente
- `/pages/admin.html` -> painel administrativo

## Destaques

- Autenticacao e autorizacao com JWT
- Separacao entre perfil `ADMIN` e perfil `CLIENTE`
- Painel administrativo para manutencao de shows e categorias
- Consulta e reserva de eventos pelo cliente
- Relatorios de vendas, receita e cancelamentos
- Banco H2 em memoria para facilitar demonstracao e testes locais
- Frontend estatico integrado ao backend

## Funcionalidades

### Area do cliente

- cadastro de conta
- login autenticado
- consulta de shows disponiveis
- filtro por categoria e data
- reserva de ingressos
- confirmacao de pagamento
- cancelamento de reserva
- exclusao da propria conta

### Area administrativa

- login com permissao de administrador
- criacao, edicao e desativacao de shows
- gerenciamento de categorias
- gerenciamento de clientes
- visualizacao de relatorios operacionais e financeiros

## Stack Utilizada

### Backend

- Java 17
- Spring Boot
- Spring Web MVC
- Spring Data JPA
- Spring Security
- JWT (`jjwt`)
- Lombok

### Frontend

- HTML5
- CSS3
- JavaScript
- Bulma CSS

### Banco de dados

- H2 Database

## Arquitetura

O projeto segue uma organizacao em camadas:

- `controller` -> exposicao das rotas HTTP
- `service` -> regras de negocio
- `repository` -> acesso aos dados
- `dto` -> contratos de entrada e saida
- `security` -> autenticacao, JWT e configuracoes de seguranca
- `config` -> inicializacao e configuracoes gerais
- `model` -> entidades e enums do dominio

## Estrutura do Projeto

```text
src/
  main/
    java/ex/show/
      config/
      controller/
      dto/
      model/
      repository/
      security/
      service/
      ShowApplication.java
    resources/
      application.yml
      static/
        index.html
        js/
        pages/
        styles/
        images/
  test/
    java/ex/show/
      ShowApplicationTests.java
```

## Perfis de Acesso

### ADMIN

- gerencia shows
- gerencia categorias
- gerencia clientes
- acessa relatorios

### CLIENTE

- visualiza eventos
- faz reservas
- confirma pagamento
- cancela reservas

## Banco de Dados e Dados Iniciais

O sistema usa `H2` em memoria, o que deixa a execucao local simples e rapida.

Configuracao atual:

- JDBC URL: `jdbc:h2:mem:showdb`
- usuario: `sa`
- senha: em branco
- console H2: `http://localhost:8080/h2-console`

Ao iniciar a aplicacao, o projeto cria automaticamente:

- 1 usuario administrador
- categorias iniciais
- shows de exemplo

Credenciais padrao do administrador:

```text
E-mail: admin@admin.com
Senha:  admin
```

## Como Executar o Projeto

### Pre-requisitos

- JDK 17 ou superior
- IntelliJ IDEA ou terminal com Maven Wrapper

### Executando pelo IntelliJ

1. Abra o projeto na IDE.
2. Localize a classe `ShowApplication`.
3. Execute a aplicacao.

### Executando pelo terminal

No Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

No Linux/macOS:

```bash
./mvnw spring-boot:run
```

### Acesso correto

Depois que a aplicacao subir, abra:

```text
http://localhost:8080/
```

Importante:

- nao abra `index.html` diretamente no navegador
- o frontend deve ser acessado pela URL do Spring Boot

## Endpoints Principais

### Autenticacao

- `POST /auth/login`
- `POST /auth/register`

### Shows

- `GET /shows`
- `GET /shows/{id}`
- `POST /admin/shows`
- `PUT /admin/shows/{id}`
- `DELETE /admin/shows/{id}`

### Categorias

- `GET /categories`
- `POST /categories`
- `PUT /categories/{id}`
- `DELETE /categories/{id}`

### Reservas

- `POST /reservations`
- `GET /reservations`
- `DELETE /reservations/{id}`
- `PATCH /reservations/{id}/confirm-payment`
- `GET /reservations/report`

### Clientes

- `GET /admin/clients`
- `GET /admin/clients/{id}`
- `POST /admin/clients`
- `PUT /admin/clients/{id}`
- `DELETE /admin/clients/{id}`

### Relatorios

- `GET /admin/reports/sales-by-show`
- `GET /admin/reports/revenue`
- `GET /admin/reports/sales-by-period`
- `GET /admin/reports/cancellations`

## Seguranca

O projeto utiliza autenticacao stateless com `JWT`.

Principais pontos:

- o login retorna um token
- o token deve ser enviado no cabecalho `Authorization`
- rotas administrativas exigem perfil `ADMIN`
- operacoes autenticadas exigem token valido

Exemplo de cabecalho:

```http
Authorization: Bearer <token>
```

## Testes

O projeto possui estrutura inicial de testes com Spring Boot.

Para executar:

```bash
./mvnw test
```

Atualmente existe um teste basico de contexto em:

- `src/test/java/ex/show/ShowApplicationTests.java`

## Roadmap

- aumentar a cobertura de testes
- documentar a API com Swagger/OpenAPI
- adicionar paginacao e ordenacao
- melhorar validacoes e tratamento de erros
- suportar banco relacional externo
- adicionar pipeline de CI/CD

## Autores

Projeto desenvolvido por:

- Akilan
- Hevellyn

## Contribuicao

Se quiser contribuir com o projeto:

1. Faca um fork deste repositorio.
2. Crie uma branch: `git checkout -b minha-feature`
3. Faca suas alteracoes.
4. Commit: `git commit -m "feat: minha melhoria"`
5. Push: `git push origin minha-feature`
6. Abra um Pull Request

## Licenca

Este repositorio ainda nao possui uma licenca definida.
