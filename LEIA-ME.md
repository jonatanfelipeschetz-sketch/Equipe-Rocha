# Equipe Rocha — sistema de lançamento (versão Firebase)

Site simples para lançar os números de cada ciclo e do fechamento do mês, e gerar relatórios
**semanal, mensal e anual em JPEG** para o grupo do WhatsApp. Várias pessoas acessam, cada uma com seu login.

## Arquivos
- `index.html` – o site inteiro
- `config.js` – conexão com o Firebase, equipes, pesos da membresia e metas
- `firestore.rules` – regras que deixam só as pessoas autorizadas lerem e gravarem
- `logo.jpg` – logo da Rocha

## Passo a passo (cerca de 20 minutos, sem cartão de crédito)

### 1. Criar o projeto no Firebase
1. Entre em console.firebase.google.com com sua conta Google e clique em **Criar projeto** (ex.: `rocha-frontline`). Pode desligar o Google Analytics.
2. Deixe o plano **Spark** (gratuito).

### 2. Login e banco de dados
1. **Criação → Authentication → Vamos começar → Método de login → E-mail/senha → Ativar → Salvar.**
2. Aba **Usuários → Adicionar usuário**: cadastre e-mail e senha de cada pessoa da equipe. **Faça isso antes do passo 4.**
3. **Criação → Firestore Database → Criar banco de dados.** Escolha um local (sugestão: `southamerica-east1`, São Paulo) e o modo **produção**.
4. Abra `firestore.rules` e troque os e-mails de exemplo pelos e-mails que você cadastrou. Depois, no Firestore, aba **Regras**, cole o conteúdo do arquivo e clique em **Publicar**.
   (Para incluir uma nova pessoa no futuro: crie o usuário em Authentication, acrescente o e-mail na regra e publique de novo.)

### 3. Configurar o site
1. Na engrenagem ao lado de **Visão geral do projeto → Configurações do projeto → Geral → Seus apps**, clique em **</> (Web)**, dê um apelido e registre o app.
2. Copie os valores `apiKey`, `authDomain`, `projectId` e `appId` que aparecem e cole em `config.js`. Salve.
   (Essa chave não é segredo: quem protege os dados são o login e as regras do passo 2.)

### 4. GitHub
1. Crie uma conta em github.com → **New repository** (ex.: `rocha-frontline`).
2. **Add file → Upload files** e envie `index.html`, `config.js`, `logo.jpg`, `firestore.rules` e este arquivo.

### 5. Vercel
1. Em vercel.com, entre com sua conta do GitHub.
2. **Add New → Project**, escolha o repositório e clique em **Deploy** (não precisa mudar nada).
3. A Vercel dá um endereço (ex.: `rocha-frontline.vercel.app`). Mande para a equipe.
   No celular, abra o link e use **Adicionar à Tela de Início** para virar um ícone.

## Como usar
- **Lançar → Semanal:** escolha mês e ciclo, digite os números de cada equipe e toque em **Salvar**. Dá para voltar e corrigir depois.
- **Lançar → Fechamento do mês:** KG do Amor, Connect Day, Batismo e Revisão de Vidas.
- **Relatórios:** escolha Semanal, Mensal ou Anual → **Enviar no WhatsApp** (no celular abre o compartilhamento) ou **Baixar JPEG**.

- **Limpar dados:** na aba Lançar, cada equipe tem o botão **Limpar dados** (apaga só aquela equipe no ciclo, ou no fechamento, que estiver aberto). Embaixo há também o botão para limpar o ciclo de todas as equipes. Sempre pede confirmação.
- **Escala da Célula:** escolha a equipe e a data, preencha quem fica responsável por cada momento, toque em **Salvar escala** e depois em **Baixar JPEG** ou **Enviar no WhatsApp**. 
- **Equipes:** estão em `config.js` (Front Line, Emet, Zoe e "A definir"). Para dar nome à 4ª equipe, troque só o `nome` dela, sem mexer no `id`.
- **Período:** os ciclos começam em janeiro de 2027. Dados antigos (2026, equipes Dunamis, Ebenezer, Kerigma, Maranata e Risen) deixam de aparecer; se quiser apagá-los do banco, abra Firestore e exclua os documentos das coleções `lancamentos` e `mensal`.

## Quem acessa o quê
- **Administrador geral** (`admins` no `config.js` e em `firestore.rules`): tudo — todas as equipes, Lançar, Escala da Célula e Relatórios.
- **Líderes** (`lideres`): só a própria equipe, nas abas Lançar e Escala da Célula. Não veem Relatórios. A proteção real está em `firestore.rules`.
- Para incluir ou trocar alguém: edite `lideres` no `config.js` **e** a lista `eqLider()` em `firestore.rules`, e publique as regras de novo.

## Regras de cálculo (iguais às da planilha)
- Membresia do ciclo = Fé e Milagres × 0,3 + Arena × 0,5 + Família × 1.
- Médias por ciclo consideram só os ciclos lançados. Classificação: ≥ meta SHARK / ELITE / BETA, senão "-".
- FINAL = menor nível entre Célula, Família, PD e KG do Amor.

## Testar antes de configurar
Com `apiKey` vazio no `config.js`, o site abre em **modo demonstração** (dados só no aparelho). Serve para conhecer a tela.

## Se algo der errado
- **"Missing or insufficient permissions" ao salvar:** o e-mail de quem entrou não está na lista de `firestore.rules`, ou as regras não foram publicadas.
- **"E-mail ou senha incorretos":** confira o usuário em Authentication → Usuários.
