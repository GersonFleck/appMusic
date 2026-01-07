Este projeto é um aplicativo mobile desenvolvido com Expo e React Native, focado na reprodução de mídias (áudios, GIFs e vídeos curtos) a partir de uma lista de cards. O objetivo principal foi organizar a estrutura do código, corrigir problemas de layout, resolver falhas de execução de mídia e preparar o app para build em APK utilizando o EAS.

Todo o trabalho foi concentrado em ajustes de código, organização do projeto e configuração correta do ambiente de build, sem uso de soluções externas além do ecossistema Expo.

Tecnologias utilizadas

React Native

Expo

Expo Router

EAS Build

TypeScript / JavaScript

Estrutura do projeto

O projeto segue uma estrutura padrão do Expo:

app/ – Telas e rotas do aplicativo

components/ – Componentes reutilizáveis (cards, player, background, etc.)

services/ – Serviços de acesso a dados

assets/ – Recursos locais como imagens e ícones

styles/ – Estilos globais

Ajustes realizados no código
Layout dos cards

Foi identificado que os cards apresentavam pequenas diferenças de tamanho. O problema estava relacionado a margens condicionais (mt-0 e mt-4) aplicadas de forma diferente conforme o índice. A correção envolveu padronizar o layout flexível e controlar o espaçamento sem alterar a altura real dos componentes.

Seleção e reprodução de mídia

A lógica de seleção de GIFs e áudios foi centralizada para evitar estados inconsistentes. Foram adicionadas validações para garantir que o item selecionado sempre possua URLs válidas antes de iniciar a reprodução.

Controle de tempo de áudio

Foi implementado controle de estado para identificar quando o áudio atinge aproximadamente 1 minuto de execução, evitando interrupções inesperadas causadas por falhas de estado ou re-renderizações do componente de player.

Build com EAS

O projeto foi configurado para gerar APK utilizando o EAS Build.

Perfil de build

No eas.json, o perfil de produção foi configurado para gerar APK:

buildType: "apk"

Problemas resolvidos no prebuild

Durante o prebuild, ocorreram erros relacionados a arquivos de ícone inexistentes. O problema foi resolvido garantindo que os caminhos definidos no app.json ou app.config.js realmente existam dentro da pasta assets.

.easignore

Foi criado um arquivo .easignore para evitar o envio de arquivos desnecessários ao servidor do EAS, reduzindo o tamanho do projeto compactado para build.

Entre os itens ignorados estão:

node_modules

Pastas nativas (android/ e ios/)

Pastas de build (dist/, build/, web-build/)

Cache e arquivos de editor

Tamanho final do APK

Mesmo após os ajustes, o APK final manteve tamanho elevado (aproximadamente 109 MB). Isso ocorre principalmente devido a:

Inclusão de assets de mídia locais

Dependências do próprio runtime do Expo

Ausência de download dinâmico de mídia

A solução estrutural para esse problema é mover mídias pesadas para carregamento remoto, mantendo o APK responsável apenas pelo código do aplicativo.

Próximos passos

Migrar mídias locais para carregamento remoto

Implementar cache controlado de mídia


Refinar o player de áudio e vídeo

Observação

Este README descreve exclusivamente decisões técnicas e ajustes de código realizados no projeto, com foco em organização, funcionamento e processo de build.