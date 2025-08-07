const api= async() => {
    const add =await fetch("https://fakestoreapi.com/users/1")
    console.log(add);
    const data =await add.json();
    console.log(data);

}
api()
