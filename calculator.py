print(" please enter 2 numbers and we will give their sum and differnce and product and division its new style of a calculator ")
input1 = int(input("enter first number: "))
input2 = int(input("enter second number: "))
sum = input1 + input2
difference = input1 - input2
product = input1 * input2
if input2 != 0:
    division = input1 / input2
else:
    print("impossible")
print(f"sum is {sum} and the difference is {difference} and the product is {product} and the division is {division if input2 != 0 else 'impossible'}")
