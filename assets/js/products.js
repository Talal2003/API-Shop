const loader = document.querySelector(".loader");
let sortBy = 'title'
let sortOrder = 'asc';

const getProducts = async(page) => {
    try {
        loader.classList.remove('d-none');
        const skip = (page - 1)*8
        const response = await axios.get(`https://dummyjson.com/products?limit=8&skip=${skip}`);
        if(response.status == 200)
            return response;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}

const displayProducts = async(page = 1) => {
    try {
        loader.classList.remove('d-none');
        const response = await getProducts(page);
        let products = response.data.products;
        products = sortProducts(products, sortBy, sortOrder);
        const numPages = Math.ceil(response.data.total / 8);

        const result = products.map(product=>`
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
                        <a href="./../pages/product-details.html?productId=${product.id}" class="btn btn-primary rounded-pill mt-auto">View Details</a>
                    </div>
                </div>
            </div>
            `).join(' ');
        document.querySelector(".products-data").innerHTML = result;

        let paginationLink = ``;
        if(page > 1) {
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displayProducts(${page - 1})">Previous</button></li>`;
        } else {
            paginationLink += `<li class="page-item"><button class="page-link" disabled>Previous</button></li>`;
        }
        for (let i = 1; i <= numPages; i++) {
            if (i==1 || i == numPages || (i > page - 3 && i < page + 3)) {
                paginationLink += `<li class="page-item"><button class="page-link ${i==page?"active":''}" onclick="displayProducts(${i})">${i}</button></li>`;
            }
        }
        if (page < numPages) {
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displayProducts(${parseInt(page) + 1})">Next</button></li>`;
        } else {
            paginationLink += `<li class="page-item"><button class="page-link" disabled>Next</button></li>`;
        }
        document.querySelector(".pagination").innerHTML = paginationLink;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayProducts();

const sort = ()=> {
    document.querySelectorAll('.sorting .dropdown-menu .dropdown-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const text = e.target.textContent;
            if (['Title', 'Price', 'Rating'].includes(text)) {
                sortBy = text.toLowerCase();
            } else if (['Ascending', 'Descending'].includes(text)) {
                if (text.toLowerCase() == 'ascending') {
                    sortOrder = 'asc';
                } else {
                    sortOrder = 'desc';
                }
            }
            displayProducts();
        });
    });
}
sort();

const sortProducts = (products, sortBy, sortOrder) => {
    return products.sort((firstProduct, secondProduct) => {
        let firstValue = firstProduct[sortBy];
        let secondValue = secondProduct[sortBy];

        if (typeof firstValue == "string") firstValue = firstValue.toLowerCase();
        if (typeof secondValue == "string") secondValue = secondValue.toLowerCase();

        if (sortOrder == "asc") {
            if (firstValue > secondValue) return 1;
            if (firstValue < secondValue) return -1;
            return 0;
        } else {
            if (firstValue < secondValue) return 1;
            if (firstValue > secondValue) return -1;
            return 0;
        }
    });
}