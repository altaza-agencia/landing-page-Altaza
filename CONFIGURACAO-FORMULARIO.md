# Configuração do Formulário de Contato - Altaza

## ✅ Formulário totalmente configurado e funcional!

O formulário de contato está **100% funcional** e configurado para enviar emails para a Altaza.

### 🚀 **Configuração atual:**

1. **Action e Method**: Formulário com `action="https://formspree.io/f/mvgqnqjy"` e `method="POST"`
2. **Campos com name**: Todos os campos têm atributos `name` corretos
3. **Campos hidden**: Configurações especiais do Formspree para melhor funcionamento
4. **Fallback duplo**: Funciona com JavaScript e também com envio direto
5. **Validação robusta**: Campos obrigatórios e validação de email

### 📋 **Estrutura do formulário:**

```html
<form class="contact-form" action="https://formspree.io/f/mvgqnqjy" method="POST">
    <input type="hidden" name="_next" value="https://altaza.com.br/obrigado">
    <input type="hidden" name="_subject" value="Nova mensagem do site Altaza">
    
    <input type="text" name="name" placeholder="Seu nome" required>
    <input type="email" name="email" placeholder="Seu e-mail" required>
    <input type="tel" name="phone" placeholder="Seu telefone">
    <textarea name="message" placeholder="Sua mensagem" required></textarea>
    
    <button type="submit">Enviar mensagem</button>
</form>
```

### 🔧 **Como funciona:**

1. **JavaScript ativo**: Envio via fetch com feedback visual
2. **Fallback automático**: Se JavaScript falhar, usa envio direto do formulário
3. **Validação**: Campos obrigatórios e email válido
4. **Notificações**: Feedback em tempo real para o usuário

### 📧 **Para receber os emails:**

1. Acesse [https://formspree.io/](https://formspree.io/)
2. Faça login com a conta da Altaza
3. Vá em "Forms" e procure o formulário com ID `mvgqnqjy`
4. Configure o email de destino nas configurações

### 🧪 **Testando o formulário:**

1. Abra o site: `http://localhost:8000`
2. Vá até a seção "Contato"
3. Preencha o formulário:
   - **Nome**: Seu nome (obrigatório)
   - **Email**: Seu email (obrigatório)
   - **Telefone**: Seu telefone (opcional)
   - **Mensagem**: Uma mensagem de teste (obrigatório)
4. Clique em "Enviar mensagem"

### ✅ **Funcionalidades:**

- ✅ **Envio via JavaScript** com feedback visual
- ✅ **Fallback para envio direto** se JavaScript falhar
- ✅ **Validação de campos** obrigatórios
- ✅ **Validação de email** com regex
- ✅ **Notificações** de sucesso e erro
- ✅ **Reset automático** após envio
- ✅ **Campos com name** corretos
- ✅ **Action e method** configurados

### 🎯 **Campos do formulário:**

- **Nome** (`name="name"`): Campo obrigatório
- **Email** (`name="email"`): Campo obrigatório com validação
- **Telefone** (`name="phone"`): Campo opcional
- **Mensagem** (`name="message"`): Campo obrigatório

### 🔒 **Segurança:**

- **Validação client-side**: Campos obrigatórios e email válido
- **Validação server-side**: Formspree valida no servidor
- **Proteção contra spam**: Formspree tem proteções automáticas

### 📊 **Limites do Formspree:**

- **Gratuito**: 50 submissões por mês
- **Pago**: Planos a partir de $8/mês para mais submissões

---

## 🎉 **O formulário está pronto para produção!**

**Funciona com ou sem JavaScript** e garante que as mensagens cheguem até você! 