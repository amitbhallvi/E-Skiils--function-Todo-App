{
  let input = document.querySelector('input')
  let form = document.querySelector('form')
  let ul = document.querySelector('ul')


  //save todo

  const saveTodo = (e) => {
    e.preventDefault()
   let li = document.createElement('li')
   li.innerText = input.value
   li.className = "list-group-item rounded-0"
   let delBtn = document.createElement('button')
   delBtn.innerText = " Delete"
   delBtn.className = 'btn btn-sm btn-danger rounded-0 float-end'
   li.appendChild(delBtn)
   ul.appendChild(li)
   console.log(li)
    form.reset()
  }

  form.addEventListener("submit" , saveTodo)



  const deleteTodo = (e) => {

    if ( e.target.className.includes('btn-danger')){
      ul.removeChild(e.target.parentElement)
    }

  }

  ul.addEventListener("click",deleteTodo)



















































}





































{
  // * 1 Qs. WRITE A FOR LOOP TO PRINT NUMBERS FROM 1 TO 10 ?

  console.log("* 1 Qs.  WRITE A FOR LOOP TO PRINT NUMBERS FROM 1 TO 10 ?");
  let num = 10;
  //   let i = 1;
  for (let i = 1; i <= num; i++) {
    console.log(i);
  }
  {
    //* 02  Qs. Write a for loop that prints only even numbers from 1 to 20.

    console.log(
      "* 02  Qs. Write a for loop that prints only even numbers from 1 to 20.?"
    );
    let numEven = [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ];
    let addEven = 0;
    for (let i = 1; i <= numEven.length; i++) {
      if (i % 2 === 0) {
        console.log(i);
      }
      if (i % 2 === 0) {
        addEven++;
      }
    }
    console.log("Total Even Numbers Of = ", addEven);
  }

  {
    // * 03 Qs.  Write a for loop to calculate the sum of numbers from 1 to 100.

    console.log(
      "* 03 Qs.  Write a for loop to calculate the sum of numbers from 1 to 100.?"
    );
    let total = 0;
    for (let i = 1; i <= 100; i++) {
      total = total + i;
    }
    console.log(" Total Number of Sum =", total);
  }

  {
    // * 04 Qs . Write a for loop to print the elements of an array.

    console.log(
      " * 04 Qs . Write a for loop to print the elements of an array.? "
    );

    let arr = ["apple", "banana", "cherry", "date", "elderberry"];

    for (let i = 0; i < arr.length; i++) {
      console.log(arr[i]);
    }
  }

  {
    //* 05 Qs.  Write a program to count how many times a number (e.g., 5) appears in an array.

    console.log(
      "* 05 Qs.  Write a program to count how many times a number (e.g., 5) appears in an array."
    );
    console.log("[1, 2, 3, 4, 5, 5, 6, 6, 6, 7, 8, 9, 10, 5, 5, 5, 5, 5, 5] ?");

    let num = [1, 2, 3, 4, 5, 5, 6, 6, 6, 7, 8, 9, 10, 5, 5, 5, 5, 5, 5];
    let count = 0;

    const countNum = (num) => {
      for (let i = 0; i < num.length; i++) {
        if (num[i] === 5) {
          count++;
        }
      }
      console.log(count);
    };
    console.log(" Repeated Numbers of 5 ");
    countNum(num);
  }
}

// * 05 Qs. VARIABLES + IF/ELSE CONDITIONS :-

{
  console.log("* VARIABLES + IF/ELSE CONDITIONS :-");
  console.log(
    "* Declare a variable age and write a condition to check if the person is eligible to vote (18+). ? "
  );
  console.log("let age = 24 check the conditions :- ");

  let age = 24;

  if (age > 18) {
    console.log("You Can Vote");
  } else console.log(" you can not vote");

  {
    console.log(
      "* Write a program that checks whether a number is positive, negative, or zero. ?"
    );
    let num = 5;

    if (num > 0) {
      console.log(" Positive");
    } else if (num < 0) {
      console.log(" Negative");
    } else {
      console.log("Zero / enter a valid number :");
    }
  }

  {
    console.log(
      " Create two variables and check which one is greater. let x = 470 y = 450 , ?"
    );
    let x = 470;
    let y = 450;
    if (x > y) {
      console.log("X is greater than y = ", x);
    } else if (y > x) {
      console.log("Y is greater than x = ", y);
    } else {
      console.log(" Both are equal : Enter a new values");
    }
  }

  {
    console.log(
      "*  Declare a variable marks and check if the student passed (>= 40).?"
    );
    let mark = 56;

    if (mark >= 40) {
      console.log(" Student Is 🤩 Passed");
    } else {
      console.log(" Student Is 😫 Failed");
    }
  }

  {
    console.log(
      "*  Write a program to check if a number is divisible by both 3 and 5. ?"
    );

    let num = 15;
    if (num % 3 === 0 && num % 5 === 0) {
      console.log(" 3 or 5  Number is Divisible ");
    } else if (num % 5 === 0) {
      console.log(" Number Divided by 5 ");
    } else if (num % 3 === 0) {
      console.log(" 3 number is Divided ");
    } else {
      console.log(" not Divided");
    }
  }

  {
    console.log(
      "*  🔁 Switch Case Write a switch-case program that prints the day of the week based on number (1- 7) ? "
    );
    let number = 2;
    switch (number) {
      case 1:
        console.log(" Monday");
        break;
      case 2:
        console.log(" Tuesday");
        break;
      case 3:
        console.log(" wednesday");
        break;
      case 4:
        console.log(" Thursday");
        break;
      case 5:
        console.log(" Friday");
        break;
      case 6:
        console.log(" Saturday");
        break;
      case 7:
        console.log(" Sunday");
        break;
      default:
        console.log(" Invalid Day");
        break;
    }
  }

  {
    console.log(
      "* Create a switch-case that returns a fruit emoji for apple banana mango ? "
    );
    let fruEmoji = "🥭";

    switch (fruEmoji) {
      case "🍎":
        console.log("Apple");
        break;

      case "🍌":
        console.log("Banana");
        break;

      case "🥭":
        console.log("Mango");
        break;

      default:
        console.log(" Enter a valid Fruit Emoji ");
        break;
    }
  }

  {
    console.log(
      " Use switch-case to print the grade (A, B, C, F) based on marks."
    );
    let numbers = 13;
    switch (true) {
      case numbers >= 70:
        console.log(" Grade  - A");
        break;

      case numbers >= 60:
        console.log(" Grade  - B");
        break;

      case numbers >= 50:
        console.log(" Grade  - C");
        break;

      case numbers <= 33:
        console.log(" Grade  - F is failed ");
        break;

      default:
        console.log(" Enter a Valid Numbers Try again");
        break;
    }
  }
  {
    // Write a switch-case to handle basic calculator operations: +, -, *, /.

    console.log("* Qs. Write a switch-case to handle basic calculator operations: +, -, *, /, ? ");

    let num1 = 50;
    let num2 = 70;
    let operator = "/"; // /change this to "-" / "*" / or " / " for other operators


    switch (operator) {
      case "+":
        console.log("Plus =", num1 + num2);
        break;

      case "-":
        console.log("Mines = ", num1 - num2);
        break;

      case "*":
        console.log("Multiple =", num1 * num2);
        break;

      case "/":
        console.log("Divided =", num1 / num2);
        break;

      default:
        console.log("Invalid operator");
        break;


    };
  };
{
  // Write a function that adds two numbers and returns the result.

  console.log(" * Qs. Write a function that adds two numbers and returns the result.?")
  console.log("! using Normal Function :-");
  
  let num1 = 78836;
  let num2 = 97409;

  function total(){
    total = num1 + num2;
    return total; 

  }
  let val = total(num1,num2); 
 console.log("Number of Total =", val);

 console.log("! Using - Array - Function :-");
 const arrPlus =(num1,num2)=>{
    console.log( num1 + num2);
 };

 arrPlus("Total Plus = " ,num1 + num2);

}
{
  // Create a function that checks if a number is even or odd.
  
  console.log("* Qs. Create a function that checks if a number is even or odd.?");

  const checkFunction=(even,odd)=>{
    if(even % 2 === 0){
      console.log(" EVEN NUMBER ")
    }else{
      console.log(" OOD NUMBER")
    }
  };

  checkFunction();

}







{
  let numbers = [ 8474, 874,9374, 432,]

  numbers.forEach((a,b) => {
    a + b 
  })
  console.log( numbers)
}







}




// this is a higher order function like 