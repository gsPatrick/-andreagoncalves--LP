# Anatomia

| Seção | Camadas | Driver | Sem JS |
|---|---|---|---|
| Hero | texto + retrato | nenhum | igual |
| Reviews | nota + lista de avaliações | nenhum | igual |
| Treatments | lista + bandeja sticky | clique | lista aparece; agendar pelos outros botões |
| Assessment | relevo em negativo → título | interseção (WordReveal) | título visível |
| Credentials | retrato + texto | nenhum | igual |
| Contact | fotos, dados, mapa SVG | nenhum | igual |

`lib/relief.js` calcula as linhas da seção escura. Depois de mudar, rode `npm run poster`.
Armadilhas: filho de flex sem `min-width: 0` estourou a tela no celular; `isMobile` do Playwright escondeu esse erro.
Grid com imagem: usar `minmax(0, 1fr)`; `1fr` puro estourou a seção Contact no celular.
