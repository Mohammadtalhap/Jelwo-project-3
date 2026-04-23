// Dataaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
const products = [
    {
        id: "ring1",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-6.jpg?v=1742442751&width=352",
        title: "Simple pearl earrings",
        category: "earrings",
        variantsId: "pearl-earrings-variants",
        quantityId: "pearl-earrings-quantity",
        offer: 25,
        price: 15,
        oldPrice: 20,
        variants: ["Gold", "Brown", "Silver"]
    },
    {
        id: "ring2",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-56.jpg?v=1742442751&width=352",
        title: "Chic diamond ring",
        category: "rings",
        variantsId: "chic-diamond-ring-variants",
        quantityId: "chic-diamond-ring-quantity",
        offer: 45,
        price: 22,
        oldPrice: 40,
        variants: ["28", "29", "30"]
    },
    {
        id: "ring3",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-51.jpg?v=1742442751&width=352",
        title: "Gemstone jhumkas",
        category: "jhumkhas",
        variantsId: "gemstone-jhumkas-variants",
        quantityId: "gemstone-jhumkas-quantity",
        offer: 64,
        price: 18,
        oldPrice: 50,
        variants: ["Gold", "Yellow", "Brown"]
    },
    {
        id: "ring4",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-46.jpg?v=1742442751&width=352",
        title: "Drop gold earrings",
        category: "earrings",
        variantsId: "drop-gold-earrings-variants",
        quantityId: "drop-gold-earrings-quantity",
        offer: 68,
        price: 14,
        oldPrice: 44,
        variants: ["Gold", "Orange", "Brown"]
    },
    {
        id: "ring5",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-42.jpg?v=1742442751&width=352",
        title: "Gemstone chain bracelet",
        category: "bracelets",
        variantsId: "gemstone-chain-bracelet-variants",
        quantityId: "gemstone-chain-bracelet-quantity",
        offer: 56,
        price: 17,
        oldPrice: 39,
        variants: ["6", "6.5", "7", "7.5"]
    },
    {
        id: "ring6",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-36.jpg?v=1742442751&width=352",
        title: "Cluster diamond ring",
        category: "rings",
        variantsId: "cluster-diamond-ring-variants",
        quantityId: "cluster-diamond-ring-quantity",
        offer: null,
        price: 12,
        oldPrice: null,
        variants: ["20", "21", "22"]
    },
    {
        id: "ring7",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-31.jpg?v=1742442751&width=352",
        title: "Flora diamond bangle",
        category: "bangles",
        variantsId: "flora-diamond-bangle-variants",
        quantityId: "flora-diamond-bangle-quantity",
        offer: null,
        price: 28,
        oldPrice: null,
        variants: ["2-12", "2-14", "2-16"]
    },
    {
        id: "ring8",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-26.jpg?v=1742442751&width=352",
        title: "Glitter diamond ring",
        category: "rings",
        variantsId: "glitter-diamond-ring-variants",
        quantityId: "glitter-diamond-ring-quantity",
        offer: null,
        price: 10,
        oldPrice: null,
        variants: ["28", "29", "30"]
    },
    {
        id: "ring9",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-2.jpg?v=1742442751&width=352",
        title: "Cluster diamond ring",
        category: "rings",
        variantsId: "cluster-diamond-ring-variants",
        quantityId: "cluster-diamond-ring-quantity",
        offer: 64,
        price: 18,
        oldPrice: 50,
        variants: ["Gold", "Yellow", "Brown"]
    },
    {
        id: "ring10",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-21.jpg?v=1742442751&width=352",
        title: "Gold nose pin",
        category: "nose-pins",
        variantsId: "gold-nose-pin-variants",
        quantityId: "gold-nose-pin-quantity",
        offer: 13,
        price: 26,
        oldPrice: 30,
        variants: ["20", "21", "22"]
    },
    {
        id: "ring11",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-16.jpg?v=1742442751&width=352",
        title: "Blossom diamond bangle",
        category: "bangles",
        variantsId: "blossom-diamond-bangle-variants",
        quantityId: "blossom-diamond-bangle-quantity",
        offer: null,
        price: 12,
        oldPrice: null,
        variants: ["Gold", "Beige", "Brown"]
    },
    {
        id: "ring12",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-product-11.jpg?v=1742442751&width=352",
        title: "Framed gold pendant",
        category: "pendants",
        variantsId: "framed-gold-pendant-variants",
        quantityId: "framed-gold-pendant-quantity",
        offer: 20,
        price: 28,
        oldPrice: 35,
        variants: ["2-12", "2-14", "2-16"]
    },
    {
        id: "ring13",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-pro-52.jpg?v=1741668863&width=533",
        title: "Flower jhumkha",
        category: "jhumkhas",
        variantsId: "flower-jhumkha-variants",
        quantityId: "flower-jhumkha-quantity",
        offer: 64,
        price: 18,
        oldPrice: 50,
        variants: ["Gold", "Brown", "Yellow"]
    },
    {
        id: "ring14",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-pro-1.jpg?v=1741601512&width=300",
        title: "Sherbi ring",
        category: "rings",
        variantsId: "sherbi-ring-variants",
        quantityId: "sherbi-ring-quantity",
        offer: 13,
        price: 26,
        oldPrice: 30,
        variants: ["Gold", "Brown", "Yellow"]
    },
    {
        id: "ring15",
        image: "https://jelwo.myshopify.com/cdn/shop/files/jewelry-pro-11.jpg?v=1741605562&width=300",
        title: "Flower pendant",
        category: "pendants",
        variantsId: "flower-pendant-variants",
        quantityId: "flower-pendant-quantity",
        offer: null,
        price: 22,
        oldPrice: null,
        variants: ["Gold", "Brown", "Yellow"]
    },
];
const trendingProducts = [
    products[0], products[7], products[9], products[2],
    products[4], products[11], products[6], products[3],
    products[5], products[8], products[1], products[10],
];


const categoryButtons = document.querySelectorAll('.category-btn');
let selectedCategory = "all";
let searchText = "";
let sortValue = "default";

// Update Products Function - For Searching, Filtering and Sorting
function updateProducts() {
    let filteredProducts = [... products];

    // Filtering
    if (selectedCategory !== "all") {
        if (selectedCategory === "bestSellers") {
            filteredProducts = filteredProducts.slice(0, 12);
        } else if (selectedCategory === "trendingProducts") {
            filteredProducts = trendingProducts;
        } else if (selectedCategory === "gold") {
            filteredProducts = filteredProducts.filter(product => {
                return product.variants.map(varient => varient.toLowerCase()).includes("gold");
            });
        } else {
            filteredProducts = filteredProducts.filter(product => {
                return product.category === selectedCategory;
            });
        }
    }

    // Searching
    if (searchText !== "") {
        filteredProducts = filteredProducts.filter(product => {
            return (
                product.title.toLowerCase().includes(searchText.toLowerCase()) || 
                product.category.toLowerCase().includes(searchText.toLowerCase())
            );
        });
    }

    // Sorting
    if(sortValue !== "default") {
        if(sortValue === "low-high"){
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if(sortValue === "high-low"){
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if(sortValue === "a-z"){
            filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
        } else if(sortValue === "z-a"){
            filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
        }
    }

    renderProductCards(filteredProducts);
}

// Filtering Function
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => {
            btn.classList.remove("bg-black", "text-white", "border-black");
        });

        button.classList.add("bg-black", "text-white", "border-black");

        selectedCategory = button.dataset.category;

        updateProducts();
    });
});

// Searching Function
const searchInput = document.querySelector("#searchInput");
searchInput.addEventListener("input", () => {
    searchText = searchInput.value.toLowerCase().trim();
    updateProducts();
});

// Sorting Function
const sortSelect = document.querySelector("#sortSelect");
sortSelect.addEventListener("change", () => {
    sortValue = sortSelect.value;
    updateProducts();
});


// Rendering Fun for Products
const productCards = document.getElementById("productCards");
function renderProductCards(productsArray) {

    if(!productsArray.length){
        productCards.innerHTML = `
            <p class="col-span-full text-center text-lg font-semibold text-gray-500">No Product Found</p>
        `;
    }
    else {
    productCards.innerHTML = productsArray.map(product => `
            <div class="content-wrapper group relative bg-[#f7f7f7]">
    
                <!-- Top Img Box -->
                <div class="card-top-img h-75">
                    <div class="img-wrapper relative h-full w-full">
                        <img class="h-full w-full object-cover"
                        src="${product.image}"
                        alt="${product.title}">
                    
                        <!-- ON HOVER BOX -->
                        <div class="middle-icons absolute inset-0 flex justify-center items-center gap-3 opacity-0 pointer-events-none transition duration-500 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:bg-[#bb9d8a]/80">
    
                            <button onclick="addToWishlist('${product.id}', this)" class="heart-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                            
                            <i class="fa-regular fa-heart"></i>
                            </button>
    
                            <button class="eye-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                                <i class="fa-regular fa-eye"></i>
                            </button>
    
                        </div>
    
                    </div>


                    <!-- Offer Percentage -->
                    ${product.offer != null ? `
                        <div class="offer-perc size-fit absolute top-3 left-3 text-sm font-semibold text-white px-2 py-1 bg-[#3cb371]">
                            ${product.offer}%
                        </div>
                    ` : ""}
                    
    
                    <!-- Timer Box -->
                    <div class="offer-timer absolute top-58 left-5 right-5 items-center flex justify-evenly bg-white opacity-100 transition duration-500 group-hover:translate-y-5 group-hover:opacity-0 group-hover:pointer-events-none">
                        <div class="flex flex-col items-center justify-center">
                            <span class="days text-xl font-bold">00</span>
                            <p class="text-sm uppercase font-semibold text-[#808080]">Day</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
    
                        <div>
                            <span class="hours text-xl font-bold">00</span>
                            <p class="text-sm uppercase font-semibold text-[#808080]">Hrs</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="minutes text-xl font-bold">00</span>
                            <p class="text-sm uppercase font-semibold text-[#808080]">Min</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="seconds text-xl font-bold">00</span>
                            <p class="text-sm uppercase font-semibold text-[#808080]">Sec</p>
                        </div>
                    </div>
    
                </div>
    
                <!-- Bottom Div -->
                <div class="card-bottom-rate flex flex-col gap-1 text-center font-semibold py-6 border-t-1 border-[#e2e2e2] opacity-100 transition duration-300 group-hover:opacity-0 group-hover:pointer-events-none">
                    <h4 class="text-sm uppercase text-[#808080]">Jewelry</h4>
                    <h2 class="">${product.title}</h2>
                    <h2 class="text-[#a77f66]">
                        Rs. ${product.price.toFixed(2)}
                        ${product.oldPrice ? `<span class="text-[#808080] line-through">Rs. ${product.oldPrice.toFixed(2)}</span>` : ""}
                    </h2>
                </div>
    
                <!-- ON HOVER BOX -->
                <div
                    class="card-bottom-addtocart absolute bottom-0 w-full text-center flex flex-col gap-2 opacity-0 pointer-events-none transition duration-300 group-hover:opacity-100 group-hover:pointer-events-auto">
                    <div class="labels flex gap-2 px-8">
                        <select class="w-full flex justify-between border-1 border-[#e2e2e2] p-2"
                            name="color" id="selected-${product.variantsId}">
                            ${product.variants.map(varient => `
                                <option value="${varient.toLowerCase()}">${varient}</option>
                            `).join("")}
                        </select>
    
                        <div class="quantity-selector border-1 border-[#e2e2e2] flex items-center gap-2">
                            <button onclick="decreaseQty('selected-${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">-</button>
                            <span id="selected-${product.quantityId}" class="">1</span>
                            <button onclick="increaseQty('selected-${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">+</button>
                        </div>
    
                    </div>
                    <div class="add-to-cart">
                        <button  class="addToCartBtn uppercase underline underline-offset-3 text-[#a77f66] font-bold cursor-pointer p-3 mb-3" data-id="${product.id}">
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
    `).join("");

    }
}
// 223 - ${wishlist.includes(product.id) ? ` <i class="fa-solid fa-heart"></i> ` : ` <i class="fa-regular fa-heart"></i> `}

window.addEventListener("load", updateProducts());