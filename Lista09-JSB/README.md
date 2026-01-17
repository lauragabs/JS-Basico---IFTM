# 🔍 Lista 09 - JavaScript Básico - Expressões Regulares (RegEx)

## 🎯 **Objetivos de Aprendizagem**

- ✅ **Expressões Regulares**: Validação avançada de padrões de texto
- ✅ **Máscaras de Entrada**: Formatação automática de campos (jMaskWiFi)
- ✅ **Validação de Formatos**: CPF, telefone, data, valores monetários e mais
- ✅ **Manipulação de Strings**: Testes de padrões complexos com RegEx

## 💻 **Novos Conceitos de JavaScript Abordados**

### 🔐 **Expressões Regulares (RegEx)**

```javascript
// Sintaxe básica
let padrao = /expressao/flags;

// Método test() - verifica se texto atende padrão
padrao.test(texto) ? alert("Válido") : alert("Inválido");

// Quantificadores
\d{3}     // Exatamente 3 dígitos
\d{2,3}   // De 2 a 3 dígitos
\d{1,}    // 1 ou mais dígitos
\d+       // 1 ou mais dígitos (equivalente)

// Classes de caracteres
\d        // Dígito [0-9]
[a-zA-Z]  // Letras maiúsculas e minúsculas
[^0-9]    // Qualquer caractere EXCETO dígitos
.         // Qualquer caractere (exceto quebra de linha)

// Âncoras
^         // Início da string
$         // Fim da string

// Grupos e alternativas
(x|y)     // x OU y
(abc)?    // Grupo opcional

// Flags
i         // Case insensitive (ignora maiúsc/minúsc)
```

### 🎭 **Máscaras de Entrada**

```javascript
// Aplicação automática de máscara durante digitação
onKeyPress="inserirMascara('idCampo', 'xx/xx/xxxx')"

// Formatos de máscara
'xxx.xxx.xxx-xx'        // CPF
'+xx(xx)xxxxx-xxxx'     // Telefone internacional
'xx/xx/xxxx'            // Data
'xx:xx:xx:xx'           // Cronômetro
```

### 📋 **Padrões de Validação Implementados**

```javascript
// Data de nascimento: dd/mm/aaaa ou dd/mm/aa
/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/

// CPF: xxx.xxx.xxx-xx
/^\d{3}\.\d{3}\.\d{3}-\d{2}$/

// Telefone: +yy(xx)xxxxx-xxxx
/^\+\d{2}\(\d{2}\)\d{5}-\d{4}$/

// Valores monetários: R$0,00 até R$999.999.999.999,99
/^R\$((\d{1,3})(\.\d{3}){0,3}|0),\d{2}$/

// Altura: 1,30 a 2,50 (validação por intervalo)
let valor = parseFloat(texto.replace(",", "."));
valor >= 1.3 && valor <= 2.5
```

## 📋 **Campos de Validação Implementados**

### 📅 **Data de Nascimento**
Formato: `dd/mm/aaaa` ou `dd/mm/aa` com validação de dias (01-31) e meses (01-12).

### 📝 **CPF**
Formato fixo: `xxx.xxx.xxx-xx` com pontos e hífen obrigatórios.

### 🎓 **Matrícula IFTM**
Formato: `IFTM-xxx/xxx-yy` (case insensitive, aceita letras e números nos 2 últimos caracteres).

### 📚 **Código de Disciplina (4 variações)**
1. **Básico**: `MT-xx.xxx-IFTM` (case insensitive)
2. **MT maiúsculo**: `MT-xx.xxx-IFTM` (MT obrigatoriamente maiúsculo)
3. **Com espaços**: `M T-12.345-I F T M` (permite 1 espaço entre letras)
4. **Com cidade**: `MT-12.345-IFTM Uberlândia` ou `MT-12.345-IFTM Uberlândia Centro`

### 🏫 **Nome do Campus**
Formato: `IFTM campus Uberlândia` ou `IFTM campus Uberlândia Centro`.

### 📞 **Telefone (2 variações)**
1. **Internacional**: `+yy(xx)xxxxx-xxxx` (código país + DDD + número)
2. **Nacional**: `(xx)xxxxx-xxxx` ou `(xxx)xxxxx-xxxx` (DDD com 2 ou 3 dígitos)

### 📏 **Altura**
Formato: `x,xx` ou `x.xx` com validação de intervalo válido entre **1,30m e 2,50m**.

### 💰 **Faturamento Anual**
Formato: `R$X,XX` até `R$999.999.999.999,99` com separadores de milhar e centavos obrigatórios.

### ⏱️ **Cronômetro**
Formato: `HH:MM:SS:CC` com validação de limites (HH ≤ 23, MM ≤ 59, SS ≤ 59, CC ≤ 99).

### 🔒 **Senha Complexa**
Formato customizado: `X&W.Y.Z-U,V.T` ou `X&W.Y-U,V.T` com regras específicas:
- **X**: 5+ caracteres alfanuméricos, `-`, `_` ou `.`
- **W**: Letras de `a` a `p` (maiúsc/minúsc)
- **Y**: Apenas vogais (`aeiou`)
- **Z**: Letras ou dígitos de 0-5 (opcional)
- **U**: Sem dígitos
- **V**: Exatamente 2 caracteres não alfanuméricos (exceto `ab01`)
- **T**: Qualquer caractere (exceto `a`, `b`, `0`, `1`)

## 🛠️ **Tecnologias Utilizadas**

- **HTML5**: Estrutura de formulário
- **JavaScript ES6+**: Lógica de validação
- **jMaskWiFi.js**: Biblioteca para máscaras de entrada automáticas
- **RegEx (Expressões Regulares)**: Padrões de validação avançados

## 📌 **Observações Importantes**

- ⚠️ As validações são apenas de **formato**, não verificam autenticidade (ex: CPF real)
- 🎨 Máscaras são aplicadas dinamicamente durante digitação via `onKeyPress`
- 🔍 Método `.test()` retorna `true` ou `false` para validação binária
- 📏 Validações de **intervalo numérico** (altura) usam conversão + comparação lógica

---

**Desenvolvido como atividade acadêmica para aprendizado de JavaScript básico 🔍🚀**