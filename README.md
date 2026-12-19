# ORBIS 1.0 Alpha 6

**Inteligência que transforma intenção em realização.**

Protótipo web local em Node.js, sem dependências externas e sem API de terceiros.

## Requisitos
- Node.js 18 ou superior
- Navegador moderno

## Executar
```bash
npm run check
npm test
npm start
```
Abra `http://localhost:3000`.

## O que existe nesta versão
- Interface web responsiva em português.
- Motor local com respostas orientadas por regras.
- Calculadora segura com parser próprio, sem `eval`.
- Ajuda inicial para ideias, planos, explicações e textos.
- Histórico recente somente durante a conversa aberta.
- Memória opcional no `localStorage` do navegador: uma nota de até 500 caracteres, ativada e apagada pelo usuário.
- Endpoint de saúde e validação de entrada.
- Cabeçalhos básicos de segurança e limite simples de requisições.

## Limitações importantes
A ORBIS Alpha 6 **não é um modelo geral de IA** e não aprende sozinha. As respostas são produzidas por regras locais. A memória fica somente no navegador atual, não sincroniza entre dispositivos e pode ser vista por outras pessoas que usem o mesmo perfil do navegador. Não salve senhas, documentos, informações financeiras ou dados sensíveis.

Ainda não há autenticação, banco de dados, contas, voz, uploads, pesquisa na internet, sincronização, pagamentos ou publicação pública. O servidor e os controles atuais são adequados apenas para testes locais, não para produção.

## Publicação
Antes de hospedar publicamente, será necessário adicionar autenticação, armazenamento seguro, proteção contra abuso, política de privacidade, monitoramento e testes de segurança. Contas, pagamentos, domínio e contratos devem ser tratados com um responsável adulto.
