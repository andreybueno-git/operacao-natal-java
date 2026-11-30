/* GERADO por ferramentas/conferir_java.py em 29/11/2026 20:47 (javac 25.0.1). Não edite à mão: todo código e toda
   saída aqui foram compilados e rodados. c = código do slide, s = saída do console,
   v = saída de cada variante (um valor trocado), erro = mensagem real do Java. */
window.CODIGOS = {
 "classe": {
  "c": "public class Main {\n\n}"
 },
 "main-vazio": {
  "c": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
  "s": ""
 },
 "hello": {
  "c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}",
  "s": "Hello, World!"
 },
 "a1": {
  "c": "// dentro do main\nSystem.out.println(\"*** NatalTech ***\");\nSystem.out.println(\"Ho Ho Ho! Bem-vindos ao FlashClip!\");\nSystem.out.println(\"\");\nSystem.out.println(\"Assinado: Duke\");",
  "s": "*** NatalTech ***\nHo Ho Ho! Bem-vindos ao FlashClip!\n\nAssinado: Duke"
 },
 "a1-linha-em-branco-no-editor": {
  "c": "System.out.println(\"*** NatalTech ***\");\nSystem.out.println(\"Ho Ho Ho! Bem-vindos ao FlashClip!\");\n\nSystem.out.println(\"Assinado: Duke\");",
  "s": "*** NatalTech ***\nHo Ho Ho! Bem-vindos ao FlashClip!\nAssinado: Duke"
 },
 "a1-println-vazio": {
  "c": "System.out.println(\"A\");\nSystem.out.println();\nSystem.out.println(\"B\");",
  "s": "A\n\nB"
 },
 "variavel": {
  "c": "int quantidade = 3;",
  "s": ""
 },
 "aspas": {
  "c": "String nome = \"Bola\";\nchar setor = 'A';\nint quantidade = 3;",
  "s": ""
 },
 "aspas-erro": {
  "c": "int quantidade = \"3\";",
  "erro": "incompatible types: String cannot be converted to int"
 },
 "mostrar": {
  "c": "// dentro do main\nString nome = \"Bola\";\nSystem.out.println(nome);\nSystem.out.println(\"nome\");",
  "s": "Bola\nnome"
 },
 "concat": {
  "c": "int quantidade = 3;\nSystem.out.println(\"Quantidade: \" + quantidade);\nSystem.out.println(\"Bola\" + \" | \" + quantidade);",
  "s": "Quantidade: 3\nBola | 3"
 },
 "concat-sem-espaco": {
  "c": "System.out.println(\"Quantidade:\" + quantidade);",
  "s": "Quantidade:3"
 },
 "soma1": {
  "c": "System.out.println(2 + 3);",
  "s": "5"
 },
 "soma2": {
  "c": "System.out.println(\"2\" + \"3\");",
  "s": "23"
 },
 "soma3": {
  "c": "System.out.println(\"Total: \" + 2 + 3);",
  "s": "Total: 23"
 },
 "soma4": {
  "c": "System.out.println(\"Total: \" + (2 + 3));",
  "s": "Total: 5"
 },
 "aritmeticos": {
  "c": "int soma = 3 + 5;\nint subtracao = 10 - 4;\nint multiplicacao = 4 * 6;\nint divisao = 17 / 5;  // 3\nint resto = 17 % 5;  // 2",
  "s": "8\n6\n24\n3\n2"
 },
 "inventario": {
  "c": "// dentro do main\nString nome = \"Bola\";\nint quantidade = 3;\ndouble valor = 29.90;\nchar setor = 'A';\nboolean embrulhado = true;\nSystem.out.println(nome + \" | \" + quantidade);\nSystem.out.println(\"Valor: R$ \" + valor);\nSystem.out.println(\"Setor \" + setor);\nSystem.out.println(\"Embrulhado? \" + embrulhado);",
  "s": "Bola | 3\nValor: R$ 29.9\nSetor A\nEmbrulhado? true"
 },
 "a2": {
  "c": "String nome = \"Carrinho\";\nint quantidade = 4;\ndouble valor = 12.50;\nchar setor = 'B';\nboolean embrulhado = false;\n\nSystem.out.println(\"Presente: \" + nome + \" (setor \" + setor + \")\");\nSystem.out.println(\"Quantidade: \" + quantidade + \" x R$ \" + valor);\nSystem.out.println(\"Total: R$ \" + (quantidade * valor));\nSystem.out.println(\"Com a reserva: \" + (quantidade + 2));\nSystem.out.println(\"Embrulhado? \" + embrulhado);",
  "s": "Presente: Carrinho (setor B)\nQuantidade: 4 x R$ 12.5\nTotal: R$ 50.0\nCom a reserva: 6\nEmbrulhado? false"
 },
 "a2-armadilha": {
  "c": "System.out.println(\"Com a reserva: \" + quantidade + 2);",
  "s": "Com a reserva: 42"
 },
 "a2-total-sem-parenteses": {
  "c": "System.out.println(\"Total: R$ \" + quantidade * valor);",
  "s": "Total: R$ 50.0"
 },
 "comentarios": {
  "c": "// comentário de uma linha\n/* comentário de\nvárias linhas */\nSystem.out.println(\"Oi!\"); // depois do código também",
  "s": "Oi!"
 },
 "condicao": {
  "c": "int quantidade = 3;\nSystem.out.println(quantidade > 0);",
  "s": "true",
  "v": {
   "0": "false"
  }
 },
 "condicao-expr": {
  "c": "quantidade > 0",
  "s": "true"
 },
 "relacionais": {
  "s": "true\nfalse\ntrue\nfalse\ntrue\nfalse"
 },
 "atribui": {
  "c": "quantidade = 3;",
  "s": "3"
 },
 "compara": {
  "c": "quantidade == 3",
  "s": "true"
 },
 "if": {
  "c": "int quantidade = 3;\n\nif (quantidade > 0) {\n    System.out.println(\"Entrega liberada!\");\n}",
  "s": "Entrega liberada!"
 },
 "a3": {
  "c": "int quantidade = 2;\n\nif (quantidade > 0) {\n    System.out.println(\"Tem presentes!\");\n}\nSystem.out.println(\"Conferência encerrada.\");",
  "s": "Tem presentes!\nConferência encerrada.",
  "v": {
   "0": "Conferência encerrada."
  }
 },
 "else": {
  "c": "if (quantidade > 0) {\n    System.out.println(\"Tem presentes!\");\n} else {\n    System.out.println(\"Sem presentes!\");\n}",
  "s": "Tem presentes!",
  "v": {
   "0": "Sem presentes!"
  }
 },
 "a4": {
  "c": "int quantidade = 0;\n\nif (quantidade > 0) {\n    System.out.println(\"Tem presentes!\");\n} else {\n    System.out.println(\"Sem presentes!\");\n}\nSystem.out.println(\"Conferência encerrada.\");",
  "s": "Sem presentes!\nConferência encerrada.",
  "v": {
   "1": "Tem presentes!\nConferência encerrada.",
   "-2": "Sem presentes!\nConferência encerrada."
  }
 },
 "a4-else-fora-do-lugar": {
  "c": "int quantidade = 0;\n\nif (quantidade > 0) {\n    System.out.println(\"Tem presentes!\");\n}\nSystem.out.println(\"Conferência encerrada.\");\nelse {\n    System.out.println(\"Sem presentes!\");\n}",
  "erro": "'else' without 'if'"
 },
 "elseif": {
  "c": "int quantidade = 3;\nif (quantidade == 0) {\n    System.out.println(\"Sem presentes!\");\n} else if (quantidade < 5) {\n    System.out.println(\"Estoque baixo!\");\n} else {\n    System.out.println(\"Estoque suficiente!\");\n}",
  "s": "Estoque baixo!",
  "v": {
   "0": "Sem presentes!",
   "4": "Estoque baixo!",
   "5": "Estoque suficiente!"
  }
 },
 "ordem-trocada": {
  "s": "Estoque baixo!"
 },
 "logicos": {
  "s": "true\nfalse\ntrue\nfalse\nfalse\ntrue"
 },
 "duas-condicoes": {
  "c": "int quantidade = 3;\nboolean comprado = true;\nif (quantidade > 0 && comprado) {\n    System.out.println(\"Entrega liberada!\");\n} else {\n    System.out.println(\"Entrega pendente!\");\n}",
  "s": "Entrega liberada!",
  "v": {
   "comprado false": "Entrega pendente!"
  }
 },
 "a5": {
  "c": "int quantidade = 3;\nboolean pago = true;\nboolean embrulhado = false;\n\nif (quantidade == 0) {\n    System.out.println(\"Sem presentes!\");\n} else if (!pago) {\n    System.out.println(\"Aguardando pagamento!\");\n} else if (!embrulhado) {\n    System.out.println(\"Embrulhe antes de entregar!\");\n} else {\n    System.out.println(\"Pode ir para o trenó!\");\n}",
  "s": "Embrulhe antes de entregar!",
  "v": {
   "ficha B": "Sem presentes!",
   "ficha C": "Aguardando pagamento!",
   "tudo certo": "Pode ir para o trenó!",
   "quantidade 0": "Sem presentes!",
   "pago false": "Aguardando pagamento!"
  }
 },
 "repetido": {
  "c": "System.out.println(\"Presente 1 embalado!\");\nSystem.out.println(\"Presente 2 embalado!\");\nSystem.out.println(\"Presente 3 embalado!\");\n// ... e mais 97 linhas?!",
  "s": "Presente 1 embalado!\nPresente 2 embalado!\nPresente 3 embalado!"
 },
 "for": {
  "c": "for (int i = 1; i <= 5; i++) {\n    System.out.println(\"Presente \" + i);\n}",
  "s": "Presente 1\nPresente 2\nPresente 3\nPresente 4\nPresente 5"
 },
 "incremento": {
  "s": "2\n3\n2\n1"
 },
 "for-mesa": {
  "c": "for (int i = 1; i <= 3; i++) {\n    System.out.println(\"Presente \" + i);\n}",
  "s": "Presente 1\nPresente 2\nPresente 3"
 },
 "for-embalado": {
  "c": "for (int i = 1; i <= 5; i++) {\n    System.out.println(\"Presente \" + i\n        + \" embalado!\");\n}",
  "s": "Presente 1 embalado!\nPresente 2 embalado!\nPresente 3 embalado!\nPresente 4 embalado!\nPresente 5 embalado!",
  "v": {
   "100": "Presente 1 embalado!\nPresente 2 embalado!\nPresente 3 embalado!\nPresente 4 embalado!\nPresente 5 embalado!\nPresente 6 embalado!\nPresente 7 embalado!\nPresente 8 embalado!\nPresente 9 embalado!\nPresente 10 embalado!\nPresente 11 embalado!\nPresente 12 embalado!\nPresente 13 embalado!\nPresente 14 embalado!\nPresente 15 embalado!\nPresente 16 embalado!\nPresente 17 embalado!\nPresente 18 embalado!\nPresente 19 embalado!\nPresente 20 embalado!\nPresente 21 embalado!\nPresente 22 embalado!\nPresente 23 embalado!\nPresente 24 embalado!\nPresente 25 embalado!\nPresente 26 embalado!\nPresente 27 embalado!\nPresente 28 embalado!\nPresente 29 embalado!\nPresente 30 embalado!\nPresente 31 embalado!\nPresente 32 embalado!\nPresente 33 embalado!\nPresente 34 embalado!\nPresente 35 embalado!\nPresente 36 embalado!\nPresente 37 embalado!\nPresente 38 embalado!\nPresente 39 embalado!\nPresente 40 embalado!\nPresente 41 embalado!\nPresente 42 embalado!\nPresente 43 embalado!\nPresente 44 embalado!\nPresente 45 embalado!\nPresente 46 embalado!\nPresente 47 embalado!\nPresente 48 embalado!\nPresente 49 embalado!\nPresente 50 embalado!\nPresente 51 embalado!\nPresente 52 embalado!\nPresente 53 embalado!\nPresente 54 embalado!\nPresente 55 embalado!\nPresente 56 embalado!\nPresente 57 embalado!\nPresente 58 embalado!\nPresente 59 embalado!\nPresente 60 embalado!\nPresente 61 embalado!\nPresente 62 embalado!\nPresente 63 embalado!\nPresente 64 embalado!\nPresente 65 embalado!\nPresente 66 embalado!\nPresente 67 embalado!\nPresente 68 embalado!\nPresente 69 embalado!\nPresente 70 embalado!\nPresente 71 embalado!\nPresente 72 embalado!\nPresente 73 embalado!\nPresente 74 embalado!\nPresente 75 embalado!\nPresente 76 embalado!\nPresente 77 embalado!\nPresente 78 embalado!\nPresente 79 embalado!\nPresente 80 embalado!\nPresente 81 embalado!\nPresente 82 embalado!\nPresente 83 embalado!\nPresente 84 embalado!\nPresente 85 embalado!\nPresente 86 embalado!\nPresente 87 embalado!\nPresente 88 embalado!\nPresente 89 embalado!\nPresente 90 embalado!\nPresente 91 embalado!\nPresente 92 embalado!\nPresente 93 embalado!\nPresente 94 embalado!\nPresente 95 embalado!\nPresente 96 embalado!\nPresente 97 embalado!\nPresente 98 embalado!\nPresente 99 embalado!\nPresente 100 embalado!"
  }
 },
 "a6": {
  "c": "for (int i = 1; i <= 8; i++) {\n    System.out.println(\"Presente \" + i\n        + \" embalado!\");\n}",
  "s": "Presente 1 embalado!\nPresente 2 embalado!\nPresente 3 embalado!\nPresente 4 embalado!\nPresente 5 embalado!\nPresente 6 embalado!\nPresente 7 embalado!\nPresente 8 embalado!",
  "v": {
   "<": "Presente 1 embalado!\nPresente 2 embalado!\nPresente 3 embalado!\nPresente 4 embalado!\nPresente 5 embalado!\nPresente 6 embalado!\nPresente 7 embalado!"
  }
 },
 "while": {
  "c": "int restantes = 3;\nwhile (restantes > 0) {\n    System.out.println(\"Falta embalar: \" + restantes);\n    restantes--;\n}\nSystem.out.println(\"Tudo embalado!\");",
  "s": "Falta embalar: 3\nFalta embalar: 2\nFalta embalar: 1\nTudo embalado!"
 },
 "loop-infinito": {
  "c": "int restantes = 3;\nwhile (restantes > 0) {\n    System.out.println(\"Falta embalar: \" + restantes);\n    // esqueceu o restantes--\n}",
  "s": "Falta embalar: 3"
 },
 "a7": {
  "c": "for (int i = 10; i >= 2; i = i - 2) {\n    System.out.println(\"Contagem: \" + i);\n}\nSystem.out.println(\"Feliz Natal!\");",
  "s": "Contagem: 10\nContagem: 8\nContagem: 6\nContagem: 4\nContagem: 2\nFeliz Natal!",
  "v": {
   "i >= 1": "Contagem: 10\nContagem: 8\nContagem: 6\nContagem: 4\nContagem: 2\nFeliz Natal!",
   "i >= 0": "Contagem: 10\nContagem: 8\nContagem: 6\nContagem: 4\nContagem: 2\nContagem: 0\nFeliz Natal!"
  }
 },
 "a7-while": {
  "c": "int i = 10;\nwhile (i >= 2) {\n    System.out.println(\"Contagem: \" + i);\n    i = i - 2;\n}\nSystem.out.println(\"Feliz Natal!\");",
  "s": "Contagem: 10\nContagem: 8\nContagem: 6\nContagem: 4\nContagem: 2\nFeliz Natal!"
 },
 "etapa1": {
  "c": "String nome = \"Bola\";\nint quantidade = 3;\nSystem.out.println(nome + \": \" + quantidade);",
  "s": "Bola: 3"
 },
 "etapa2": {
  "c": "int quantidade = 3;\nif (quantidade == 0) {\n    System.out.println(\"Sem presentes!\");\n} else if (quantidade < 5) {\n    System.out.println(\"Estoque baixo!\");\n} else {\n    System.out.println(\"Estoque suficiente!\");\n}",
  "s": "Estoque baixo!"
 },
 "etapa3": {
  "c": "String nome = \"Bola\";\nint quantidade = 3;\nfor (int i = 1; i <= quantidade; i++) {\n    System.out.println(nome + \" \" + i + \" preparado!\");\n}",
  "s": "Bola 1 preparado!\nBola 2 preparado!\nBola 3 preparado!"
 },
 "a8": {
  "c": "String nome = \"Bola\";\nint quantidade = 3;\nif (quantidade < 0) {\n    System.out.println(\"Quantidade inválida!\");\n} else if (quantidade == 0) {\n    System.out.println(\"Nenhum presente para preparar!\");\n} else if (quantidade < 5) {\n    System.out.println(\"Estoque baixo!\");\n} else {\n    System.out.println(\"Estoque suficiente!\");\n}\nfor (int i = 1; i <= quantidade; i++) {\n    System.out.println(nome + \" \" + i + \" preparado!\");\n}\nSystem.out.println(\"Feliz Natal!\");",
  "s": "Estoque baixo!\nBola 1 preparado!\nBola 2 preparado!\nBola 3 preparado!\nFeliz Natal!",
  "v": {
   "0": "Nenhum presente para preparar!\nFeliz Natal!",
   "5": "Estoque suficiente!\nBola 1 preparado!\nBola 2 preparado!\nBola 3 preparado!\nBola 4 preparado!\nBola 5 preparado!\nFeliz Natal!",
   "-1": "Quantidade inválida!\nFeliz Natal!",
   "4": "Estoque baixo!\nBola 1 preparado!\nBola 2 preparado!\nBola 3 preparado!\nBola 4 preparado!\nFeliz Natal!"
  }
 },
 "scanner-natal": {
  "c": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner entrada = new Scanner(System.in);\n        String nome = entrada.nextLine();\n        int quantidade = entrada.nextInt();\n\n        if (quantidade < 0) {\n            System.out.println(\"Quantidade inválida!\");\n        } else if (quantidade == 0) {\n            System.out.println(\"Nenhum presente para preparar!\");\n        } else if (quantidade < 5) {\n            System.out.println(\"Estoque baixo!\");\n        } else {\n            System.out.println(\"Estoque suficiente!\");\n        }\n        for (int i = 1; i <= quantidade; i++) {\n            System.out.println(nome + \" \" + i + \" preparado!\");\n        }\n        System.out.println(\"Feliz Natal!\");\n\n        entrada.close();\n    }\n}",
  "s": "Estoque baixo!\nBola 1 preparado!\nBola 2 preparado!\nBola 3 preparado!\nFeliz Natal!"
 },
 "scanner-stdin-vazio": {
  "erro": "java.util.NoSuchElementException: No line found"
 },
 "scanner": {
  "c": "import java.util.Scanner; // antes da classe\n\nScanner entrada = new Scanner(System.in);\nString nome = entrada.nextLine();\nint quantidade = entrada.nextInt();"
 },
 "scanner-muda": {
  "c": "import java.util.Scanner;\n\n// dentro do main, no lugar das variáveis fixas:\nScanner entrada = new Scanner(System.in);\nString nome = entrada.nextLine();\nint quantidade = entrada.nextInt();\n\n// ... o resto do NatalTech continua igual ...\n\nentrada.close();"
 }
};
