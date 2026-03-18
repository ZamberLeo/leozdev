# 🚀 Guia de Deploy — leozdev.com

GitHub → Vercel → GoDaddy DNS
**Tempo estimado: ~20 minutos**

---

## ETAPA 1 · Criar repositório no GitHub

### 1.1 — Criar o repo
1. Acesse https://github.com/new
2. Preencha:
   - **Repository name:** `leozdev`
   - **Visibility:** Private (recomendado por enquanto)
   - **NÃO** marque "Add README" (já temos)
3. Clique em **Create repository**

### 1.2 — Conectar o projeto local ao GitHub

Abra o terminal dentro da pasta `leozdev` e rode:

```bash
git init
git add .
git commit -m "feat: initial project setup — coming soon page"
git branch -M main
git remote add origin https://github.com/leozamberlan/leozdev.git
git push -u origin main
```

> ⚠️ Substitua `leozamberlan` pelo seu usuário real do GitHub se for diferente.

---

## ETAPA 2 · Deploy na Vercel

### 2.1 — Criar conta na Vercel
1. Acesse https://vercel.com
2. Clique **Sign up with GitHub** — use a mesma conta do GitHub
3. Autorize o acesso

### 2.2 — Importar o projeto
1. No dashboard da Vercel, clique em **Add New → Project**
2. Selecione o repositório `leozdev`
3. Vercel detecta Next.js automaticamente. Deixe todas as configurações padrão
4. Clique em **Deploy**
5. Aguarde ~2 minutos. Você receberá uma URL como `leozdev.vercel.app`

> ✅ Seu site já está online nessa URL. Agora vamos apontar o domínio real.

---

## ETAPA 3 · Apontar leozdev.com para a Vercel

### 3.1 — Adicionar domínio na Vercel
1. No projeto na Vercel, vá em **Settings → Domains**
2. Digite `leozdev.com` e clique **Add**
3. Adicione também `www.leozdev.com`
4. A Vercel vai mostrar dois registros DNS para configurar. **Copie esses valores.**

Eles serão algo assim:
```
Tipo: A
Nome: @
Valor: 76.76.21.21

Tipo: CNAME
Nome: www
Valor: cname.vercel-dns.com
```

### 3.2 — Configurar DNS no GoDaddy
1. Acesse https://dcc.godaddy.com/control/portfolio
2. Clique em **leozdev.com → DNS**
3. Na lista de registros:
   - Edite o registro **A** existente (ou adicione):
     - Tipo: `A`
     - Nome: `@`
     - Valor: `76.76.21.21`
     - TTL: `600`
   - Adicione o registro **CNAME**:
     - Tipo: `CNAME`
     - Nome: `www`
     - Valor: `cname.vercel-dns.com`
     - TTL: `600`
4. Salve as alterações

### 3.3 — Aguardar propagação do DNS
- Pode levar de **5 minutos a 48 horas** (geralmente menos de 1h)
- Para verificar, acesse: https://dnschecker.org e pesquise `leozdev.com`
- Quando aparecer o IP `76.76.21.21` verde em todos os locais, está pronto

---

## ETAPA 4 · Verificar

Acesse https://leozdev.com — você deve ver a página "Em construção".

A Vercel gera o certificado HTTPS automaticamente. ✅

---

## Deploy contínuo (automático)

A partir de agora, qualquer `git push` para `main` atualiza o site automaticamente:

```bash
# Workflow diário
git add .
git commit -m "feat: nova seção de projetos"
git push                  # ← Vercel faz deploy em ~1 min
```

---

## Rotas disponíveis

| URL | O que exibe |
|---|---|
| `leozdev.com` | Página "Em construção" (pública) |
| `leozdev.com/draft` | Portfólio completo (rascunho local) |

> ⚠️ A rota `/draft` está acessível publicamente por enquanto. Para proteger com senha, avise e implementamos autenticação na v0.2.

---

## Próximas etapas de dev

```
v0.1  ✅  Estrutura + Coming Soon + Deploy
v0.2  ⏳  Framer Motion — animações de entrada
v0.3  ⏳  Universo 2D interativo (Canvas/SVG)
v1.0  ⏳  Universo 3D (Three.js / React Three Fiber)
```
