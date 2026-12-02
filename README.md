# Dra. Andréa Gonçalves: proposta de site

Página única para a biomédica esteta Dra. Andréa Gonçalves, de Itabuna (BA).
É uma proposta em aprovação: não é o site oficial e está fora dos buscadores.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3101

## Publicar na Vercel

Importe o repositório e mantenha as opções padrão. Com domínio próprio, crie a variável `SITE_URL` com o endereço completo.

## Estrutura

- `app/`: página, estilos gerais e ícones
- `components/`: peças da página (atoms, molecules, organisms)
- `lib/content.js`: textos, tratamentos, avaliações e telefone
- `public/fotos/`: imagens, fáceis de trocar (mesmo nome, mesmo formato)
- `ANATOMY.md`: como cada seção funciona

## Antes de virar site oficial

- Preencher o número do CRBM em `components/organisms/Credentials/Credentials.js`
- Trocar as fotos pelas originais autorizadas
- Retirar o aviso de demonstração e o `robots` de `app/layout.js`
