# Headers de segurança para a hospedagem

O build é estático. A CSP já sai em `<meta http-equiv="content-security-policy">` em cada página,
com hash de cada script (Astro `security.csp`). Os headers abaixo não podem ir em `<meta>` e
precisam ser configurados onde o site for publicado. A genius não publica: este arquivo vai no PR
para quem configurar a hospedagem.

## Valores

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
Content-Security-Policy: frame-ancestors 'self'
X-Frame-Options: SAMEORIGIN
```

- `frame-ancestors` só funciona em header (a CSP em `<meta>` ignora). As duas CSPs se somam: a do header
  só com `frame-ancestors`, a da página com o resto.
- `preload` no HSTS só depois de o domínio e todos os subdomínios estarem em HTTPS.
- Se o site usar câmera, localização ou pagamento, libere só aquela permissão.

## Formatos comuns

**Arquivo `_headers` na pasta publicada** (Netlify, Cloudflare Pages e outras): salve como `public/_headers`.

```
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Content-Security-Policy: frame-ancestors 'self'
  X-Frame-Options: SAMEORIGIN

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
```

**Apache (`.htaccess`, hospedagem compartilhada)**

```apache
<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
  Header always set Content-Security-Policy "frame-ancestors 'self'"
  Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>
<FilesMatch "^/_astro/">
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
```

**nginx**

```nginx
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" always;
add_header Content-Security-Policy "frame-ancestors 'self'" always;
add_header X-Frame-Options "SAMEORIGIN" always;
location /_astro/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
```

## Conferir depois de publicar

```bash
node <skill>/scripts/headers.mjs https://dominio-do-cliente.com.br --paginas=/,/contato
```
