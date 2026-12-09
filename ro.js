function add(...numbers) {
    let sum = 0;

    for (let n of numbers) {
        sum = sum + n;
    }
    console.log("Sum:", sum);
}
add(10, 20);
add(10, 20, 30);
add(10, 20, 30, 40);