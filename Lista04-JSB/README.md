# 📊 Lista 04 - JavaScript Básico - Manipuladores de Eventos

## 🎯 Objetivos de Aprendizagem

✅ **Manipuladores de Eventos**: Resposta dinâmica às ações do usuário  
✅ **Seleção Aleatória**: Geração de números e seleções randômicas  
✅ **Manipulação de Arrays**: Clonagem, embaralhamento e remoção de elementos  
✅ **Atualização Dinâmica de Conteúdo**: Modificação de texto, imagens e estilos  
✅ **Lógica Condicional Avançada**: Comparações e determinação de resultados  
✅ **Simulação de Dados**: Criação de cenários fictícios realistas

## 📋 Descrição do Projeto

Sistema de simulação dos resultados fictícios das eleições presidenciais brasileiras de 2022. A aplicação apresenta uma interface interativa que permite gerar resultados aleatórios com apenas um clique, exibindo:

- **2 candidatos selecionados aleatoriamente** dos 4 disponíveis
- **Percentuais de votação gerados dinamicamente** (totalizando 100%)
- **Imagens dos candidatos** atualizadas automaticamente
- **Informações dos partidos** correspondentes
- **Identificação do vencedor** com base nos percentuais

### 👥 Candidatos Disponíveis

| Candidato                 | Partido | Imagem         |
| ------------------------- | ------- | -------------- |
| Luiz Inácio Lula da Silva | PT      | candidato2.png |
| Jair Bolsonaro            | PL      | candidato1.png |
| Simone Tebet              | MDB     | candidato4.png |
| Ciro Gomes                | PDT     | candidato3.png |

## 💻 Novos Conceitos de JavaScript Abordados

### 🎲 Geração de Números Aleatórios

```javascript
// Geração de percentual de votos
numVotos = Math.round(Math.random() * 100);
vetVotos = [numVotos, 100 - numVotos];

// Seleção aleatória de candidatos
indiceCand = Math.floor(Math.random() * copiaCand.length);
```

### 🔄 Manipulação Avançada de Arrays

```javascript
// Clonagem de array usando spread operator
copiaCand = [...candidatos];

// Remoção aleatória de elementos
indiceCand = copiaCand.splice(
  Math.floor(Math.random() * copiaCand.length),
  1
)[0];
```

### 🔄 Atualização Dinâmica do DOM

```javascript
// Atualização simultânea de múltiplos elementos
document.getElementById(`candSorteado${i}`).innerHTML = indiceCand.nome;
document.getElementById(`pastCand${i}`).innerHTML = indiceCand.partido;
document.getElementById(`imgCand${i}`).src = `assets/img/${indiceCand.img}`;
```

## 🛠️ Possíveis Melhorias

- [ ] Histórico de resultados anteriores
- [ ] Simulação de múltiplas eleições
- [ ] Estatísticas de candidatos mais sorteados
- [ ] Loading indicator durante processamento
- [ ] Tratamento de erros de carregamento de imagens
- [ ] Margem de erro nos percentuais

---

_Desenvolvido como atividade acadêmica para aprendizado de JavaScript básico_ 🗳️
