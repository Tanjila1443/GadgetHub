fetch("http://localhost:3000/api/products")
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        return response.json();

    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });

// const result = fetch("http://localhost:3000/api/products");

// result
//     .then(response => response.json())
//     .then(products => {
//         console.log(products);
//     })
//     .catch(error => {
//         console.log("Error:", error);
//     });