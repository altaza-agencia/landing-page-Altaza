# Como Adicionar as Imagens da Altaza

## 📷 Imagens que você precisa salvar:

### 1. Logo Principal
- **Arquivo:** Salve a primeira imagem (logo colorido) como `logo-altaza-original.png`
- **Local:** Pasta raiz do projeto
- **Uso:** Para materiais de alta resolução e impressão

### 2. Logo Símbolo 
- **Arquivo:** Salve a segunda imagem (símbolo branco) como `logo-symbol-white.png`
- **Local:** Pasta raiz do projeto  
- **Uso:** Para favicon e versões pequenas

### 3. Paleta de Cores
- **Arquivo:** Salve a terceira imagem como `paleta-cores.png`
- **Local:** Pasta `images/`
- **Uso:** Referência para designers

## 🔄 Como atualizar o site:

### Passo 1: Substitua os logos SVG pelos PNGs reais (opcional)
Se quiser usar as imagens originais em vez dos SVGs que criei:

1. No arquivo `index.html`, linha 17:
   ```html
   <!-- Atual -->
   <img src="logo-altaza.svg" alt="Altaza - Marketing que Conecta" class="logo">
   
   <!-- Trocar por -->
   <img src="logo-altaza-original.png" alt="Altaza - Marketing que Conecta" class="logo">
   ```

2. No arquivo `index.html`, linha 414:
   ```html
   <!-- Atual -->
   <img src="logo-altaza-white.svg" alt="Altaza" class="footer-logo">
   
   <!-- Trocar por -->
   <img src="logo-symbol-white.png" alt="Altaza" class="footer-logo">
   ```

### Passo 2: Atualize o favicon
Adicione no `<head>` do `index.html`:
```html
<link rel="icon" type="image/png" href="logo-symbol-white.png">
<link rel="apple-touch-icon" href="logo-symbol-white.png">
```

### Passo 3: Adicione outras imagens do projeto
Substitua os placeholders na pasta `images/` por:
- Foto real da equipe
- Screenshots dos projetos
- Fotos dos clientes

## 📋 Checklist de imagens:

- [ ] `logo-altaza-original.png` - Logo principal salvo
- [ ] `logo-symbol-white.png` - Símbolo branco salvo  
- [ ] `images/paleta-cores.png` - Paleta de cores salva
- [ ] Favicon atualizado no HTML
- [ ] Fotos da equipe atualizadas
- [ ] Screenshots dos projetos adicionados
- [ ] Fotos dos clientes adicionadas

## 🎨 Cores confirmadas:
- **Azul Principal:** #0A3D62
- **Azul Claro:** #0AC62  
- **Cinza Escuro:** #2F3542
- **Cinza Claro:** #DDE0E4
- **Laranja:** #E67E22
- **Branco:** #FFFFFF

Todas essas cores já estão aplicadas corretamente no CSS do site!

