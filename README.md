 Sistema de Registro de Pessoas Desaparecidas

## 1. Apresentação da Ideia

Este projeto foi desenvolvido a partir do desafio sobre enchentes no Brasil, proposto no programa Empower 5.0. Ao analisar o cenário, foi possível identificar dificuldades relacionadas à comunicação e organização de informações durante situações de emergência.
Em momentos de enchente, muitas pessoas acabam se separando de familiares e conhecidos, gerando angústia e desespero. Além disso, as informações disponíveis costumam estar espalhadas e desatualizadas, dificultando o reencontro.

Diante disso, surgiu a ideia de desenvolver uma solução simples e acessível para registrar e consultar informações sobre pessoas desaparecidas, facilitando a comunicação entre vítimas e equipes de apoio.


## 2. Problema Escolhido

O problema escolhido foi o **registro de pessoas desaparecidas durante enchentes**.

A principal dificuldade está na falta de centralização das informações. Pessoas que procuram familiares não sabem onde buscar dados confiáveis, enquanto voluntários e equipes de apoio recebem informações desorganizadas.

Os principais impactados são:

* Famílias que perderam contato com entes queridos
* Pessoas desaparecidas durante a evacuação
* Voluntários e equipes de resgate

Esse problema é relevante porque a falta de organização das informações pode atrasar reencontros e aumentar o sofrimento das pessoas envolvidas.


## 3. Solução Proposta

A solução desenvolvida consiste em um sistema web simples que permite:

* Cadastrar pessoas desaparecidas
* Visualizar uma lista com os registros
* Buscar pessoas pelo nome

O sistema funciona de forma direta: o usuário insere os dados de uma pessoa desaparecida (nome, idade e descrição), e essas informações ficam disponíveis para consulta.

Essa solução ajuda a resolver o problema ao:

* Centralizar as informações em um único lugar
* Facilitar a busca por pessoas
* Tornar o acesso rápido e simples

O principal diferencial é a simplicidade, permitindo que qualquer pessoa consiga utilizar o sistema mesmo em situações de emergência.


## 4. Estrutura do Sistema

O projeto foi dividido em três partes principais:

### 🔹 Front-end

O front-end foi desenvolvido utilizando HTML e JavaScript simples.

Funcionalidades:

* Cadastro de pessoas desaparecidas
* Listagem de registros
* Busca por nome

A interface é leve e pode ser acessada pelo navegador.


### 🔹 Back-end

O back-end foi desenvolvido com Node.js utilizando o framework Express.

Responsável por:

* Receber os dados enviados pelo usuário
* Processar as requisições
* Retornar as informações para o front-end


### 🔹 Banco de Dados

Foi utilizado um armazenamento em memória (array em JavaScript).

Dados armazenados:

* Nome
* Idade
* Descrição
* ID

Apesar de simples, essa abordagem permite simular o funcionamento de um banco de dados real.


## 5. API (Documentação)

### 📌 POST /desaparecidos

Cadastra uma nova pessoa desaparecida

Exemplo de envio:

```json
{
  "nome": "João",
  "idade": 45,
  "descricao": "Visto pela última vez no bairro central"
}
```



### 📌 GET /desaparecidos

Retorna a lista de todas as pessoas cadastradas



### 📌 GET /desaparecidos/busca/:nome

Busca pessoas pelo nome

Exemplo:

```
/desaparecidos/busca/joao
```



## 6. Como Executar o Projeto

### 🔹 Back-end

```bash
cd backend
npm install
node server.js
```



### 🔹 Front-end

Abrir o arquivo:

```
frontend/index.html
```



## 7. Considerações Finais

O projeto demonstra como uma solução tecnológica simples pode ajudar em situações críticas, como enchentes. Mesmo com uma estrutura básica, foi possível criar uma ferramenta funcional que organiza informações importantes.

A proposta pode ser expandida futuramente com:

* Banco de dados real
* Upload de fotos
* Sistema de login
* Interface mais avançada

----------------------------------------------------------------

👩‍💻 Autor

Projeto desenvolvido para o Desafio Final - Empower 5.0.
Stefani de Paula