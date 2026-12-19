IBV.add({
  id: "computer-science",
  syllabus: "Guide for first assessment 2027",
  intro: [
    "The new Computer Science course has two themes: **A. Concepts of computer science** and **B. Computational thinking and problem-solving**. Paper 1 includes questions on the pre-released case study.",
    "",
    "Programming examples use Python."
  ],
  assessment: [
    [
      "Paper 1",
      "2 h · Theme A concepts, plus questions on the pre-released case study",
      "40%"
    ],
    [
      "Paper 2",
      "2 h · Theme B · computational thinking and programming",
      "40%"
    ],
    [
      "Internal assessment",
      "Computational solution — a product you design, build and evaluate",
      "20%"
    ]
  ],
  note: "This is the new syllabus (first exams May 2027). Check exact paper timings against the official guide.",
  units: [
    {
      title: "A1. Computer fundamentals",
      topics: [
        {
          num: "A1.1",
          title: "Computer hardware and operation",
          summary: [
            "The CPU fetches an instruction from memory, decodes its operation and executes it. Registers hold immediate working values. Cache keeps frequently needed data close to the processor.",
            "",
            "### Example",
            "A branch instruction changes which instruction runs next.",
            "",
            "[YouTube - How the CPU Actually Works | Instruction Cycle Animation](https://www.youtube.com/watch?v=GC4BPRU6JfM)"
          ],
          terms: [
            [
              "Program counter",
              "Register holding the address of the next instruction to fetch."
            ]
          ],
          questions: [
            {
              q: "Why might two processors with the same clock speed finish at different times?",
              a: "They may execute different numbers of instructions per cycle. Cache misses can also leave one waiting longer for memory."
            }
          ],
          tips: [
            "Describe the job of each register you mention."
          ]
        },
        {
          num: "A1.2",
          title: "Data representation and computer logic",
          summary: [
            "An unsigned n-bit number has 2ⁿ possible values starting at zero. Logic gates operate on bits, so evaluate each pair of corresponding positions separately.",
            "",
            "### Example",
            "Binary 1011 represents 8 + 2 + 1 = 11. Its most significant bit has weight 8.",
            "",
            "[YouTube - Understanding Logic Gates](https://www.youtube.com/watch?v=INEtYZqtjTo)"
          ],
          terms: [
            [
              "XOR",
              "Outputs 1 when two input bits differ."
            ]
          ],
          questions: [
            {
              q: "Calculate 1011 XOR 1100.",
              a: "The leftmost bits match. Each of the remaining three pairs differs. The result is 0111."
            }
          ],
          tips: [
            "Check whether the representation is signed before converting."
          ]
        },
        {
          num: "A1.3",
          title: "Operating systems and control systems",
          summary: [
            "An operating system manages processes, memory and devices. A feedback controller reads a sensor, compares its reading with a target and adjusts an actuator.",
            "",
            "### Example",
            "A greenhouse controller opens a vent when the temperature exceeds a threshold. The next sensor reading tells it whether cooling worked.",
            "",
            "[YouTube - L-1.1: Introduction to Operating System and its Functions with English Subtitles](https://www.youtube.com/watch?v=WJ-UaAaumNA)"
          ],
          terms: [
            [
              "Scheduler",
              "OS component that allocates processor time to ready tasks."
            ]
          ],
          questions: [
            {
              q: "A greenhouse opens its vent above 26°C and closes it below 24°C. Why use separate thresholds?",
              a: "Opening at 26°C and closing below 24°C prevents tiny temperature fluctuations from repeatedly switching the vent."
            }
          ],
          tips: [
            "Distinguish the sensor reading from the actuator response."
          ]
        },
        {
          num: "A1.4",
          title: "Translation",
          hl: true,
          summary: [
            "A compiler translates code into another representation. An interpreter executes instructions at runtime. A language implementation can combine both techniques.",
            "",
            "### Example",
            "A Java compiler produces bytecode. A JVM may interpret it and compile frequently executed sections into native instructions.",
            "",
            "[YouTube - Lecture 1. Programming Languages and Compilers (Introduction)](https://www.youtube.com/watch?v=DKr45aBUtFU)"
          ],
          terms: [
            [
              "Bytecode",
              "Intermediate instructions designed for a virtual machine."
            ]
          ],
          questions: [
            {
              q: "Why might a compiled program still fail at runtime?",
              a: "A syntactically valid operation can receive invalid data. Dividing by a variable that becomes zero is one example."
            }
          ],
          tips: [
            "Identify the stage at which an error becomes detectable."
          ]
        }
      ]
    },
    {
      title: "A2. Networks",
      topics: [
        {
          num: "A2.1",
          title: "Network fundamentals",
          summary: [
            "A LAN connects devices within a limited area. Routers forward packets between networks. DNS can resolve a host name to an IP address.",
            "",
            "### Example",
            "Opening the Vault from school may involve a DNS lookup followed by an HTTPS request to the hosting service.",
            "",
            "[YouTube - Introduction to Networking | Network Fundamentals Part 1](https://www.youtube.com/watch?v=cNwEVYkx2Kk)"
          ],
          terms: [
            [
              "Protocol",
              "Rules governing how devices exchange data."
            ]
          ],
          questions: [
            {
              q: "How can a local printer work during an internet outage?",
              a: "Devices on the same LAN can still exchange data through local network equipment if the printer is reachable locally."
            }
          ],
          tips: [
            "Separate local connectivity from internet access."
          ]
        },
        {
          num: "A2.2",
          title: "Network architecture",
          summary: [
            "A central service simplifies consistent updates and access management. In peer-to-peer systems, participants can both request and provide resources.",
            "",
            "### Example",
            "Publishing one corrected set of notes lets visitors retrieve the same version once caches refresh.",
            "",
            "[YouTube - 1.3.1 Client Server vs Peer to Peer - Revise GCSE Computer Science](https://www.youtube.com/watch?v=pGGDdKZvYpI)"
          ],
          terms: [
            [
              "Client–server",
              "An arrangement in which clients request services from a server."
            ]
          ],
          questions: [
            {
              q: "Give one drawback of relying on a single server.",
              a: "A server outage makes the resource unavailable to new visitors unless a replica or cached copy can serve it."
            }
          ],
          tips: [
            "Tie each trade-off to a specific user need."
          ]
        },
        {
          num: "A2.3",
          title: "Data transmission",
          summary: [
            "Packet switching divides data into packets that share network links. Packets can arrive out of order. TCP can reorder segments and recover missing data.",
            "",
            "### Example",
            "An 8 MB file contains 64 megabits using decimal units. At 16 Mb/s it takes at least 4 seconds to transfer.",
            "",
            "[YouTube - 17. Packet switching](https://www.youtube.com/watch?v=9HCUnJB9ovk)"
          ],
          terms: [
            [
              "Latency",
              "Time taken for data to travel between endpoints."
            ]
          ],
          questions: [
            {
              q: "An 8 MB file should take 4 seconds over a 16 Mb/s link using decimal units. Why might the actual transfer take longer?",
              a: "Protocol overhead, competing traffic and retransmissions can reduce useful throughput."
            }
          ],
          tips: [
            "Convert bytes to bits before dividing by bit rate."
          ]
        },
        {
          num: "A2.4",
          title: "Network security",
          summary: [
            "Authentication establishes identity. Authorisation determines permitted actions. A firewall restricts network traffic, while application permissions govern who may edit a resource.",
            "",
            "### Example",
            "Students can read published notes but only approved maintainers should be able to publish changes.",
            "",
            "[YouTube - Firewall Fundamentals Explained | Network Security for Beginners](https://www.youtube.com/watch?v=K4ilFsm2GvA)"
          ],
          terms: [
            [
              "Firewall",
              "A control that permits or blocks traffic according to rules."
            ]
          ],
          questions: [
            {
              q: "Why does a successful login alone fail to protect an editing page?",
              a: "A reader can have a valid account. The service must check editing permission before accepting a change."
            }
          ],
          tips: [
            "Name the resource and the permission being controlled."
          ]
        }
      ]
    },
    {
      title: "A3. Databases",
      topics: [
        {
          num: "A3.1",
          title: "Database fundamentals",
          summary: [
            "A relational database represents entities in tables. A foreign key references a candidate key in another table and can enforce referential integrity.",
            "",
            "### Example",
            "Topic has topicID and title. A Progress row can store topicID to refer to the corresponding topic.",
            "",
            "[YouTube - #7 Relational Data Model & Notion of Keys | Introduction to Database Systems](https://www.youtube.com/watch?v=Z2Zx2G02aI4)"
          ],
          terms: [
            [
              "Primary key",
              "A unique, non-null identifier for a row."
            ]
          ],
          questions: [
            {
              q: "Why avoid using a topic title as its identifier?",
              a: "Titles can change and two subjects may use the same title. A stable ID keeps references consistent."
            }
          ],
          tips: [
            "Show which table holds the foreign key."
          ]
        },
        {
          num: "A3.2",
          title: "Database design",
          summary: [
            "Normalisation reduces duplication and update anomalies. Store each fact with the entity it describes. Use a junction table when many students can revise many topics.",
            "",
            "### Example",
            "Progress(studentID, topicID, revisedOn) can use the two IDs as a composite key if only the latest revision is kept.",
            "",
            "[YouTube - Database Normalisation: Introduction](https://www.youtube.com/watch?v=y03oYWDLu0Q)"
          ],
          terms: [
            [
              "Junction table",
              "A table linking entities in a many-to-many relationship."
            ]
          ],
          questions: [
            {
              q: "Progress(studentID, topicID, revisedOn) uses the two IDs as a composite key. How could you change the design to record every revision of a topic by a student?",
              a: "Give each revision event its own ID and store both foreign keys and a timestamp. The same student and topic can then appear repeatedly."
            }
          ],
          tips: [
            "State whether the design stores current status or a full history."
          ]
        },
        {
          num: "A3.3",
          title: "Database programming",
          summary: [
            "SELECT chooses output columns. FROM names the source table. ORDER BY sorts results. COUNT(*) counts rows that pass the filter.",
            "",
            "### Example",
            "SELECT title FROM Topic WHERE subjectID = 3 ORDER BY title; returns subject 3 titles alphabetically.",
            "",
            "[YouTube - CS50 SQL - Lecture 0 - Querying](https://www.youtube.com/watch?v=vHYeChEf2lA)"
          ],
          terms: [
            [
              "WHERE",
              "SQL clause filtering individual rows before grouping."
            ]
          ],
          questions: [
            {
              q: "Write an SQL query to count rows in the Topic table where subjectID equals 3.",
              a: "SELECT COUNT(*) FROM Topic WHERE subjectID = 3;"
            }
          ],
          tips: [
            "Use single quotes for text literals and leave numeric values unquoted."
          ]
        },
        {
          num: "A3.4",
          title: "Alternative databases and data warehouses",
          hl: true,
          summary: [
            "Document databases can hold records with varying fields. Transactional databases support routine updates. A warehouse brings data from multiple sources together for reporting.",
            "",
            "### Example",
            "A school could combine monthly subject totals in a warehouse while keeping individual revision events in its operational system.",
            "",
            "[YouTube - Lec - 2: Introduction to Data Warehouse🏺 with Examples](https://www.youtube.com/watch?v=NphMcnU8ymU)"
          ],
          terms: [
            [
              "Data warehouse",
              "An integrated store designed for analysis across historical data."
            ]
          ],
          questions: [
            {
              q: "Why keep historical snapshots?",
              a: "A current total alone cannot show whether usage rose or fell over the term. Dated snapshots allow comparisons."
            }
          ],
          tips: [
            "Explain the query pattern that justifies the design."
          ]
        }
      ]
    },
    {
      title: "A4. Machine learning",
      topics: [
        {
          num: "A4.1",
          title: "Machine learning fundamentals",
          summary: [
            "A model learns patterns from training examples. Validation data helps select a model. A separate test set estimates performance on unseen examples.",
            "",
            "### Example",
            "A model labels revision questions by subject. Words in each question are features and the subject is the target.",
            "",
            "[YouTube - 11. Introduction to Machine Learning](https://www.youtube.com/watch?v=h0e2HAPTGF4)"
          ],
          terms: [
            [
              "Feature",
              "An input variable used by a model."
            ]
          ],
          questions: [
            {
              q: "Training accuracy is 99% but test accuracy is 64%. What might explain this?",
              a: "The model may have memorised details unique to the training examples. Check for overfitting and differences between the datasets."
            }
          ],
          tips: [
            "Use the performance gap as evidence, then consider another explanation."
          ]
        },
        {
          num: "A4.2",
          title: "Data preprocessing",
          hl: true,
          summary: [
            "Preprocessing can fill missing values, encode categories and scale features. Split the data before learning preprocessing parameters to avoid leaking test information.",
            "",
            "### Example",
            "Training values range from 10 to 50. Min–max scaling maps 30 to (30 − 10)/(50 − 10) = 0.5.",
            "",
            "[YouTube - Lec-35: Fit() & Transform() Method | Data Preprocessing | Machine Learning](https://www.youtube.com/watch?v=f3n-SZzPu7U)"
          ],
          terms: [
            [
              "Data leakage",
              "Information unavailable at prediction time influencing model training."
            ]
          ],
          questions: [
            {
              q: "Training values range from 10 to 50. Apply min–max scaling to a test value of 60 using the training range.",
              a: "It maps to 50/40 = 1.25. A new value can exceed the original range. Keep the training scale fixed."
            }
          ],
          tips: [
            "State where each statistic was calculated."
          ]
        },
        {
          num: "A4.3",
          title: "Machine learning approaches",
          summary: [
            "Supervised learning uses labelled examples. Regression predicts a numerical value. Unsupervised clustering groups examples by similarity without supplied class labels.",
            "",
            "### Example",
            "Predicting completion time is regression. Predicting whether a student finishes by Friday is classification.",
            "",
            "[YouTube - Lecture 1 | Machine Learning (Stanford)](https://www.youtube.com/watch?v=UzxYlbK2c7E)"
          ],
          terms: [
            [
              "Classification",
              "Predicting a category from input data."
            ]
          ],
          questions: [
            {
              q: "Which approach could group similar questions without subject labels?",
              a: "Clustering can use text features to form groups. A person should inspect whether those groups are useful."
            }
          ],
          tips: [
            "Identify the target and whether labels exist."
          ]
        },
        {
          num: "A4.4",
          title: "Ethical considerations",
          summary: [
            "Overall accuracy can obscure differences between groups. Evaluate error rates separately and consider the consequences of each error for users.",
            "",
            "### Example",
            "A speech tool trained mainly on one accent may reject correct answers from speakers with other accents.",
            "",
            "[YouTube - Machine Learning: Bias in, Bias out | Experience AI](https://www.youtube.com/watch?v=MANoa78BQAQ)"
          ],
          terms: [
            [
              "Sampling bias",
              "Systematic underrepresentation or overrepresentation in a dataset."
            ]
          ],
          questions: [
            {
              q: "A speech tool may reject correct answers more often for speakers with certain accents. How could the team check and address this?",
              a: "Compare false rejection rates on representative samples, broaden training coverage and offer human review for disputed results."
            }
          ],
          tips: [
            "Connect the affected group to a measurable harm and a remedy."
          ]
        }
      ]
    },
    {
      title: "B1. Computational thinking",
      topics: [
        {
          num: "B1.1",
          title: "Approaches to computational thinking",
          summary: [
            "Abstraction keeps relevant details and omits distractions. Pattern recognition identifies repeated tasks that can share one solution.",
            "",
            "### Example",
            "Split topic search into reading the query, matching titles and displaying results. The matching function only needs searchable text and IDs.",
            "",
            "[YouTube - Computational Thinking: Decomposition](https://www.youtube.com/watch?v=yQVTijX437c)"
          ],
          terms: [
            [
              "Decomposition",
              "Breaking a problem into smaller tasks."
            ]
          ],
          questions: [
            {
              q: "A revision site searches topic titles regardless of capitalisation and clears results for empty queries. Give two tests and their expected results.",
              a: "An empty query should clear the result list. A mixed-case query such as WaVeS should match Waves if search is case-insensitive."
            }
          ],
          tips: [
            "Give an expected result for every test."
          ]
        }
      ]
    },
    {
      title: "B2. Programming",
      topics: [
        {
          num: "B2.1",
          title: "Programming fundamentals",
          summary: [
            "Python input returns text. Convert valid numeric text before arithmetic. Assignment stores a value and equality tests compare values.",
            "",
            "### Example",
            "If n = \"12\", then n + \"3\" produces \"123\". int(n) + 3 produces 15.",
            "",
            "[YouTube - Python Tutorial for Absolute Beginners #1 - What Are Variables?](https://www.youtube.com/watch?v=Z1Yd7upQsXY)"
          ],
          terms: [
            [
              "Type conversion",
              "Changing a value from one data type to another."
            ]
          ],
          questions: [
            {
              q: "What does print(17 // 5, 17 % 5) display?",
              a: "3 2. Integer division gives the quotient and the remainder operator gives the two left over."
            }
          ],
          tips: [
            "Track the type as well as the value."
          ]
        },
        {
          num: "B2.2",
          title: "Data structures",
          summary: [
            "A stack removes the most recent item first. A queue removes the earliest item first. The order determines which structure suits a task.",
            "",
            "### Example",
            "Push A, B and C onto a stack. Popping returns C. Enqueue the same values and the first removal returns A.",
            "",
            "[YouTube - Introduction | Stack and Queue | CBSE Class - XII | Computer Science | CS](https://www.youtube.com/watch?v=EmHjNSedKt8)"
          ],
          terms: [
            [
              "Queue",
              "A first-in, first-out collection."
            ]
          ],
          questions: [
            {
              q: "Which structure suits undoing edits?",
              a: "A stack. Push each prior state and pop the latest state when the user chooses Undo."
            }
          ],
          tips: [
            "Mark the top of a stack or front of a queue in your trace."
          ]
        },
        {
          num: "B2.3",
          title: "Programming constructs",
          summary: [
            "Sequence determines execution order. Selection chooses a branch. Iteration repeats a block. In Python, range excludes its stop value.",
            "",
            "### Example",
            "Starting with total = 0, adding each value in range(1, 5) produces running totals 1, 3, 6 and 10.",
            "",
            "[YouTube - For Loops](https://www.youtube.com/watch?v=mrvBnZIEsZY)"
          ],
          terms: [
            [
              "Iteration",
              "Repeating a set of instructions."
            ]
          ],
          questions: [
            {
              q: "A Python loop starts with total = 0 and runs through range(1, 5). It adds i to total only when i % 2 == 0. What is the final total?",
              a: "The qualifying values are 2 and 4, giving 6."
            }
          ],
          tips: [
            "Write one trace row per iteration, including iterations that skip the update."
          ]
        },
        {
          num: "B2.4",
          title: "Programming algorithms",
          summary: [
            "Linear search checks items in turn. Binary search compares the target with the middle item and discards the half that cannot contain it. Worst-case time is logarithmic for an indexed sorted array.",
            "",
            "### Example",
            "Search [2, 5, 8, 12, 19] for 12. The middle value is 8. Search the right half and choose its lower middle, 12.",
            "",
            "[YouTube - Introduction to Binary Search (Data Structures & Algorithms #10)](https://www.youtube.com/watch?v=6ysjqCUv3K4)"
          ],
          terms: [
            [
              "Binary search",
              "Search that halves a sorted search interval after each comparison."
            ]
          ],
          questions: [
            {
              q: "Why could binary search miss 2 in [7, 8, 9, 2, 12]?",
              a: "Comparing 2 with 9 would discard the right half containing 2. The list violates the ordering assumption."
            }
          ],
          tips: [
            "Show the low, high and middle indices after each comparison."
          ]
        },
        {
          num: "B2.5",
          title: "File processing",
          summary: [
            "Python opens a text file for reading with mode r. Mode w truncates existing content. Mode a preserves existing content and adds entries. A with block closes the file automatically.",
            "",
            "### Example",
            "Use with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f: followed by an indented line such as text = f.read().",
            "",
            "[YouTube - Lec-43: File Handling in Python | Python for Beginners](https://www.youtube.com/watch?v=XIiwgc2uhhk)"
          ],
          terms: [
            [
              "Append mode",
              "A file mode that adds new output at the end."
            ]
          ],
          questions: [
            {
              q: "Which mode should record a new entry in an existing revision log?",
              a: "Use mode \"a\" and add a line break after the entry so the next record starts on a new line."
            }
          ],
          tips: [
            "Test both an empty file and a file containing several records."
          ]
        }
      ]
    },
    {
      title: "B3. Object-oriented programming",
      topics: [
        {
          num: "B3.1",
          title: "Fundamentals of OOP for a single class",
          summary: [
            "A class defines shared behaviour. Each instance can hold its own state. In Python, __init__ initialises the instance and self refers to that object.",
            "",
            "### Example",
            "A Topic object starts with self.revised = False. Its mark_revised method sets self.revised = True.",
            "",
            "[YouTube - Python Object Oriented Programming (OOP) - Full Course for Beginners](https://www.youtube.com/watch?v=iLRZi0Gu8Go)"
          ],
          terms: [
            [
              "Instance attribute",
              "A value belonging to one object."
            ]
          ],
          questions: [
            {
              q: "Two separate Topic objects start unrevised. What happens if only the first is marked?",
              a: "Only the first instance changes because revised is stored separately on each object."
            }
          ],
          tips: [
            "Distinguish an instance attribute from a class attribute."
          ]
        },
        {
          num: "B3.2",
          title: "Fundamentals of OOP for multiple classes",
          hl: true,
          summary: [
            "Inheritance models an is-a relationship. Composition models a has-a relationship. A subclass can override a method to specialise behaviour.",
            "",
            "### Example",
            "A Quiz contains Question objects. MultipleChoiceQuestion and NumericQuestion can each implement check(answer) differently.",
            "",
            "[YouTube - 9. Python Classes and Inheritance](https://www.youtube.com/watch?v=FlGjISF3l78)"
          ],
          terms: [
            [
              "Polymorphism",
              "Different object types responding to the same operation in their own way."
            ]
          ],
          questions: [
            {
              q: "A Quiz contains multiple-choice and numeric questions. Each class implements check(answer). Why call that method instead of testing the question type inside Quiz?",
              a: "Each class handles its own marking rule. Adding a new question type can leave the quiz loop unchanged."
            }
          ],
          tips: [
            "Explain which object is responsible for each operation."
          ]
        }
      ]
    },
    {
      title: "B4. Abstract data types (HL)",
      topics: [
        {
          num: "B4.1",
          title: "Fundamentals of abstract data types",
          hl: true,
          summary: [
            "An ADT describes what operations do. An implementation determines how data is stored. A queue can use a circular array or linked nodes while preserving FIFO order.",
            "",
            "### Example",
            "Enqueue A and B, dequeue once, then enqueue C. The remaining order from front to rear is B then C.",
            "",
            "[YouTube - Abstract data types](https://www.youtube.com/watch?v=2USMAwcRWHE)"
          ],
          terms: [
            [
              "Abstract data type",
              "A specification of values and operations independent of implementation."
            ]
          ],
          questions: [
            {
              q: "Compare a fixed circular array and a linked queue with front and rear pointers.",
              a: "Both support constant-time enqueue and dequeue when space is available. The array has fixed capacity. Linked nodes grow as needed but require extra references."
            }
          ],
          tips: [
            "State what should happen when removal is attempted on an empty structure."
          ]
        }
      ]
    }
  ]
});
