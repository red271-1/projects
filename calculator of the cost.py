str_length=input("Please type length")
str_width=input("Please type width")
str_how=input("How much for 1 meter?")
#transform to float so we can calculate
length=float(str_length)
width=float(str_width)
how=float(str_how)
#!calculate! the area and the cost ,at the same time we !transform! to float so we can use them to calculate
tarea=float(length*width)
give=float(how*tarea)
#retransform the area and the cost to a string so we can show them in as a sentense
area=str(tarea)
giv=str(give)
#we print the results
print("The total area is: "+area+" m2")
print("give the guy: $"+giv)


 
