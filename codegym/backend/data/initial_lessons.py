"""
Initial lesson data for Python Standard Library functions
Starting with basic built-in functions
"""

INITIAL_LESSONS = [
    {
        "id": "builtin_len",
        "function_name": "len()",
        "category": "Built-in Functions - Basic",
        "difficulty": 1,
        "theory": {
            "what": "Returns the number of items in a container (list, string, dict, etc.)",
            "why": "Essential for knowing the size of collections, validating input, controlling loops, and preventing index errors",
            "time_complexity": "O(1) - The length is stored as an attribute and retrieved instantly",
            "space_complexity": "O(1) - No additional space needed",
            "notes": "Works on any object that implements __len__() method"
        },
        "breakdown": [
            {
                "step": 1,
                "code": "container.__len__()",
                "explanation": "Python internally calls the object's __len__() magic method"
            },
            {
                "step": 2,
                "code": "return integer_count",
                "explanation": "The method returns an integer representing the count of items"
            }
        ],
        "exercises": [
            {
                "type": "fill_blank",
                "question": "Complete the code to get the length of the list [1, 2, 3, 4, 5]",
                "template": "result = ___([1, 2, 3, 4, 5])",
                "answer": "len",
                "explanation": "len() is the built-in function that returns the number of items in a container"
            },
            {
                "type": "match_output",
                "question": "What does len('Python') return?",
                "options": [5, 6, 7, "error"],
                "answer": 6,
                "explanation": "The string 'Python' has 6 characters, so len() returns 6"
            },
            {
                "type": "match_output",
                "question": "What does len([]) return?",
                "options": [0, 1, -1, "None"],
                "answer": 0,
                "explanation": "An empty list has 0 items, so len() returns 0"
            },
            {
                "type": "multiple_choice",
                "question": "Which of these will cause an error when passed to len()?",
                "options": ["'hello'", "[1, 2, 3]", "{'a': 1}", "42"],
                "answer": "42",
                "explanation": "len() requires an object with a __len__() method. Integers don't have length - you'll get TypeError: object of type 'int' has no len()"
            },
            {
                "type": "order_steps",
                "question": "Order these steps to manually count items in a list",
                "options": [
                    "for item in my_list:",
                    "count = 0",
                    "    count += 1",
                    "return count"
                ],
                "answer": [1, 0, 2, 3],
                "explanation": "First initialize count to 0, then iterate through each item, increment count for each item, and finally return the total count"
            }
        ],
        "examples": [
            "len([1, 2, 3, 4])  # Returns 4",
            "len('Hello')  # Returns 5",
            "len({'a': 1, 'b': 2})  # Returns 2",
            "len(range(10))  # Returns 10"
        ]
    },
    {
        "id": "builtin_sum",
        "function_name": "sum()",
        "category": "Built-in Functions - Aggregation",
        "difficulty": 1,
        "theory": {
            "what": "Returns the sum of all items in an iterable (list, tuple, etc.)",
            "why": "Quick way to add up numbers without writing a loop. Common in data analysis, statistics, and calculations",
            "time_complexity": "O(n) - Must iterate through all n items to add them",
            "space_complexity": "O(1) - Only stores the running total",
            "notes": "Can provide a start value as second argument: sum([1,2,3], 10) returns 16"
        },
        "breakdown": [
            {
                "step": 1,
                "code": "total = start",
                "explanation": "Initialize total with the start value (default is 0)"
            },
            {
                "step": 2,
                "code": "for item in iterable:",
                "explanation": "Iterate through each item in the iterable"
            },
            {
                "step": 3,
                "code": "    total += item",
                "explanation": "Add each item to the running total"
            },
            {
                "step": 4,
                "code": "return total",
                "explanation": "Return the final sum"
            }
        ],
        "exercises": [
            {
                "type": "fill_blank",
                "question": "Complete the code to add up all numbers in [1, 2, 3, 4, 5]",
                "template": "result = ___([1, 2, 3, 4, 5])",
                "answer": "sum",
                "explanation": "sum() adds all items in an iterable together"
            },
            {
                "type": "match_output",
                "question": "What does sum([10, 20, 30]) return?",
                "options": [30, 50, 60, 600],
                "answer": 60,
                "explanation": "10 + 20 + 30 = 60"
            },
            {
                "type": "match_output",
                "question": "What does sum([5, 10], 100) return?",
                "options": [15, 100, 115, 510],
                "answer": 115,
                "explanation": "The second argument (100) is the starting value: 100 + 5 + 10 = 115"
            },
            {
                "type": "code_completion",
                "question": "Write sum() manually using a for loop",
                "template": "def manual_sum(numbers):\n    total = ___\n    for num in ___:\n        total ___ num\n    return ___",
                "answer": "def manual_sum(numbers):\n    total = 0\n    for num in numbers:\n        total += num\n    return total",
                "explanation": "Initialize total to 0, iterate through numbers, add each to total, return the result"
            }
        ],
        "examples": [
            "sum([1, 2, 3, 4])  # Returns 10",
            "sum([])  # Returns 0",
            "sum([5, 10], 100)  # Returns 115 (starts at 100)",
            "sum(range(1, 11))  # Returns 55 (sum of 1-10)"
        ]
    },
    {
        "id": "builtin_max",
        "function_name": "max()",
        "category": "Built-in Functions - Aggregation",
        "difficulty": 1,
        "theory": {
            "what": "Returns the largest item from an iterable or the largest of two or more arguments",
            "why": "Find maximum values in datasets, determine bounds, or compare values without manual loops",
            "time_complexity": "O(n) - Must examine all n items to find the maximum",
            "space_complexity": "O(1) - Only stores the current maximum",
            "notes": "Can use key parameter for custom comparison: max(words, key=len) finds longest word"
        },
        "breakdown": [
            {
                "step": 1,
                "code": "current_max = first_item",
                "explanation": "Initialize with the first item as the current maximum"
            },
            {
                "step": 2,
                "code": "for item in remaining_items:",
                "explanation": "Iterate through the rest of the items"
            },
            {
                "step": 3,
                "code": "    if item > current_max:",
                "explanation": "Compare each item with current maximum"
            },
            {
                "step": 4,
                "code": "        current_max = item",
                "explanation": "Update maximum if current item is larger"
            },
            {
                "step": 5,
                "code": "return current_max",
                "explanation": "Return the largest item found"
            }
        ],
        "exercises": [
            {
                "type": "fill_blank",
                "question": "Find the largest number in [3, 7, 2, 9, 1]",
                "template": "result = ___([3, 7, 2, 9, 1])",
                "answer": "max",
                "explanation": "max() returns the largest item from an iterable"
            },
            {
                "type": "match_output",
                "question": "What does max([10, 50, 30, 20]) return?",
                "options": [10, 20, 30, 50],
                "answer": 50,
                "explanation": "50 is the largest number in the list"
            },
            {
                "type": "match_output",
                "question": "What does max('python') return?",
                "options": ["p", "y", "t", "n"],
                "answer": "y",
                "explanation": "max() on strings compares by Unicode values. 'y' has the highest Unicode value among the characters"
            },
            {
                "type": "multiple_choice",
                "question": "What does max([5, 10], [1, 20]) compare?",
                "options": [
                    "The sums of each list",
                    "The first elements of each list",
                    "The lengths of each list",
                    "All elements across both lists"
                ],
                "answer": "The first elements of each list",
                "explanation": "When comparing lists, Python compares element by element lexicographically. [5,10] > [1,20] because 5 > 1"
            }
        ],
        "examples": [
            "max([1, 5, 3, 9, 2])  # Returns 9",
            "max(4, 7, 2)  # Returns 7",
            "max('apple', 'banana', key=len)  # Returns 'banana' (longer)",
            "max([1, 2], [1, 3])  # Returns [1, 3]"
        ]
    },
    {
        "id": "builtin_min",
        "function_name": "min()",
        "category": "Built-in Functions - Aggregation",
        "difficulty": 1,
        "theory": {
            "what": "Returns the smallest item from an iterable or the smallest of two or more arguments",
            "why": "Find minimum values, establish lower bounds, or identify smallest elements efficiently",
            "time_complexity": "O(n) - Must examine all n items to find the minimum",
            "space_complexity": "O(1) - Only stores the current minimum",
            "notes": "Like max(), supports key parameter for custom comparison"
        },
        "breakdown": [
            {
                "step": 1,
                "code": "current_min = first_item",
                "explanation": "Initialize with the first item as the current minimum"
            },
            {
                "step": 2,
                "code": "for item in remaining_items:",
                "explanation": "Iterate through the rest of the items"
            },
            {
                "step": 3,
                "code": "    if item < current_min:",
                "explanation": "Compare each item with current minimum"
            },
            {
                "step": 4,
                "code": "        current_min = item",
                "explanation": "Update minimum if current item is smaller"
            },
            {
                "step": 5,
                "code": "return current_min",
                "explanation": "Return the smallest item found"
            }
        ],
        "exercises": [
            {
                "type": "fill_blank",
                "question": "Find the smallest number in [8, 3, 12, 1, 5]",
                "template": "result = ___([8, 3, 12, 1, 5])",
                "answer": "min",
                "explanation": "min() returns the smallest item from an iterable"
            },
            {
                "type": "match_output",
                "question": "What does min([100, 50, 75, 25]) return?",
                "options": [100, 75, 50, 25],
                "answer": 25,
                "explanation": "25 is the smallest number in the list"
            },
            {
                "type": "match_output",
                "question": "What does min(5, 2, 8, 1, 9) return?",
                "options": [1, 2, 5, 9],
                "answer": 1,
                "explanation": "min() can take multiple arguments directly. 1 is the smallest"
            },
            {
                "type": "code_completion",
                "question": "Implement min() manually using a loop",
                "template": "def manual_min(numbers):\n    current_min = numbers[___]\n    for num in numbers[___:]:\n        if num ___ current_min:\n            current_min = ___\n    return current_min",
                "answer": "def manual_min(numbers):\n    current_min = numbers[0]\n    for num in numbers[1:]:\n        if num < current_min:\n            current_min = num\n    return current_min",
                "explanation": "Start with first element, iterate through rest, update if smaller found"
            }
        ],
        "examples": [
            "min([9, 2, 7, 1, 5])  # Returns 1",
            "min(10, 5, 8)  # Returns 5",
            "min('zebra', 'apple')  # Returns 'apple' (alphabetically)",
            "min(['cat', 'elephant', 'dog'], key=len)  # Returns 'cat'"
        ]
    },
    {
        "id": "builtin_range",
        "function_name": "range()",
        "category": "Built-in Functions - Iterators",
        "difficulty": 2,
        "theory": {
            "what": "Creates an immutable sequence of numbers, commonly used for looping a specific number of times",
            "why": "Memory-efficient way to generate number sequences for iteration without creating a full list",
            "time_complexity": "O(1) for creation (lazy evaluation), O(1) for accessing any element by index",
            "space_complexity": "O(1) - Doesn't store all numbers, generates them on-demand",
            "notes": "range(stop), range(start, stop), or range(start, stop, step). Stop is exclusive!"
        },
        "breakdown": [
            {
                "step": 1,
                "code": "range(stop)",
                "explanation": "Creates sequence from 0 to stop-1: range(5) gives 0,1,2,3,4"
            },
            {
                "step": 2,
                "code": "range(start, stop)",
                "explanation": "Creates sequence from start to stop-1: range(2, 5) gives 2,3,4"
            },
            {
                "step": 3,
                "code": "range(start, stop, step)",
                "explanation": "Creates sequence with custom increment: range(0, 10, 2) gives 0,2,4,6,8"
            }
        ],
        "exercises": [
            {
                "type": "fill_blank",
                "question": "Loop through numbers 0 to 4",
                "template": "for i in ___(5):\n    print(i)",
                "answer": "range",
                "explanation": "range(5) generates 0, 1, 2, 3, 4"
            },
            {
                "type": "match_output",
                "question": "What does list(range(3, 7)) produce?",
                "options": [
                    "[3, 4, 5, 6]",
                    "[3, 4, 5, 6, 7]",
                    "[0, 1, 2, 3, 4, 5, 6]",
                    "[4, 5, 6, 7]"
                ],
                "answer": "[3, 4, 5, 6]",
                "explanation": "range(3, 7) starts at 3 and stops before 7, so it includes 3,4,5,6"
            },
            {
                "type": "match_output",
                "question": "What does list(range(0, 10, 3)) produce?",
                "options": [
                    "[0, 3, 6, 9]",
                    "[0, 3, 6, 9, 12]",
                    "[3, 6, 9]",
                    "[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]"
                ],
                "answer": "[0, 3, 6, 9]",
                "explanation": "Starts at 0, increments by 3, stops before 10: 0, 3, 6, 9"
            },
            {
                "type": "multiple_choice",
                "question": "How do you create a range counting backwards from 10 to 1?",
                "options": [
                    "range(10, 1)",
                    "range(10, 0, -1)",
                    "range(1, 10, -1)",
                    "range(10, 1, -1)"
                ],
                "answer": "range(10, 0, -1)",
                "explanation": "Need negative step for countdown. range(10, 0, -1) gives 10,9,8,...,1. Stop is exclusive so use 0 to include 1"
            }
        ],
        "examples": [
            "range(5)  # 0, 1, 2, 3, 4",
            "range(2, 6)  # 2, 3, 4, 5",
            "range(0, 10, 2)  # 0, 2, 4, 6, 8",
            "range(5, 0, -1)  # 5, 4, 3, 2, 1"
        ]
    }
]
