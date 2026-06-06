function addProduct() {

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;

    const file =
    document.getElementById("imageFile").files[0];

    const image =
    file ? file.name : "";

    if(name === "" || price === "") {
        alert("Please enter product name and price");
        return;
    }

    fetch("http://localhost:5000/add-product", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            price: price,
            image: image
        })

    })
    .then(response => response.text())
    .then(data => {

        alert(data);

        document.getElementById("name").value = "";
        document.getElementById("price").value = "";
        document.getElementById("imageFile").value = "";

    })
    .catch(error => {

        console.error(error);
        alert("Error adding product");

    });

}