/**
 * Syntax Examples Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Tab-based code examples with syntax highlighting
 * - Clean code presentation with descriptions
 * - Responsive layout with proper spacing
 */

import { useState } from 'react';

interface CodeExample {
  id: string;
  label: string;
  filename: string;
  badge: string;
  code: string;
  description: string;
}

const CODE_EXAMPLES: CodeExample[] = [
  {
    id: 'hello',
    label: 'Hello World',
    filename: 'HelloWorld.java',
    badge: 'Básico',
    code: `// Todo programa Java começa com um método main
public class HelloWorld {

    public static void main(String[] args) {
        System.out.println("Olá, Java! ☕");
    }

}`,
    description: 'O ponto de entrada de qualquer aplicação Java standalone é o método public static void main(String[] args). A classe deve ter o mesmo nome do arquivo .java. A JVM localiza e chama esse método automaticamente na inicialização.',
  },
  {
    id: 'vars',
    label: 'Variáveis',
    filename: 'Variaveis.java',
    badge: 'Tipos',
    code: `// Tipos primitivos
int     numero  = 42;
double  preco   = 19.99;
boolean ativo   = true;
char    letra   = 'J';
long    big     = 9_999_999_999L;

// Wrappers e String
Integer boxed  = Integer.valueOf(100);
String  texto  = "Java é tipado";

// Inferência de tipo com var (Java 10+)
var lista = new ArrayList<String>();
var mapa  = Map.of("key", "value");`,
    description: 'Java é uma linguagem fortemente tipada. Todos os valores devem ter um tipo declarado. A partir do Java 10, você pode usar var para inferência de tipo local, deixando o compilador deduzir o tipo baseado no valor atribuído.',
  },
  {
    id: 'oo',
    label: 'Classes & OO',
    filename: 'Pessoa.java',
    badge: 'OOP',
    code: `public class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    public void apresentar() {
        System.out.println("Olá, sou " + nome);
    }

    public String getNome() { return nome; }
    public int getIdade() { return idade; }
}`,
    description: 'Java é orientada a objetos. Classes encapsulam dados (atributos) e comportamentos (métodos). Use modificadores de acesso (private, public) para controlar visibilidade. Construtores inicializam objetos.',
  },
  {
    id: 'streams',
    label: 'Streams',
    filename: 'StreamsExample.java',
    badge: 'Java 8+',
    code: `List<Integer> numeros = Arrays.asList(1, 2, 3, 4, 5);

// Filtrar e mapear
numeros.stream()
    .filter(n -> n % 2 == 0)
    .map(n -> n * 2)
    .forEach(System.out::println);

// Coletar resultados
List<Integer> pares = numeros.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());`,
    description: 'A API Streams (Java 8+) permite processamento funcional de coleções. Combine filter(), map(), reduce() e outras operações para transformar dados de forma declarativa e elegante.',
  },
  {
    id: 'records',
    label: 'Records',
    filename: 'Pessoa.java',
    badge: 'Java 16+',
    code: `// Records simplificam classes imutáveis
public record Pessoa(
    String nome,
    int idade,
    String email
) {}

// Uso
Pessoa p = new Pessoa("João", 30, "joao@example.com");
System.out.println(p.nome());
System.out.println(p);  // toString automático`,
    description: 'Records (Java 16+) são uma forma concisa de declarar classes imutáveis. Reduzem boilerplate eliminando a necessidade de getters, equals(), hashCode() e toString().',
  },
  {
    id: 'switch',
    label: 'Switch Moderno',
    filename: 'SwitchModerno.java',
    badge: 'Java 21+',
    code: `// Switch expression (Java 14+)
String resultado = switch(dia) {
    case SEGUNDA, TERÇA, QUARTA, QUINTA, SEXTA -> "Dia útil";
    case SÁBADO, DOMINGO -> "Fim de semana";
};

// Pattern matching (Java 21+)
Object obj = "Hello";
String resultado = switch(obj) {
    case String s -> "String: " + s;
    case Integer i -> "Inteiro: " + i;
    case null -> "Nulo";
    default -> "Outro";
};`,
    description: 'O switch moderno (Java 14+) é uma expressão que retorna valores. Pattern matching (Java 21+) permite desestruturação de tipos, tornando o código mais expressivo e seguro.',
  },
];

export default function SyntaxExamples() {
  const [activeTab, setActiveTab] = useState('hello');

  const activeExample = CODE_EXAMPLES.find(ex => ex.id === activeTab);

  return (
    <section id="sintaxe" className="py-20 md:py-32 bg-[#F8F7F4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#5A5248]" />
            <span className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase">
              <span className="text-[#D4A574]">02</span> Sintaxe
            </span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#1F3A5F] mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Código que<br />
            <span className="italic text-[#D4A574]">fala por si.</span>
          </h2>
          <p className="text-lg text-[#5A5248] font-light max-w-2xl">
            Exemplos comentados cobrindo fundamentos, orientação a objetos e os recursos modernos introduzidos no Java 8 em diante.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-[#E8E4DC]">
          {CODE_EXAMPLES.map((example) => (
            <button
              key={example.id}
              onClick={() => setActiveTab(example.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === example.id
                  ? 'bg-[#1F3A5F] text-white'
                  : 'bg-white text-[#5A5248] border border-[#E8E4DC] hover:border-[#D4A574] hover:text-[#1F3A5F]'
              }`}
            >
              {example.label}
            </button>
          ))}
        </div>

        {/* Code Card */}
        {activeExample && (
          <div className="bg-white rounded-xl border border-[#E8E4DC] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="bg-[#F8F7F4] px-6 py-4 border-b border-[#E8E4DC] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-sm font-mono text-[#5A5248]">{activeExample.filename}</span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FDF6F0] text-[#D4A574]">
                {activeExample.badge}
              </span>
            </div>

            {/* Code */}
            <pre className="bg-white px-6 py-6 overflow-x-auto text-sm font-mono text-[#1F3A5F] leading-relaxed">
              <code>{activeExample.code}</code>
            </pre>

            {/* Description */}
            <div className="px-6 py-4 border-t border-[#E8E4DC] bg-white">
              <p className="text-sm text-[#5A5248] font-light leading-relaxed">
                {activeExample.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
