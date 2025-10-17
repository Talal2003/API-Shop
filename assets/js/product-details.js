const loader = document.querySelector(".loader");
const getDetails = async()=> {
    try {
        loader.classList.remove('d-none');
        const params = new URLSearchParams(window.location.search);
        const productId = params.get("productId");
        const respone = await axios.get(`https://dummyjson.com/products/${productId}`);
        return respone;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}

const displayDetails = async()=> {
    try {
        loader.classList.remove('d-none');
        const respone = await getDetails();
        document.querySelector(".product-thumbnail").src = respone.data.thumbnail
        document.querySelector(".product-title").textContent = respone.data.title;
        document.querySelector(".product-description").textContent = respone.data.description;
        document.querySelector(".product-rating").textContent = respone.data.rating;
        document.querySelector(".product-discountPercentage").textContent = respone.data.discountPercentage;
        document.querySelector(".product-price").textContent = respone.data.price;
        document.querySelector(".product-category").textContent = respone.data.category;
        document.querySelector(".product-tags").textContent = respone.data.tags;
        document.querySelector(".product-stock").textContent = respone.data.stock;
        document.querySelector(".product-brand").textContent = respone.data.brand;
        document.querySelector(".product-sku").textContent = respone.data.sku;
        document.querySelector(".product-weight").textContent = respone.data.weight;
        document.querySelector(".product-width").textContent = respone.data.dimensions.width;
        document.querySelector(".product-height").textContent = respone.data.dimensions.height;
        document.querySelector(".product-depth").textContent = respone.data.dimensions.depth;
        document.querySelector(".product-warrantyInformation").textContent = respone.data.warrantyInformation;
        document.querySelector(".product-shippingInformation").textContent = respone.data.shippingInformation;
        document.querySelector(".product-availabilityStatus").textContent = respone.data.availabilityStatus;
        document.querySelector(".product-returnPolicy").textContent = respone.data.returnPolicy;
        document.querySelector(".product-minimumOrderQuantity").textContent = respone.data.minimumOrderQuantity;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayDetails();

const displayImages = async()=> {
    try {
        const response = await getDetails();
        const result = response.data.images.map(image=>`
            <img src="${image}" class="secondary-image img-thumbnail" style="width: 150px; cursor: pointer;">
        `).join(' ');
        document.querySelector(".product-images").innerHTML = result;
        const primaryImage = document.querySelector(".product-thumbnail");
        const secondaryImage = document.querySelectorAll(".secondary-image");
        secondaryImage.forEach(image => {
            image.addEventListener("click", ()=> {
                primaryImage.src = image.src;
            })
        })
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayImages();

const displayReviews = async()=> {
    try {
        loader.classList.remove('d-none');
        const response = await getDetails();
        const result = response.data.reviews.map(review=>`
            <tr>
                <td>${review.reviewerName}</td>
                <td>${review.rating}/5</td>
                <td>${review.comment}</td>
                <td>${review.date}</td>
            </tr>
            `).join(' ');
        document.querySelector(".reviews-data").innerHTML = result;
    }catch(err) {
        document.querySelector(".error-msg").textContent = err;
    }finally {
        loader.classList.add('d-none');
    }
}
displayReviews();