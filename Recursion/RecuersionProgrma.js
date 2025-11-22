function display(n) {
  if (n > 0) {
    console.log("hello");
    display(n - 1);
  }
}

display(5);
