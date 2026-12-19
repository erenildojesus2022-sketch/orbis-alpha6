# Publicação da ORBIS Alpha 6 no Render

Esta configuração prepara a aplicação para um Render Web Service.

## Configuração incluída
- Runtime: Node.js
- Build command: `npm install`
- Start command: `npm start`
- Health check: `/api/health`
- Plano configurado: `free`
- Região: Ohio
- Deploy automático: desativado inicialmente

## Etapas que ainda exigem ação humana
1. Um responsável adulto deve ajudar a criar e administrar as contas necessárias.
2. Colocar o conteúdo deste projeto em um repositório Git privado ou público, conforme a decisão de privacidade.
3. No painel Render, criar um novo Web Service e conectar o repositório.
4. Se usar Blueprint, selecionar o arquivo `render.yaml` na raiz do projeto.
5. Conferir os comandos e o plano antes de confirmar a criação.
6. Aguardar o deploy e verificar `/api/health`.
7. Abrir o endereço `onrender.com` fornecido pelo Render no Chrome.

## Limitações e cuidados
- O endereço público só existe depois que alguém concluir o deploy no painel do provedor.
- O plano gratuito pode colocar o serviço em repouso após inatividade, então a primeira abertura pode demorar.
- A Alpha 6 ainda é um protótipo experimental. Não usar para dados pessoais, senhas ou informações sensíveis.
- Não habilitar pagamentos nem coletar dados de visitantes nesta fase.
- A configuração não cria contas, não envia código a um repositório e não publica o site automaticamente.
- Contas, permissões e qualquer contratação devem ser acompanhadas por um responsável adulto.

Documentação oficial:
- https://render.com/docs/web-services
- https://render.com/docs/blueprint-spec
