const inputs = Array.from(document.querySelectorAll(".form-control"));
const invalidMessage = document.querySelectorAll(".invalid-msg");
const loader = document.querySelector(".loader");
const loaderButton = document.querySelector(".btn-loader");
const addButton = document.querySelector(".btn-add");

const createProduct = async()=> {
    try {
        loader.classList.remove('d-none');
        const createForm = document.forms['createForm'];
        const preview = document.querySelector("#preview");


        createForm.thumbnail.addEventListener("change",()=> {
            const file = createForm.thumbnail.files[0];
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = function(e) {
                preview.setAttribute("src",e.target.result);
            }
        })


        createForm.addEventListener('submit', async(e)=> {
            try {
                e.preventDefault();
                let isValid = true;
                if (!validateProductTitle() || !validateProductDescription() || !validateProductPrice() || !validateProductImage()) {
                    isValid = false;
                }
                if(isValid == false) return;

                loaderButton.classList.remove('d-none');
                addButton.classList.add('d-none');
                const formData =  new FormData(createForm);
                //const respone = await axios.post("https://dummyjson.com/products",formData); //Does not work without a backend
                
                // Since above the line is not working, I will samulate addition using delete
                const response = await axios.delete(`https://dummyjson.com/products/${1}`);
                Swal.fire({
                    title: "Product Created!",
                    icon: "success",
                });
                createForm.reset();
                preview.setAttribute("src", "");
                inputs[0].classList.remove("is-valid");
                inputs[1].classList.remove("is-valid");
                inputs[2].classList.remove("is-valid");
                inputs[3].classList.remove("is-valid");
            }catch(err) {
                document.querySelector(".error-msg").textContent = err;
            }finally {
                loaderButton.classList.add('d-none');
                addButton.classList.remove('d-none');
            }
        })
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
createProduct();

const validateProductTitle = ()=> {
    const regex = /^[A-Za-z0-9 ]{3,30}$/;
    if(!regex.test(inputs[0].value)) {
        inputs[0].classList.remove("is-valid");
        inputs[0].classList.add("is-invalid");
        invalidMessage[0].textContent="Product title must be 3–30 characters (letters, numbers, spaces)";
        return false;
    } else {
        inputs[0].classList.remove("is-invalid");
        inputs[0].classList.add("is-valid");
        invalidMessage[0].textContent="";
        return true;
    }
}
inputs[0].addEventListener("input",validateProductTitle);

const validateProductDescription = () => {
    const regex = /^[A-Za-z0-9\s.,!?'"\-]{10,200}$/;
    if(!regex.test(inputs[1].value)) {
        inputs[1].classList.remove("is-valid");
        inputs[1].classList.add("is-invalid");
        invalidMessage[1].textContent = "Description must be 10–200 characters (letters, numbers, spaces, punctuation)";
        return false;
    } else {
        inputs[1].classList.remove("is-invalid");
        inputs[1].classList.add("is-valid");
        invalidMessage[1].textContent = "";
        return true;
    }
}
inputs[1].addEventListener("input", validateProductDescription);

const validateProductPrice = () => {
    const regex = /^(?:[1-9]\d{0,4}|0)(?:\.\d{1,2})?$/;
    if(!regex.test(inputs[2].value)) {
        inputs[2].classList.remove("is-valid");
        inputs[2].classList.add("is-invalid");
        invalidMessage[2].textContent = "Product price must be a valid number (up to 2 decimals, greater than 0)";
        return false;
    } else {
        inputs[2].classList.remove("is-invalid");
        inputs[2].classList.add("is-valid");
        invalidMessage[2].textContent = "";
        return true;
    }
}
inputs[2].addEventListener("input", validateProductPrice);

const validateProductImage = () => {
    const regex = /^.+\.(jpg|jpeg|png|gif)$/i;
    if(!regex.test(inputs[3].value)) {
        inputs[3].classList.remove("is-valid");
        inputs[3].classList.add("is-invalid");
        if(inputs[3].value === "") {
            invalidMessage[3].textContent = "Please upload one product image";
        } else {
            invalidMessage[3].textContent = "Product image must be a valid file (jpg, jpeg, png, gif)";
        }
        return false;
    } else {
        inputs[3].classList.remove("is-invalid");
        inputs[3].classList.add("is-valid");
        invalidMessage[3].textContent = "";
        return true;
    }
}
inputs[3].addEventListener("input", validateProductImage);

