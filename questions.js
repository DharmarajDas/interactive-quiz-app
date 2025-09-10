let questions = {
  java: [
    {
      question: "Which of the following is a superclass of every class in Java?",
      answer: "Object class",
      options: ["ArrayList", "Abstract class", "Object class", "String"],
      explanation: "Object is the root class of all Java classes."
    },
    {
      question: "Which keyword is used to inherit a class in Java?",
      answer: "extends",
      options: ["super", "implements", "extends", "this"],
      explanation: "The 'extends' keyword allows one class to inherit another."
    },
    {
      question: "What is the extension of compiled Java classes?",
      answer: ".class",
      options: [".java", ".class", ".jar", ".exe"],
      explanation: "The Java compiler converts .java files into .class bytecode files."
    },
    {
      question: "Which method is the entry point of a Java program?",
      answer: "main",
      options: ["start", "main", "init", "run"],
      explanation: "Every Java program begins execution from the main method."
    },
    {
      question: "Which exception is thrown when memory is exhausted?",
      answer: "OutOfMemoryError",
      options: ["MemoryError", "OutOfMemoryError", "MemoryFullException", "StackOverflowError"],
      explanation: "When JVM runs out of memory, it throws OutOfMemoryError."
    },
    {
      question: "Which concept binds data and methods into a single unit?",
      answer: "Encapsulation",
      options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
      explanation: "Encapsulation is achieved by bundling data (variables) and methods into a class."
    },
    {
      question: "Which keyword prevents inheritance of a class?",
      answer: "final",
      options: ["static", "const", "final", "sealed"],
      explanation: "Declaring a class 'final' prevents it from being extended."
    },
    {
      question: "Which Java collection allows unique elements only?",
      answer: "Set",
      options: ["List", "ArrayList", "Set", "Map"],
      explanation: "Set does not allow duplicate elements in Java."
    },
    {
      question: "Which operator is used to allocate memory for an object?",
      answer: "new",
      options: ["malloc", "new", "alloc", "create"],
      explanation: "The 'new' operator creates objects in Java."
    },
    {
      question: "Which package is automatically imported in every Java program?",
      answer: "java.lang",
      options: ["java.util", "java.io", "java.lang", "java.net"],
      explanation: "The java.lang package is imported by default in all Java programs."
    }
  ],
  python: [
    {
      question: "What is the correct extension of Python files?",
      answer: ".py",
      options: [".java", ".py", ".pt", ".pyt"],
      explanation: "Python source files must end with .py."
    },
    {
      question: "Which function is used to output text in Python?",
      answer: "print()",
      options: ["echo()", "print()", "printf()", "write()"],
      explanation: "The print() function is used to display output in Python."
    },
    {
      question: "Which keyword is used to define a function in Python?",
      answer: "def",
      options: ["func", "function", "def", "lambda"],
      explanation: "Functions in Python are defined using 'def'."
    },
    {
      question: "Which of these is not a Python data type?",
      answer: "character",
      options: ["list", "tuple", "character", "dict"],
      explanation: "Python does not have a char type; strings represent characters."
    },
    {
      question: "How do you insert comments in Python?",
      answer: "#",
      options: ["//", "#", "/* */", "<!-- -->"],
      explanation: "In Python, comments begin with #."
    },
    {
      question: "Which keyword is used for loops in Python?",
      answer: "for",
      options: ["loop", "for", "iterate", "repeat"],
      explanation: "Python uses 'for' and 'while' loops."
    },
    {
      question: "Which function returns the length of a list in Python?",
      answer: "len()",
      options: ["count()", "len()", "size()", "length()"],
      explanation: "The len() function returns the number of items in a list."
    },
    {
      question: "Which symbol is used for exponentiation in Python?",
      answer: "**",
      options: ["^", "**", "exp()", "^^"],
      explanation: "In Python, exponentiation is done using **."
    },
    {
      question: "Which of the following is immutable in Python?",
      answer: "tuple",
      options: ["list", "set", "tuple", "dict"],
      explanation: "Tuples are immutable in Python."
    },
    {
      question: "Which of these creates a dictionary in Python?",
      answer: "{ }",
      options: ["[ ]", "( )", "{ }", "< >"],
      explanation: "Dictionaries in Python are created using curly braces."
    }
  ],
  html: [
    {
      question: "Which HTML tag is used for the largest heading?",
      answer: "<h1>",
      options: ["<h1>", "<heading>", "<head>", "<h6>"],
      explanation: "<h1> defines the largest heading in HTML."
    },
    {
      question: "Which tag is used to insert a line break?",
      answer: "<br>",
      options: ["<lb>", "<br>", "<break>", "<hr>"],
      explanation: "The <br> tag inserts a line break."
    },
    {
      question: "Which tag is used for creating a hyperlink?",
      answer: "<a>",
      options: ["<a>", "<link>", "<href>", "<url>"],
      explanation: "The <a> tag is used to define hyperlinks."
    },
    {
      question: "Which attribute specifies an image source?",
      answer: "src",
      options: ["src", "href", "link", "alt"],
      explanation: "The src attribute defines the image source."
    },
    {
      question: "Which tag is used for an unordered list?",
      answer: "<ul>",
      options: ["<ol>", "<ul>", "<list>", "<dl>"],
      explanation: "<ul> defines an unordered (bullet) list."
    },
    {
      question: "Which tag is used for a table row?",
      answer: "<tr>",
      options: ["<td>", "<th>", "<tr>", "<row>"],
      explanation: "<tr> defines a table row."
    },
    {
      question: "Which tag defines a form in HTML?",
      answer: "<form>",
      options: ["<form>", "<input>", "<submit>", "<div>"],
      explanation: "<form> is used to collect user input."
    },
    {
      question: "Which tag defines bold text?",
      answer: "<b>",
      options: ["<i>", "<em>", "<b>", "<strong>"],
      explanation: "<b> makes text bold."
    },
    {
      question: "Which tag defines a dropdown list?",
      answer: "<select>",
      options: ["<input>", "<dropdown>", "<select>", "<list>"],
      explanation: "Dropdown lists are created using <select>."
    },
    {
      question: "Which HTML5 element is used for navigation links?",
      answer: "<nav>",
      options: ["<nav>", "<header>", "<footer>", "<section>"],
      explanation: "<nav> is specifically for navigation links."
    }
  ],
  css: [
    {
      question: "Which property changes text color?",
      answer: "color",
      options: ["font-color", "color", "text-color", "background-color"],
      explanation: "The 'color' property sets the text color."
    },
    {
      question: "Which property sets the background color?",
      answer: "background-color",
      options: ["color", "bgcolor", "background", "background-color"],
      explanation: "The background-color property sets background color."
    },
    {
      question: "Which unit is relative to the root element's font size?",
      answer: "rem",
      options: ["em", "px", "rem", "%"],
      explanation: "1rem equals the font-size of the root element."
    },
    {
      question: "Which property controls text size?",
      answer: "font-size",
      options: ["text-size", "font-size", "size", "text-style"],
      explanation: "The 'font-size' property controls text size."
    },
    {
      question: "Which property makes text italic?",
      answer: "font-style",
      options: ["font-weight", "font-style", "text-decoration", "italic"],
      explanation: "Use 'font-style: italic' to italicize text."
    },
    {
      question: "Which property sets element width?",
      answer: "width",
      options: ["width", "size", "length", "max-width"],
      explanation: "The width property sets an element’s width."
    },
    {
      question: "Which property is used for shadow on text?",
      answer: "text-shadow",
      options: ["box-shadow", "text-decoration", "text-shadow", "shadow"],
      explanation: "The text-shadow property adds shadow to text."
    },
    {
      question: "Which property aligns text horizontally?",
      answer: "text-align",
      options: ["align", "text-align", "horizontal-align", "justify"],
      explanation: "The text-align property controls text alignment."
    },
    {
      question: "Which property controls spacing between lines?",
      answer: "line-height",
      options: ["line-spacing", "line-height", "spacing", "height"],
      explanation: "line-height controls spacing between lines."
    },
    {
      question: "Which CSS property controls stacking order?",
      answer: "z-index",
      options: ["order", "z-index", "stack", "index"],
      explanation: "The z-index property specifies stack order."
    }
  ],
  javascript: [
    {
      question: "Which keyword declares a variable?",
      answer: "All of the above",
      options: ["var", "let", "const", "All of the above"],
      explanation: "JavaScript variables can be declared with var, let, or const."
    },
    {
      question: "Which symbol is used for strict equality?",
      answer: "===",
      options: ["==", "=", "===", "!="],
      explanation: "=== checks both value and type equality."
    },
    {
      question: "Which function outputs data to console?",
      answer: "console.log()",
      options: ["print()", "console.log()", "log()", "echo()"],
      explanation: "console.log() writes data to the console."
    },
    {
      question: "Which keyword defines a constant variable?",
      answer: "const",
      options: ["let", "var", "const", "define"],
      explanation: "const is used to declare constants."
    },
    {
      question: "Which method converts JSON to object?",
      answer: "JSON.parse()",
      options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "parse.JSON()"],
      explanation: "JSON.parse() converts JSON string into a JS object."
    },
    {
      question: "Which loop is guaranteed to run at least once?",
      answer: "do...while",
      options: ["for", "while", "do...while", "foreach"],
      explanation: "The do...while loop runs at least once before condition check."
    },
    {
      question: "Which operator is used to find remainder?",
      answer: "%",
      options: ["//", "%", "/", "mod"],
      explanation: "% is the modulo operator in JavaScript."
    },
    {
      question: "Which function executes after a delay?",
      answer: "setTimeout()",
      options: ["setTimeout()", "setInterval()", "delay()", "timer()"],
      explanation: "setTimeout() executes a function after a given time."
    },
    {
      question: "Which of these is a JavaScript framework?",
      answer: "React",
      options: ["Flask", "Django", "React", "Laravel"],
      explanation: "React is a popular JavaScript library for UI development."
    },
    {
      question: "Which keyword handles errors in JavaScript?",
      answer: "try...catch",
      options: ["throw", "error", "try...catch", "handle"],
      explanation: "try...catch is used for exception handling in JS."
    }
  ]
};
