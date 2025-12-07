let output = 0;
let output2 = 0;
let output3 = 0;
output = Number();
output2 = Number();
function print() {
  document.getElementById("result").innerText = output;
}
function print2() {
  document.getElementById("result").innerText = output2;
}
function print3() {
  document.getElementById("result").innerText = output3;
}
function b0() {
  output = output * 10;
  output = output + 0;
  print();
}
function b7() {
  output = output * 10;
  output = output + 7;
  print();
}
function b8() {
  output = output * 10;
  output = output + 8;
  print();
}
function b9() {
  output = output * 10;
  output = output + 9;
  print();
}
function b4() {
  output = output * 10;
  output = output + 4;
  print();
}
function b5() {
  output = output * 10;
  output = output + 5;
  print();
}
function b6() {
  output = output * 10;
  output = output + 6;
  print();
}
function b1() {
  output = output * 10;
  output = output + 1;
  print();
}
function b2() {
  output = output * 10;
  output = output + 2;
  print();
}
function b3() {
  output = output * 10;
  output = output + 3;
  print();
}
function b_backspace() {
  output = output.toString().slice(0, -1);
  if (output === "") {
    output = 0;
  } else {
    output = Number(output);
  }
  print();
}
function b_huwaah() {
  output2 = output;
  output = 0;
  print2();
  output3 = "÷";
  print3();
}
function b_urjih() {
  output2 = output;
  output = 0;
  print2();
  output3 = "×";
  print3();
}
function b_hasah() {
  output2 = output;
  output = 0;
  print2();
  output3 = "-";
  print3();
}
function b_nemeh() {
  output2 = output;
  output = 0;
  print2();
  output3 = "+";
  print3();
}
function b_ce() {
  output = 0;
  print();
}
function b_c() {
  output = 0;
  output2 = 0;
  output3 = 0;
  print();
}
function b_temdeg() {
  output = output - output * 2;
  print();
}

function b_tentsuu() {
  if (output3 == "÷") {
    output = output2 / output;
    print();
    output3 = 0;
  } else if (output3 == "×") {
    output = output2 * output;
    print();
    output3 = 0;
  } else if (output3 == "-") {
    output = output2 - output;
    print();
    output3 = 0;
  } else if (output3 == "+") {
    output = output2 + output;
    print();
    output3 = 0;
  }
}
function b_huvi() {
  output = output / 100;
  print();
}
function b_tseg() {
  if (output.toString().indexOf(".") == -1) {
    output = output.toString() + ".";
    print();
  }
}
