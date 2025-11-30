const { createApp } = Vue;

createApp({
    data() {
        return {
            loading: true,
            view: 'home', // 'home', 'lesson'
            curriculum: { levels: [] },
            
            // Lesson State
            currentLevelId: 1,
            currentLessonId: 1,
            // Progress Tracking (Highest Unlocked)
            maxUnlockedLevel: 1,
            maxUnlockedLesson: 1,
            
            currentLesson: null,
            currentTaskIndex: 0,
            userCode: '',
            executionOutput: '',
            executionError: '',
            feedbackState: null, // null, 'correct', 'incorrect'
            showCompletion: false,

            // Playground State
            playgroundCode: '',
            playgroundOutput: '',
            playgroundError: '',
            
            // UI State
            expandedLevels: [1], // Default Level 1 expanded

            // Themes
            themes: {
                light: { name: 'Light Mode', class: 'bg-white text-gray-900' },
                dark: { name: 'Dark Mode', class: 'bg-gray-900 text-white' }
            },
            currentTheme: 'light',

            // Guidebook Data (Massive & Detailed)
            guidebookSections: [
                {
                    title: "1. Variables & Data Types",
                    topics: [
                        { 
                            title: "Variables", 
                            content: "Variables are like labeled boxes where you store data. You don't need to specify the type; Python figures it out. Variable names should be descriptive (e.g., 'user_age' instead of 'x').", 
                            code: "name = 'Alice'  # String\nage = 30        # Integer\nheight = 5.8    # Float\nis_happy = True # Boolean\n\nprint(name, age)" 
                        },
                        { 
                            title: "Strings (Text)", 
                            content: "Strings are sequences of characters enclosed in quotes. You can use single ('...') or double (\"...\") quotes. They are used for text.", 
                            code: "message = \"Hello, Python!\"\nquote = 'Learning is fun'\nprint(message)" 
                        },
                        { 
                            title: "Integers & Floats", 
                            content: "Integers are whole numbers (e.g., 5, -10). Floats are numbers with decimal points (e.g., 3.14, -0.01). Python handles math with both easily.", 
                            code: "count = 10\nprice = 19.99\ntotal = count * price\nprint(total)" 
                        },
                        { 
                            title: "Booleans", 
                            content: "Booleans represent one of two values: True or False. They are often the result of comparisons.", 
                            code: "is_sunny = True\nis_raining = False\nprint(10 > 5)  # Prints True" 
                        }
                    ]
                },
                {
                    title: "2. Input & Output",
                    topics: [
                        { 
                            title: "Print Function", 
                            content: "The print() function displays output to the console. You can print multiple items by separating them with commas.", 
                            code: "print('Hello')\nprint('The answer is', 42)\nprint('A', 'B', 'C', sep='-')" 
                        },
                        { 
                            title: "User Input", 
                            content: "The input() function pauses the program and waits for the user to type something. It always returns a string.", 
                            code: "name = input('What is your name? ')\nprint('Nice to meet you, ' + name)" 
                        },
                        { 
                            title: "Type Conversion", 
                            content: "Since input() returns a string, you often need to convert it to a number using int() or float() to do math.", 
                            code: "age_str = input('Enter age: ')\nage = int(age_str)\nprint('Next year you will be', age + 1)" 
                        }
                    ]
                },
                {
                    title: "3. String Methods",
                    topics: [
                        { 
                            title: "f-Strings (Formatting)", 
                            content: "f-Strings are the modern way to embed variables directly into strings. Put an 'f' before the quote and use curly braces {}.", 
                            code: "name = 'Bob'\nscore = 50\nprint(f'Player {name} has {score} points.')" 
                        },
                        { 
                            title: "Upper & Lower Case", 
                            content: "Convert strings to all uppercase or all lowercase letters. Useful for case-insensitive comparisons.", 
                            code: "text = 'Python'\nprint(text.upper())  # PYTHON\nprint(text.lower())  # python" 
                        },
                        { 
                            title: "Strip Whitespace", 
                            content: "Removes extra spaces from the beginning and end of a string. Great for cleaning up user input.", 
                            code: "raw = '  hello  '\nclean = raw.strip()\nprint(f'|{clean}|')" 
                        },
                        { 
                            title: "Replace", 
                            content: "Replaces parts of a string with another string.", 
                            code: "sentence = 'I like cats'\nnew_sentence = sentence.replace('cats', 'dogs')\nprint(new_sentence)" 
                        }
                    ]
                },
                {
                    title: "4. Control Flow",
                    topics: [
                        { 
                            title: "If Statements", 
                            content: "Checks a condition. If it's True, the indented code block runs.", 
                            code: "age = 18\nif age >= 18:\n    print('You can vote!')" 
                        },
                        { 
                            title: "Else", 
                            content: "Runs if the 'if' condition was False.", 
                            code: "grade = 40\nif grade >= 50:\n    print('Pass')\nelse:\n    print('Fail')" 
                        },
                        { 
                            title: "Elif (Else If)", 
                            content: "Checks multiple conditions in sequence. Only the first True block runs.", 
                            code: "score = 85\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelse:\n    print('C')" 
                        },
                        { 
                            title: "Logical Operators", 
                            content: "Combine conditions using 'and', 'or', 'not'.", 
                            code: "temp = 25\nis_sunny = True\nif temp > 20 and is_sunny:\n    print('Go to the beach!')" 
                        }
                    ]
                },
                {
                    title: "5. Loops",
                    topics: [
                        { 
                            title: "For Loops (Range)", 
                            content: "Repeat code a specific number of times using range().", 
                            code: "for i in range(5):\n    print(f'Count: {i}')" 
                        },
                        { 
                            title: "For Loops (Lists)", 
                            content: "Iterate directly over items in a list.", 
                            code: "colors = ['red', 'green', 'blue']\nfor color in colors:\n    print(color)" 
                        },
                        { 
                            title: "While Loops", 
                            content: "Repeat code as long as a condition is True. Be careful of infinite loops!", 
                            code: "energy = 3\nwhile energy > 0:\n    print('Running...')\n    energy -= 1" 
                        },
                        { 
                            title: "Break & Continue", 
                            content: "'break' exits the loop immediately. 'continue' skips the rest of the current iteration.", 
                            code: "for i in range(10):\n    if i == 5:\n        break\n    print(i)" 
                        }
                    ]
                },
                {
                    title: "6. Lists (Arrays)",
                    topics: [
                        { 
                            title: "Creating Lists", 
                            content: "Lists store multiple items in a single variable. They are ordered and mutable (changeable).", 
                            code: "fruits = ['apple', 'banana', 'cherry']\nprint(fruits)" 
                        },
                        { 
                            title: "Accessing Items", 
                            content: "Use an index to get an item. Indices start at 0. Negative indices count from the end.", 
                            code: "nums = [10, 20, 30]\nprint(nums[0])   # 10\nprint(nums[-1])  # 30" 
                        },
                        { 
                            title: "Adding Items", 
                            content: "Use .append() to add to the end, or .insert() to add at a specific position.", 
                            code: "cart = []\ncart.append('milk')\ncart.append('eggs')\nprint(cart)" 
                        },
                        { 
                            title: "Removing Items", 
                            content: "Use .remove() to delete by value, or .pop() to delete by index.", 
                            code: "todo = ['sleep', 'code', 'eat']\ntodo.remove('sleep')\ntodo.pop(0)\nprint(todo)" 
                        }
                    ]
                },
                {
                    title: "7. Dictionaries",
                    topics: [
                        { 
                            title: "Key-Value Pairs", 
                            content: "Dictionaries store data like a real dictionary: looking up a 'key' gives you a 'value'.", 
                            code: "user = {\n    'name': 'Zoe',\n    'level': 5\n}\nprint(user['name'])" 
                        },
                        { 
                            title: "Adding & Updating", 
                            content: "Assign a value to a key to add or update it.", 
                            code: "stats = {'hp': 100}\nstats['mp'] = 50    # Add\nstats['hp'] = 90    # Update\nprint(stats)" 
                        },
                        { 
                            title: "Looping Dicts", 
                            content: "You can loop through keys, values, or both.", 
                            code: "scores = {'Amy': 10, 'Bob': 8}\nfor name, score in scores.items():\n    print(f'{name}: {score}')" 
                        }
                    ]
                },
                {
                    title: "8. Functions",
                    topics: [
                        { 
                            title: "Defining Functions", 
                            content: "Functions are reusable blocks of code. Use 'def' to create one.", 
                            code: "def say_hi():\n    print('Hi there!')\n\nsay_hi()\nsay_hi()" 
                        },
                        { 
                            title: "Parameters", 
                            content: "Pass data into functions using parameters.", 
                            code: "def square(number):\n    print(number * number)\n\nsquare(5)\nsquare(10)" 
                        },
                        { 
                            title: "Return Values", 
                            content: "Functions can send data back to where they were called using 'return'.", 
                            code: "def add(a, b):\n    return a + b\n\nresult = add(3, 4)\nprint(result)" 
                        }
                    ]
                },
                {
                    title: "9. Modules & Libraries",
                    topics: [
                        { 
                            title: "Importing", 
                            content: "Python has batteries included. Use 'import' to load extra functionality.", 
                            code: "import math\nprint(math.sqrt(16))" 
                        },
                        { 
                            title: "Random Module", 
                            content: "Generate random numbers or make random choices.", 
                            code: "import random\nprint(random.randint(1, 10))\nprint(random.choice(['Heads', 'Tails']))" 
                        },
                        { 
                            title: "Time Module", 
                            content: "Pause execution or measure time.", 
                            code: "import time\nprint('Wait...')\ntime.sleep(1)\nprint('Done!')" 
                        }
                    ]
                },
                {
                    title: "10. File Handling",
                    topics: [
                        { 
                            title: "Reading Files", 
                            content: "Use 'open' with 'r' mode. The 'with' statement ensures the file closes automatically.", 
                            code: "# Assuming data.txt exists\nwith open('data.txt', 'r') as f:\n    content = f.read()\n    print(content)" 
                        },
                        { 
                            title: "Writing Files", 
                            content: "Use 'w' mode to write (overwrites file) or 'a' to append.", 
                            code: "with open('log.txt', 'w') as f:\n    f.write('Log entry 1')" 
                        }
                    ]
                },
                {
                    title: "11. Advanced Topics",
                    topics: [
                        { title: "List Comprehensions", content: "Concise list creation.", code: "squares = [x**2 for x in range(10)]" },
                        { title: "Decorators", content: "Modifying functions.", code: "def my_decorator(func):\n    def wrapper():\n        func()\n    return wrapper" },
                        { title: "Generators", content: "Memory efficient iterators.", code: "def gen():\n    yield 1\n    yield 2" },
                        { title: "Map Filter Reduce", content: "Functional programming tools.", code: "nums = [1, 2, 3]\ndoubled = list(map(lambda x: x*2, nums))" }
                    ]
                },
                {
                    title: "12. Sets & Tuples",
                    topics: [
                        { title: "Sets", content: "Unordered collections of unique elements. Useful for removing duplicates.", code: "my_set = {1, 2, 3, 3}\nprint(my_set) # {1, 2, 3}" },
                        { title: "Set Operations", content: "Union, Intersection, Difference.", code: "a = {1, 2}\nb = {2, 3}\nprint(a & b) # {2}" },
                        { title: "Tuples", content: "Immutable lists. Once created, they cannot be changed.", code: "point = (10, 20)\n# point[0] = 5 # Error" }
                    ]
                },
                {
                    title: "13. Regular Expressions",
                    topics: [
                        { title: "Re Module", content: "Pattern matching for strings.", code: "import re\ntext = 'My email is test@example.com'\nmatch = re.search(r'[\\w\\.-]+@[\\w\\.-]+', text)\nprint(match.group())" },
                        { title: "Find All", content: "Find all occurrences of a pattern.", code: "import re\ntext = 'The rain in Spain'\nprint(re.findall(r'ai', text))" }
                    ]
                },
                {
                    title: "14. JSON Handling",
                    topics: [
                        { title: "JSON to Python", content: "Parsing JSON strings into Python dictionaries.", code: "import json\ndata = '{\"name\": \"Bob\", \"age\": 30}'\nparsed = json.loads(data)\nprint(parsed['name'])" },
                        { title: "Python to JSON", content: "Converting Python objects to JSON strings.", code: "import json\ndata = {'name': 'Alice'}\njson_str = json.dumps(data)\nprint(json_str)" }
                    ]
                },
                {
                    title: "15. Web Requests (Mock)",
                    topics: [
                        { title: "Requests Library", content: "Making HTTP requests (requires 'requests' installed).", code: "import requests\nresponse = requests.get('https://api.github.com')\nprint(response.status_code)" },
                        { title: "API Interaction", content: "Fetching data from APIs.", code: "response = requests.get('https://api.joke.com')\ndata = response.json()\nprint(data['joke'])" }
                    ]
                },
                {
                    title: "16. Game Development",
                    topics: [
                        { title: "Text Adventure Basics", content: "Creating interactive stories using input() and print().", code: "choice = input('Go left or right? ')\nif choice == 'left':\n    print('You found a chest!')\nelse:\n    print('You fell in a pit.')" },
                        { title: "Game Loops", content: "Keeping the game running until a condition is met.", code: "playing = True\nwhile playing:\n    cmd = input('Command: ')\n    if cmd == 'quit':\n        playing = False" },
                        { title: "Player Classes", content: "Using classes to track player stats.", code: "class Player:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n\np = Player('Hero')\nprint(p.hp)" },
                        { title: "Inventory Systems", content: "Managing items using lists or dictionaries.", code: "inventory = ['sword', 'potion']\nif 'potion' in inventory:\n    print('You heal yourself.')\n    inventory.remove('potion')" },
                        { title: "NPC Interaction", content: "Creating characters to talk to.", code: "def talk_npc(name):\n    if name == 'Guard':\n        print('Halt! Who goes there?')\n    else:\n        print('Hello traveler.')" },
                        { title: "Turn-Based Combat", content: "Simulating battles with turns.", code: "player_hp = 10\nenemy_hp = 10\nwhile player_hp > 0 and enemy_hp > 0:\n    enemy_hp -= 2\n    player_hp -= 1\nprint('Battle over!')" }
                    ]
                },
                {
                    title: "17. Object-Oriented Programming (Advanced)",
                    topics: [
                        { title: "Inheritance", content: "Creating new classes from existing ones.", code: "class Animal:\n    def speak(self):\n        print('...')\n\nclass Dog(Animal):\n    def speak(self):\n        print('Woof!')" },
                        { title: "Polymorphism", content: "Using a common interface for different types.", code: "animals = [Dog(), Cat()]\nfor a in animals:\n    a.speak() # Different output for each" },
                        { title: "Encapsulation", content: "Hiding private data.", code: "class BankAccount:\n    def __init__(self):\n        self.__balance = 0 # Private\n    def deposit(self, amount):\n        self.__balance += amount" },
                        { title: "Magic Methods", content: "Special methods like __str__.", code: "class Book:\n    def __str__(self):\n        return 'A good book'\nprint(Book())" }
                    ]
                },
                {
                    title: "18. Data Science Basics",
                    topics: [
                        { title: "NumPy Arrays", content: "Fast numerical arrays (requires numpy).", code: "import numpy as np\narr = np.array([1, 2, 3])\nprint(arr * 2) # [2 4 6]" },
                        { title: "Pandas DataFrames", content: "Tabular data structures (requires pandas).", code: "import pandas as pd\ndf = pd.DataFrame({'A': [1, 2], 'B': [3, 4]})\nprint(df)" },
                        { title: "Matplotlib Plotting", content: "Creating charts (requires matplotlib).", code: "import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [1, 4, 9])\nplt.show()" }
                    ]
                }
            ],
            
            // Quests Data
            quests: [
                { id: 1, title: "Earn 50 XP", icon: "🔥", progress: 25, total: 50, color: "orange" },
                { id: 2, title: "Complete 3 Lessons", icon: "⚡", progress: 1, total: 3, color: "blue" },
                { id: 3, title: "Write 100 Lines of Code", icon: "💻", progress: 42, total: 100, color: "purple" },
                { id: 4, title: "Solve a Hard Challenge", icon: "🏆", progress: 0, total: 1, color: "yellow" },
                { id: 5, title: "Help a Friend (Mock)", icon: "🤝", progress: 0, total: 1, color: "pink" }
            ]
        }
    },
    computed: {
        currentTask() {
            if (!this.currentLesson) return null;
            return this.currentLesson.tasks[this.currentTaskIndex];
        },
        progress() {
            if (!this.currentLesson) return 0;
            return ((this.currentTaskIndex) / this.currentLesson.tasks.length) * 100;
        },
        continueButtonText() {
            if (this.feedbackState === 'correct') return 'Continue';
            if (this.feedbackState === 'incorrect') return 'Retry';
            if (this.currentTask && this.currentTask.type === 'theory') return 'Got it';
            return 'Check';
        },
        continueButtonClass() {
            if (this.feedbackState === 'correct') return 'bg-green-500 hover:bg-green-600 border-green-700';
            if (this.feedbackState === 'incorrect') return 'bg-red-500 hover:bg-red-600 border-red-700';
            if (this.currentTask && this.currentTask.type === 'theory') return 'bg-green-500 hover:bg-green-600 border-green-700';
            return 'bg-green-500 hover:bg-green-600 border-green-700';
        },
        footerClass() {
            if (this.feedbackState === 'correct') return 'bg-green-100 border-green-200';
            if (this.feedbackState === 'incorrect') return 'bg-red-100 border-red-200';
            return 'bg-white';
        }
    },
    async mounted() {
        this.loadState(); // Load saved progress
        await this.fetchCurriculum();
        setTimeout(() => {
            this.loading = false;
        }, 1500); // Fake loading for effect
    },
    methods: {
        saveState() {
            const state = {
                maxUnlockedLevel: this.maxUnlockedLevel,
                maxUnlockedLesson: this.maxUnlockedLesson,
                currentTheme: this.currentTheme,
                expandedLevels: this.expandedLevels,
                quests: this.quests
            };
            localStorage.setItem('pythonioState', JSON.stringify(state));
        },
        loadState() {
            const saved = localStorage.getItem('pythonioState');
            if (saved) {
                const state = JSON.parse(saved);
                this.maxUnlockedLevel = state.maxUnlockedLevel || 1;
                this.maxUnlockedLesson = state.maxUnlockedLesson || 1;
                this.currentTheme = state.currentTheme || 'light';
                this.expandedLevels = state.expandedLevels || [1];
                if (state.quests) this.quests = state.quests;
            }
        },
        setTheme(themeKey) {
            this.currentTheme = themeKey;
            this.saveState();
        },
        toggleLevel(levelId) {
            // Allow opening any level to see content, even if locked
            // if (levelId > this.maxUnlockedLevel) {
            //    return;
            // }

            if (this.expandedLevels.includes(levelId)) {
                this.expandedLevels = this.expandedLevels.filter(id => id !== levelId);
            } else {
                this.expandedLevels.push(levelId);
            }
        },
        isLevelExpanded(levelId) {
            return this.expandedLevels.includes(levelId);
        },
        getLessonButtonClass(levelId, lessonId) {
            // Check if this lesson is the current furthest unlocked one
            const isCurrent = levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
            
            // Check if completed (Level is lower, OR same level and lesson is lower)
            const isCompleted = levelId < this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId < this.maxUnlockedLesson);
            
            if (isCurrent) {
                return 'bg-green-500 border-green-700 text-white hover:bg-green-400 ring-4 ring-green-200 transform scale-110';
            } else if (isCompleted) {
                return 'bg-yellow-400 border-yellow-600 text-white hover:bg-yellow-300'; // Completed
            } else {
                return 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-60'; // Locked
            }
        },
        getLessonIcon(levelId, lessonId) {
            const isCurrent = levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
            const isCompleted = levelId < this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId < this.maxUnlockedLesson);

            if (isCurrent) {
                return 'fa-star';
            } else if (isCompleted) {
                return 'fa-check';
            } else {
                return 'fa-lock';
            }
        },
        isCurrentLesson(levelId, lessonId) {
            return levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
        },
        async fetchCurriculum() {
            try {
                const res = await fetch('/api/curriculum');
                this.curriculum = await res.json();
            } catch (e) {
                console.error("Failed to fetch curriculum", e);
            }
        },
        startLesson(levelId, lessonId) {
            // Prevent starting locked lessons
            if (levelId > this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId > this.maxUnlockedLesson)) {
                return;
            }

            this.currentLevelId = levelId;
            this.currentLessonId = lessonId;
            
            // Find lesson data
            const level = this.curriculum.levels.find(l => l.id === levelId);
            const lesson = level.lessons.find(l => l.id === lessonId);
            
            // If lesson has no tasks (placeholder), we need to fetch/generate them
            // Since our API is simple, we'll just assume the submit endpoint handles generation
            // But for the UI to show tasks, we need them here.
            // Let's mock the generation on the client side if empty, 
            // OR better, let's just rely on the fact that we need to implement a "fetch lesson details" endpoint
            // But to save time, I'll implement a client-side generator that matches the server
            
            if (!lesson.tasks || lesson.tasks.length === 0) {
                // Generate tasks client-side to match server logic for UI display
                lesson.tasks = this.generateClientSideTasks(levelId, lessonId);
            }

            this.currentLesson = lesson;
            this.currentTaskIndex = 0;
            this.resetTaskState();
            this.view = 'lesson';
        },
        generateClientSideTasks(levelId, lessonId) {
            const tasks = [];
            
            // Game Dev Curriculum (Level 50+)
            if (levelId >= 50) {
                const gameTopics = [
                    "Text Adventure Basics", "Guess the Number Logic", "Tic Tac Toe Logic", 
                    "Game Loops", "Player Classes", "Inventory Systems", 
                    "NPC Interaction", "Simple Pathfinding", "Turn-Based Combat", "Save/Load Systems"
                ];
                const topic = gameTopics[(levelId - 50) % gameTopics.length];

                // 1. Theory
                tasks.push({
                    id: 1,
                    type: "theory",
                    content: `Welcome to Game Development! In this lesson, we explore ${topic}. Games require logic, state management, and creativity.`,
                    example: `# Game Dev Concept: ${topic}\nclass Game:\n    def start(self):\n        print('Starting ${topic} game...')`
                });

                // 2. Code Tasks
                for (let i = 2; i <= 11; i++) {
                    const val = (i * levelId) % 100;
                    tasks.push({
                        id: i,
                        type: "code",
                        instruction: `Create a function that returns ${val} to simulate a game score.`,
                        initialCode: `def get_score():\n    # Return ${val}\n    pass\n\nprint(get_score())`,
                        expectedOutput: `${val}\n`,
                        hint: `return ${val}`
                    });
                }
                return tasks;
            }

            // Standard Curriculum
            const topics = ["Variables", "Loops", "Functions", "Lists", "Dictionaries", "Classes", "Modules", "File I/O", "Exceptions", "Decorators"];
            const topic = topics[(levelId - 1) % topics.length];

            // Detailed Explanations
            const topicDetails = {
                "Variables": {
                    explanation: "Variables are containers for storing data values. In Python, you don't need to declare the type.",
                    examples: [
                        { title: "String", code: "name = 'Snake'\nprint(name)" },
                        { title: "Integer", code: "score = 100\nprint(score)" },
                        { title: "Reassignment", code: "x = 5\nx = 10\nprint(x) # Prints 10" }
                    ]
                },
                "Loops": {
                    explanation: "Loops allow you to repeat a block of code multiple times.",
                    examples: [
                        { title: "For Loop", code: "for i in range(5):\n    print(i)" },
                        { title: "While Loop", code: "count = 0\nwhile count < 3:\n    print(count)\n    count += 1" }
                    ]
                },
                "Functions": {
                    explanation: "Functions are reusable blocks of code that perform a specific task.",
                    examples: [
                        { title: "Definition", code: "def greet():\n    print('Hello!')" },
                        { title: "Parameters", code: "def add(a, b):\n    return a + b" }
                    ]
                },
                "Lists": {
                    explanation: "Lists are ordered collections of items. They are mutable, meaning you can change them.",
                    examples: [
                        { title: "Create List", code: "fruits = ['apple', 'banana']\nprint(fruits)" },
                        { title: "Access Item", code: "print(fruits[0]) # apple" },
                        { title: "Add Item", code: "fruits.append('cherry')" }
                    ]
                },
                "Dictionaries": {
                    explanation: "Dictionaries store data in key-value pairs. They are great for structured data.",
                    examples: [
                        { title: "Create Dict", code: "user = {'name': 'Bob', 'age': 25}" },
                        { title: "Access Value", code: "print(user['name'])" },
                        { title: "Add Key", code: "user['city'] = 'New York'" }
                    ]
                },
                "Classes": {
                    explanation: "Classes are blueprints for creating objects. They bundle data and functions together.",
                    examples: [
                        { title: "Class Def", code: "class Dog:\n    def bark(self):\n        print('Woof!')" },
                        { title: "Object", code: "my_dog = Dog()\nmy_dog.bark()" }
                    ]
                },
                "Modules": {
                    explanation: "Modules are files containing Python code. You can import them to use their functions.",
                    examples: [
                        { title: "Import Math", code: "import math\nprint(math.sqrt(25))" },
                        { title: "Import Random", code: "import random\nprint(random.randint(1, 10))" }
                    ]
                },
                "File I/O": {
                    explanation: "File I/O allows you to read from and write to files on your computer.",
                    examples: [
                        { title: "Write File", code: "with open('test.txt', 'w') as f:\n    f.write('Hello')" },
                        { title: "Read File", code: "with open('test.txt', 'r') as f:\n    print(f.read())" }
                    ]
                },
                "Exceptions": {
                    explanation: "Exceptions are errors that happen during execution. You can handle them gracefully.",
                    examples: [
                        { title: "Try/Except", code: "try:\n    print(1/0)\nexcept ZeroDivisionError:\n    print('Cannot divide by zero')" }
                    ]
                },
                "Decorators": {
                    explanation: "Decorators allow you to modify the behavior of a function or class.",
                    examples: [
                        { title: "Simple Decorator", code: "def my_decorator(func):\n    def wrapper():\n        print('Before')\n        func()\n        print('After')\n    return wrapper" }
                    ]
                }
            };

            const details = topicDetails[topic] || { 
                explanation: `In this lesson, we will practice ${topic}. Remember, practice makes perfect!`,
                examples: [{ title: "Example", code: `# Example of ${topic}\nprint('Practicing ${topic}')` }]
            };

            // 1. Theory
            let theoryContent = `${details.explanation}\n\n`;
            details.examples.forEach(ex => {
                theoryContent += `### ${ex.title}\n${ex.code}\n\n`;
            });

            tasks.push({
                id: 1,
                type: "theory",
                content: details.explanation,
                examples: details.examples // Pass array for UI iteration
            });

            // 2. Code Tasks
            for (let i = 2; i <= 11; i++) {
                const a = i * levelId;
                const b = i + lessonId;
                const expected = a + b;
                tasks.push({
                    id: i,
                    type: "code",
                    instruction: `Calculate the sum of ${a} and ${b} and print it.`,
                    initialCode: `# Calculate ${a} + ${b}\n`,
                    expectedOutput: `${expected}\n`,
                    hint: `print(${a} + ${b})`
                });
            }
            return tasks;
        },
        resetTaskState() {
            this.userCode = this.currentTask.initialCode || '';
            this.executionOutput = '';
            this.executionError = '';
            this.feedbackState = null; // CRITICAL: Reset feedback state
        },
        async runCode() {
            this.executionOutput = 'Running...';
            this.executionError = '';
            
            try {
                const res = await fetch('/api/run', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code: this.userCode })
                });
                const data = await res.json();
                this.executionOutput = data.output;
                this.executionError = data.error;
            } catch (e) {
                this.executionError = "Network error";
            }
        },
        async runPlaygroundCode() {
            this.playgroundOutput = 'Running...';
            this.playgroundError = '';
            
            try {
                const res = await fetch('/api/run', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code: this.playgroundCode })
                });
                const data = await res.json();
                this.playgroundOutput = data.output;
                this.playgroundError = data.error;
            } catch (e) {
                this.playgroundError = "Network error";
            }
        },
        async handleContinue() {
            // If theory, just go next
            if (this.currentTask.type === 'theory') {
                this.nextTask();
                return;
            }

            // If already correct, go next
            if (this.feedbackState === 'correct') {
                this.nextTask();
                return;
            }

            // If incorrect, reset to retry
            if (this.feedbackState === 'incorrect') {
                this.feedbackState = null;
                this.executionError = ''; // Clear error message
                // We keep executionOutput so they can see what they wrote
                return;
            }

            // Otherwise, check code
            await this.checkCode();
        },
        async checkCode() {
            try {
                const res = await fetch('/api/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        code: this.userCode,
                        taskId: this.currentTask.id,
                        lessonId: this.currentLessonId,
                        levelId: this.currentLevelId
                    })
                });
                const data = await res.json();
                
                // Always update output to show what happened
                this.executionOutput = data.userOutput;
                
                if (data.correct) {
                    this.feedbackState = 'correct';
                    this.executionError = '';
                    // Play success sound (placeholder)
                } else {
                    this.feedbackState = 'incorrect';
                    // If there was a runtime error, show it. Otherwise show generic mismatch if output was empty/wrong.
                    if (data.error) {
                        this.executionError = data.error;
                    } else if (!data.userOutput || data.userOutput.trim() === '') {
                        this.executionError = "No output detected. Did you use print()?";
                    } else {
                        this.executionError = "Output didn't match expected.";
                    }
                }
            } catch (e) {
                console.error(e);
                this.executionError = "Error submitting code.";
            }
        },
        nextTask() {
            if (this.currentTaskIndex < this.currentLesson.tasks.length - 1) {
                this.currentTaskIndex++;
                this.resetTaskState();
            } else {
                this.showCompletion = true;
            }
        },
        finishLesson() {
            // Unlock next lesson logic
            if (this.currentLevelId === this.maxUnlockedLevel && this.currentLessonId === this.maxUnlockedLesson) {
                this.maxUnlockedLesson++;
                if (this.maxUnlockedLesson > 100) {
                    this.maxUnlockedLevel++;
                    this.maxUnlockedLesson = 1;
                    // Auto-expand next level
                    if (!this.expandedLevels.includes(this.maxUnlockedLevel)) {
                        this.expandedLevels.push(this.maxUnlockedLevel);
                    }
                }
            }
            
            // Update Quests (Simple Mock Logic)
            this.quests[0].progress = Math.min(this.quests[0].progress + 10, this.quests[0].total); // XP
            this.quests[1].progress = Math.min(this.quests[1].progress + 1, this.quests[1].total); // Lessons
            this.quests[2].progress = Math.min(this.quests[2].progress + 15, this.quests[2].total); // Lines of Code

            this.saveState(); // Save progress
            this.showCompletion = false;
            this.view = 'home';
            this.currentLesson = null;
        }
    }
}).mount('#app');
