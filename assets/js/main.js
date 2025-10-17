const loader = document.querySelector(".loader");
let currentCategory = "";

const getCategories = async() => {
    try {
        loader.classList.remove('d-none');
        const response = await axios.get("https://dummyjson.com/products/category-list");
        if (response.status == 200)
            return response;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}

const displayCategories = async() => {
    try {
        loader.classList.remove('d-none');
        const response = await getCategories();
        const result = response.data.map(category=>`
            <div class="col-3 d-flex justify-content-center mb-3">
                <button type="button" class="btn category-btn btn-outline-primary rounded-pill text-capitalize w-100 py-2">${category}</button>
            </div>
            `).join(' ');
        document.querySelector(".categories-data").innerHTML = result;

        const categoryBtn = document.querySelectorAll(".category-btn");
        categoryBtn.forEach(category=> {
            category.addEventListener("click",(e)=>{
                e.preventDefault();
                currentCategory = category.textContent;
                displayProducts();
            })
        })
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayCategories();

const getProducts = async() => {
    try {
        loader.classList.remove('d-none');
        let response = await axios.get(`https://dummyjson.com/products?limit=10`);
        if (currentCategory != "")
            response = await axios.get(`https://dummyjson.com/products/category/${currentCategory}?limit=10`);
        if (response.status == 200)
            return response
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}

const displayProducts = async() => {
    try {
        loader.classList.remove('d-none');
        const respone = await getProducts();
        const result = respone.data.products.map(product=>`
            <div class="col-3 d-flex">
                <div class="card flex-fill" style="width: 18rem;">
                    <img src="${product.thumbnail}" class="card-img-top" alt="...">
                    <div class="card-body d-flex flex-column gap-1">
                        <h5 class="card-title">${product.title}</h5>
                        <span>⭐⭐⭐⭐☆ ${product.rating}/5</span>
                        <div class="d-flex gap-2">
                            <span class="text-danger fs-5">-${product.discountPercentage}%</span>
                            <span class="fs-5">$${product.price}</span>
                        </div>
                        <a href="./pages/product-details.html?productId=${product.id}" class="btn btn-primary mt-auto rounded-pill">View Details</a>
                    </div>
                </div>
            </div>
            `).join(' ');
        document.querySelector(".products-data").innerHTML = result;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayProducts();