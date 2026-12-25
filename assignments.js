
window.ASSIGNMENTS = [
  {
    number: 1,
    filename: "Assignment1.py",
    title: "Electricity Bill Calculator",
    category: "Loops & Arithmetic",
    description: "Calculate an electricity bill using unit-based rates.",
    code: String.raw`print("Electricity Bill Calculator")
print("-" * 40)

name = input("Enter Customer Name: ")
units = float(input("Enter Units Consumed: "))

if units < 0:
    print("Invalid units.")
else:
    if units <= 100:
        bill = units * 3
    elif units <= 200:
        bill = 100 * 3 + (units - 100) * 5
    elif units <= 300:
        bill = 100 * 3 + 100 * 5 + (units - 200) * 7
    else:
        bill = 100 * 3 + 100 * 5 + 100 * 7 + (units - 300) * 8

    meter_charge = 50
    total = bill + meter_charge

    print("\n----- ELECTRICITY BILL -----")
    print("Customer:", name)
    print("Units consumed:", units)
    print("Unit charge: Rs.", bill)
    print("Meter charge: Rs.", meter_charge)
    print("Total bill: Rs.", total)`
  },

  {
    number: 2,
    filename: "Assignment2.py",
    title: "Digital Root of a Five-Digit Number",
    category: "Functions & Number Logic",
    description: "Calculate the digital root by repeatedly adding digits.",
    code: String.raw`def digital_root(number):
    while number >= 10:
        total = 0
        while number > 0:
            total += number % 10
            number //= 10
        number = total
    return number

num = int(input("Enter a five-digit number: "))

if 10000 <= num <= 99999:
    print("Digital Root:", digital_root(num))
else:
    print("Please enter a valid five-digit number.")`
  },

  {
    number: 3,
    filename: "Assignment3.py",
    title: "Number Property Calculator",
    category: "Functions & Number Logic",
    description: "Check whether a number is prime, palindrome, Armstrong, and more.",
    code: String.raw`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

def is_palindrome(n):
    return str(n) == str(n)[::-1]

def is_armstrong(n):
    digits = str(n)
    power = len(digits)
    return sum(int(d) ** power for d in digits) == n

num = int(input("Enter a positive integer: "))

print("Prime:", is_prime(num))
print("Palindrome:", is_palindrome(num))
print("Armstrong:", is_armstrong(num))
print("Even:", num % 2 == 0)
print("Odd:", num % 2 != 0)`
  },

  {
    number: 4,
    filename: "Assignment4.py",
    title: "String Operations Menu",
    category: "String Manipulation",
    description: "Perform different operations on a string using a menu.",
    code: String.raw`text = input("Enter a string: ")

while True:
    print("\n----- STRING OPERATIONS -----")
    print("1. Convert to uppercase")
    print("2. Convert to lowercase")
    print("3. Reverse string")
    print("4. Count characters")
    print("5. Count vowels")
    print("6. Check palindrome")
    print("7. Exit")

    choice = input("Enter your choice: ")

    if choice == "1":
        print(text.upper())
    elif choice == "2":
        print(text.lower())
    elif choice == "3":
        print(text[::-1])
    elif choice == "4":
        print("Characters:", len(text))
    elif choice == "5":
        count = sum(1 for ch in text.lower() if ch in "aeiou")
        print("Vowels:", count)
    elif choice == "6":
        clean = text.replace(" ", "").lower()
        print("Palindrome:", clean == clean[::-1])
    elif choice == "7":
        print("Program ended.")
        break
    else:
        print("Invalid choice.")`
  },

  {
    number: 5,
    filename: "Assignment5.py",
    title: "Pattern Printing Collection",
    category: "Nested Loops & Patterns",
    description: "Print star, number, and triangle patterns.",
    code: String.raw`rows = int(input("Enter number of rows: "))

print("\nRight Triangle")
for i in range(1, rows + 1):
    for j in range(i):
        print("*", end=" ")
    print()

print("\nInverted Triangle")
for i in range(rows, 0, -1):
    for j in range(i):
        print("*", end=" ")
    print()

print("\nNumber Triangle")
for i in range(1, rows + 1):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()

print("\nPyramid")
for i in range(1, rows + 1):
    print(" " * (rows - i) + "* " * i)`
  },

  {
    number: 6,
    filename: "Assignment6.py",
    title: "List-Based Pattern Printing",
    category: "Nested Loops & Patterns",
    description: "Generate patterns using values stored in a list.",
    code: String.raw`numbers = [1, 2, 3, 4, 5]

print("Original List:", numbers)

print("\nIncreasing Pattern")
for i in range(1, len(numbers) + 1):
    for j in numbers[:i]:
        print(j, end=" ")
    print()

print("\nDecreasing Pattern")
for i in range(len(numbers), 0, -1):
    for j in numbers[:i]:
        print(j, end=" ")
    print()

print("\nRepeated Number Pattern")
for i in numbers:
    for j in range(i):
        print(i, end=" ")
    print()`
  },

  {
    number: 7,
    filename: "Assignment7.py",
    title: "Move Zeros to the End",
    category: "Lists & Collections",
    description: "Move all zero values to the end without changing the order of other values.",
    code: String.raw`numbers = list(map(int, input(
    "Enter numbers separated by spaces: "
).split()))

non_zero = [n for n in numbers if n != 0]
zero_count = numbers.count(0)

result = non_zero + [0] * zero_count

print("Original List:", numbers)
print("Updated List:", result)`
  },

  {
    number: 8,
    filename: "Assignment8.py",
    title: "Reverse Each Word",
    category: "String Manipulation",
    description: "Reverse individual words while maintaining their positions.",
    code: String.raw`sentence = input("Enter a sentence: ")

words = sentence.split()
reversed_words = []

for word in words:
    reversed_words.append(word[::-1])

result = " ".join(reversed_words)

print("Original Sentence:", sentence)
print("Reversed Words:", result)`
  },

  {
    number: 9,
    filename: "Assignment9.py",
    title: "Rotate a List by K Positions",
    category: "Lists & Collections",
    description: "Rotate list elements to the left or right by a given number of positions.",
    code: String.raw`numbers = list(map(int, input(
    "Enter list elements separated by spaces: "
).split()))

k = int(input("Enter rotation positions: "))

if numbers:
    k %= len(numbers)

    print("1. Left Rotation")
    print("2. Right Rotation")
    choice = input("Choose direction: ")

    if choice == "1":
        result = numbers[k:] + numbers[:k]
    elif choice == "2":
        result = numbers[-k:] + numbers[:-k] if k else numbers[:]
    else:
        result = numbers
        print("Invalid choice. Original list retained.")

    print("Original List:", numbers)
    print("Rotated List:", result)
else:
    print("The list is empty.")`
  },

  {
    number: 10,
    filename: "Assignment10.py",
    title: "Sum Numbers and Count Words",
    category: "String Manipulation",
    description: "Calculate the sum of numbers and count words in a sentence.",
    code: String.raw`sentence = input("Enter a sentence: ")

words = sentence.split()
total = 0
count = 0

for word in words:
    try:
        total += float(word)
        count += 1
    except ValueError:
        pass

print("Total words:", len(words))
print("Numeric values found:", count)
print("Sum of numeric values:", total)`
  },

  {
    number: 11,
    filename: "Assignment11.py",
    title: "Regular Expression Validators",
    category: "Regular Expressions",
    description: "Validate email addresses, mobile numbers, and PIN codes.",
    code: String.raw`import re

email = input("Enter email address: ")
mobile = input("Enter 10-digit mobile number: ")
pincode = input("Enter 6-digit PIN code: ")

email_pattern = r"^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$"
mobile_pattern = r"^[6-9]\d{9}$"
pincode_pattern = r"^\d{6}$"

print("\n----- VALIDATION RESULTS -----")
print("Email valid:", bool(re.fullmatch(email_pattern, email)))
print("Mobile valid:", bool(re.fullmatch(mobile_pattern, mobile)))
print("PIN code valid:", bool(re.fullmatch(pincode_pattern, pincode)))`
  },

  {
    number: 12,
    filename: "Assignment12.py",
    title: "Student Details Using Dictionary",
    category: "Dictionary & Records",
    description: "Store, display, and search student records using dictionaries.",
    code: String.raw`students = {}

while True:
    print("\n----- STUDENT RECORDS -----")
    print("1. Add Student")
    print("2. Display All Students")
    print("3. Search Student")
    print("4. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        roll = input("Enter roll number: ")
        name = input("Enter student name: ")
        marks = float(input("Enter marks: "))

        students[roll] = {
            "name": name,
            "marks": marks
        }
        print("Student added successfully.")

    elif choice == "2":
        if not students:
            print("No records available.")
        for roll, details in students.items():
            print(roll, details)

    elif choice == "3":
        roll = input("Enter roll number to search: ")
        if roll in students:
            print(students[roll])
        else:
            print("Student not found.")

    elif choice == "4":
        print("Program ended.")
        break

    else:
        print("Invalid choice.")`
  },

  {
    number: 13,
    filename: "Assignment13.py",
    title: "List Operations Toolkit",
    category: "Lists & Collections",
    description: "Perform common list operations through a menu.",
    code: String.raw`numbers = []

while True:
    print("\n----- LIST OPERATIONS -----")
    print("1. Add Element")
    print("2. Remove Element")
    print("3. Sort List")
    print("4. Find Maximum and Minimum")
    print("5. Display List")
    print("6. Reverse List")
    print("7. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        value = int(input("Enter value: "))
        numbers.append(value)

    elif choice == "2":
        value = int(input("Enter value to remove: "))
        if value in numbers:
            numbers.remove(value)
        else:
            print("Value not found.")

    elif choice == "3":
        numbers.sort()
        print("List sorted.")

    elif choice == "4":
        if numbers:
            print("Maximum:", max(numbers))
            print("Minimum:", min(numbers))
        else:
            print("List is empty.")

    elif choice == "5":
        print("List:", numbers)

    elif choice == "6":
        numbers.reverse()
        print("List reversed.")

    elif choice == "7":
        break

    else:
        print("Invalid choice.")`
  },

  {
    number: 14,
    filename: "Assignment14.py",
    title: "Alphabet Position String Operations",
    category: "String Manipulation",
    description: "Convert letters into alphabet positions and perform string operations.",
    code: String.raw`text = input("Enter a word or sentence: ")

print("\nAlphabet Positions:")

for character in text.upper():
    if character.isalpha():
        position = ord(character) - ord("A") + 1
        print(character, "=", position)

print("\nOriginal:", text)
print("Uppercase:", text.upper())
print("Lowercase:", text.lower())
print("Reversed:", text[::-1])

total = sum(
    ord(ch.upper()) - ord("A") + 1
    for ch in text if ch.isalpha()
)

print("Sum of alphabet positions:", total)`
  },

  {
    number: 15,
    filename: "Assignment15.py",
    title: "Student Records Using File Handling",
    category: "File Handling",
    description: "Save and read student records from a text file.",
    code: String.raw`FILENAME = "student_records.txt"

def add_student():
    name = input("Enter student name: ")
    roll = input("Enter roll number: ")
    marks = input("Enter marks: ")

    with open(FILENAME, "a") as file:
        file.write(f"{roll},{name},{marks}\n")

    print("Record saved successfully.")

def display_students():
    try:
        with open(FILENAME, "r") as file:
            records = file.readlines()

        if not records:
            print("No records found.")
            return

        print("\n----- STUDENT RECORDS -----")
        for record in records:
            print(record.strip())

    except FileNotFoundError:
        print("Record file does not exist yet.")

while True:
    print("\n1. Add Student")
    print("2. Display Students")
    print("3. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        add_student()
    elif choice == "2":
        display_students()
    elif choice == "3":
        break
    else:
        print("Invalid choice.")`
  },

  {
    number: 16,
    filename: "Assignment16.py",
    title: "State, City and Pincode Records",
    category: "Dictionary & Records",
    description: "Maintain state, city, and PIN code information using nested dictionaries.",
    code: String.raw`records = {
    "Rajasthan": {
        "Jaipur": "302001",
        "Jodhpur": "342001",
        "Udaipur": "313001"
    },
    "Delhi": {
        "New Delhi": "110001"
    },
    "Maharashtra": {
        "Mumbai": "400001",
        "Pune": "411001"
    }
}

print("Available State Records")

for state, cities in records.items():
    print("\nState:", state)
    for city, pincode in cities.items():
        print("City:", city, "| PIN:", pincode)

state = input("\nEnter state to search: ").title()

if state in records:
    city = input("Enter city: ").title()

    if city in records[state]:
        print("PIN Code:", records[state][city])
    else:
        print("City not found.")
else:
    print("State not found.")`
  },

  {
    number: 17,
    filename: "Assignment17.py",
    title: "Swastik Pattern",
    category: "Nested Loops & Patterns",
    description: "Print a Swastik-style pattern using nested loops.",
    code: String.raw`n = int(input("Enter an odd size (minimum 5): "))

if n < 5 or n % 2 == 0:
    print("Please enter an odd number greater than or equal to 5.")
else:
    mid = n // 2

    for i in range(n):
        for j in range(n):
            if (
                i == 0 and j >= mid
                or i == mid
                or i == n - 1 and j <= mid
                or j == 0 and i <= mid
                or j == n - 1 and i >= mid
                or j == mid and i <= mid
            ):
                print("*", end=" ")
            else:
                print(" ", end=" ")
        print()`
  },

  {
    number: 18,
    filename: "Assignment18.py",
    title: "Butterfly Pattern",
    category: "Nested Loops & Patterns",
    description: "Create a butterfly pattern using nested loops.",
    code: String.raw`n = int(input("Enter number of rows: "))

if n <= 0:
    print("Enter a positive number.")
else:
    print("Butterfly Pattern")

    for i in range(1, n + 1):
        print("*" * i + " " * (2 * (n - i)) + "*" * i)

    for i in range(n, 0, -1):
        print("*" * i + " " * (2 * (n - i)) + "*" * i)`
  },

  {
    number: 19,
    filename: "Assignment19.py",
    title: "Random Password Generator",
    category: "Validation & Utilities",
    description: "Generate a random password using letters, digits, and symbols.",
    code: String.raw`import random
import string

length = int(input("Enter password length (minimum 4): "))

if length < 4:
    print("Password length must be at least 4.")
else:
    characters = (
        string.ascii_letters
        + string.digits
        + string.punctuation
    )

    password = [
        random.choice(string.ascii_lowercase),
        random.choice(string.ascii_uppercase),
        random.choice(string.digits),
        random.choice(string.punctuation)
    ]

    password += [
        random.choice(characters)
        for _ in range(length - 4)
    ]

    random.shuffle(password)

    print("Generated Password:", "".join(password))`
  },

  {
    number: 20,
    filename: "Assignment20.py",
    title: "Binary & Hexadecimal Converter",
    category: "Number Systems",
    description: "Convert decimal numbers into binary and hexadecimal formats.",
    code: String.raw`number = int(input("Enter a decimal number: "))

print("\n----- NUMBER CONVERSION -----")
print("Decimal:", number)
print("Binary:", bin(number))
print("Octal:", oct(number))
print("Hexadecimal:", hex(number))

binary = input("\nEnter a binary number: ")

try:
    decimal_value = int(binary, 2)
    print("Binary to Decimal:", decimal_value)
    print("Binary to Hexadecimal:", hex(decimal_value))
except ValueError:
    print("Invalid binary number.")

hexadecimal = input("\nEnter a hexadecimal number: ")

try:
    decimal_value = int(hexadecimal, 16)
    print("Hexadecimal to Decimal:", decimal_value)
    print("Hexadecimal to Binary:", bin(decimal_value))
except ValueError:
    print("Invalid hexadecimal number.")`
  }
];
