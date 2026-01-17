# 📝 Lista 03 - JavaScript Básico - Formulários

## 🎯 **Objetivos de Aprendizagem**

- ✅ **Manipulação de Formulários**: Captura e processamento de dados
- ✅ **Validação Client-Side**: Verificação de entrada antes do envio
- ✅ **Manipulação do DOM**: Acesso e modificação de elementos HTML
- ✅ **Tratamento de Eventos**: Resposta a ações do usuário
- ✅ **Lógica Condicional**: Estruturas if/else para tomada de decisões
- ✅ **Operações Matemáticas**: Cálculos e processamento numérico
- ✅ **UX/UI Básico**: Feedback adequado ao usuário

## 💻 **Novos Conceitos de JavaScript Abordados**

### 🔧 **Manipulação do DOM**

```javascript
// Acesso a elementos
document.getElementById("elemento"); // Ex01-07: Captura de campos
document.querySelector(".classe"); // Seleção avançada de elementos

// Manipulação de conteúdo
elemento.value; // Ex01-07: Obter/definir valores de input
elemento.innerHTML; // Modificação de conteúdo HTML
```

### 🖱️ **Eventos JavaScript**

```javascript
// Eventos de clique
onclick = "funcao()"; // Ex01-07: Botões de ação
addEventListener("click", funcao); // Forma alternativa

// Eventos de formulário
type = "reset"; // Ex07: Limpeza automática
onsubmit = "return validar()"; // Validação antes envio
```

### 🔐 **Validação de Formulários**

```javascript
// Validação sequencial (Ex07)
function validarFormulario() {
  // 1ª validação: campo obrigatório
  if (!validarLogin()) return false;

  // 2ª validação: confirmação de senha
  if (!validarSenhas()) return false;

  // Sucesso
  return true;
}
```

## 🚀 **Possíveis Melhorias**

- 🎨 **Interface e Experiência do Usuário**

- 🛡️ **Validações e Segurança**

- ⚡ **Performance e Otimização**

---

**Desenvolvido como atividade acadêmica para aprendizado de JavaScript básico 🚀**
