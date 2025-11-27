# Guia de Deploy para HostGator

## Pré-requisitos
- Conta HostGator com acesso SSH ou cPanel
- Node.js instalado (ou acesso a ferramenta de build local)
- Variáveis de ambiente configuradas

## Passo 1: Build do Projeto

No seu computador local (após clonar do GitHub):

```bash
# Instalar dependências
npm install

# Criar build de produção
npm run build
```

Isso criará uma pasta `dist/` com todos os arquivos estáticos.

## Passo 2: Configurar Variáveis de Ambiente

Antes do build, crie um arquivo `.env` na raiz do projeto com:

```
VITE_SUPABASE_URL=https://mkcwglbvuwpnqpxqulrm.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1rY3dnbGJ2dXdwbnFweHF1bHJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzNzEzMjIsImV4cCI6MjA3ODk0NzMyMn0.txw0Y0hxIQ0Vny9X2aXMZax8MWmPlGGOQ-ayW3bIMKk
```

## Passo 3: Upload para HostGator

### Opção A: Via FTP/cPanel File Manager
1. Acesse o File Manager do cPanel
2. Navegue até `public_html/`
3. Crie uma pasta chamada `black-friday/`
4. Faça upload de **todo o conteúdo** da pasta `dist/` para dentro de `public_html/black-friday/`

### Opção B: Via SSH (se disponível)
```bash
# Compactar a pasta dist
cd seu-projeto
tar -czf dist.tar.gz dist/

# Fazer upload via SCP
scp dist.tar.gz usuario@seu-servidor.hostgator.com:~/

# Conectar via SSH
ssh usuario@seu-servidor.hostgator.com

# Extrair na pasta correta
cd public_html
mkdir -p black-friday
cd black-friday
tar -xzf ~/dist.tar.gz --strip-components=1
```

## Passo 4: Configurar .htaccess

Crie um arquivo `.htaccess` dentro de `public_html/black-friday/` com o seguinte conteúdo:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /black-friday/
  
  # Redirecionar todas as requisições para index.html (SPA)
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /black-friday/index.html [L]
</IfModule>

# Configurações de cache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Compressão
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

## Estrutura Final no Servidor

```
public_html/
└── black-friday/
    ├── .htaccess
    ├── index.html
    ├── assets/
    │   ├── index-[hash].js
    │   ├── index-[hash].css
    │   └── hero-banner-[hash].jpg
    └── robots.txt
```

## Passo 5: Testar

Acesse: https://www.investapex.com.br/black-friday

## Importante: Edge Functions

⚠️ **ATENÇÃO**: As Edge Functions (envio de email) estão hospedadas no Lovable Cloud/Supabase e continuarão funcionando automaticamente. Você não precisa configurar nada adicional.

O formulário enviará os dados para:
`https://mkcwglbvuwpnqpxqulrm.supabase.co/functions/v1/send-lead-email`

## Atualizações Futuras

Para atualizar o site:
1. Faça as alterações no Lovable
2. Sincronize com GitHub
3. Faça pull das mudanças localmente
4. Execute `npm run build` novamente
5. Substitua o conteúdo da pasta `black-friday/` no servidor

## Troubleshooting

### Página em branco ou erro 404
- Verifique se o arquivo `.htaccess` está presente
- Confirme que o mod_rewrite está ativado no servidor
- Verifique os caminhos no navegador (deve ser `/black-friday/`)

### Formulário não envia
- Verifique as variáveis de ambiente no build
- Confirme que o RESEND_API_KEY está configurado no Lovable Cloud
- Verifique o console do navegador para erros

### CSS/JS não carrega
- Limpe o cache do navegador
- Verifique se todos os arquivos da pasta `assets/` foram enviados
- Confirme que o `base: '/black-friday/'` está no vite.config.ts

## Suporte

Para mais informações:
- Documentação Lovable: https://docs.lovable.dev/
- HostGator: https://www.hostgator.com.br/suporte
