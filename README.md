# Tela de cadastro da DIO com React

Projeto da Formação React Developer da DIO. A partir do projeto-base, implementei a tela de cadastro seguindo o layout do desafio.

## Demonstração

![Tela de cadastro com os campos nome completo, e-mail e senha](docs/cadastro.png)

## O que foi implementado

- Página de cadastro na rota `/cadastro`, com layout responsivo em Styled Components.
- Formulário com nome completo, e-mail e senha usando React Hook Form.
- Envio dos dados com Axios para `POST /users`. O JSON Server grava o cadastro em `db.json`.
- Botões **Entrar** e **Cadastrar** no cabeçalho e link **Fazer login** no formulário.
- Confirmação e redirecionamento para `/login` após o cadastro, com aviso caso a API falhe.

## Como rodar localmente

Na raiz do projeto, instale as dependências e inicie a aplicação.

```bash
npm install
npm start
```

Em outro terminal, na mesma pasta, inicie a API de teste.

```bash
npm run api
```

Abra a [tela de cadastro](http://localhost:3000/cadastro), cadastre um usuário fictício e confira o registro em [`/users`](http://localhost:8001/users). Depois da confirmação, a aplicação abre a tela de login.

A API local é destinada ao exercício. Use somente dados fictícios.

## Referências

- [Projeto-base da DIO](https://github.com/digitalinnovationone/trilha-react-desafio-3)
- [Layout do desafio no Figma](https://www.figma.com/file/fvjQQNtqaUdpuNixvCZVav/DIO-CLONE?node-id=0%3A1)
