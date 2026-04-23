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

const videos = [
    {
        id: "vid1",
        poster: "https://jelwo.myshopify.com/cdn/shop/files/preview_images/accac3e666ff4e5c9314443e6438ea3a.thumbnail.0000000000_small.jpg?v=1742561557",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/accac3e666ff4e5c9314443e6438ea3a/accac3e666ff4e5c9314443e6438ea3a.HD-1080p-4.8Mbps-44581059.mp4?v=0",
        image: products[1].image,
        title: products[1].title,
        price: products[1].price,
        productId: products[1].id
    },
    {
        id: "vid2",
        poster: "https://jelwo.myshopify.com/cdn/shop/files/preview_images/72e5b0f02511443c8a62a81b9024ddb9.thumbnail.0000000000_small.jpg?v=1742618635",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/72e5b0f02511443c8a62a81b9024ddb9/72e5b0f02511443c8a62a81b9024ddb9.HD-1080p-3.3Mbps-44622574.mp4?v=0",
        image: products[12].image,
        title: products[12].title,
        price: products[12].price,
        productId: products[12].id
    },
    {
        id: "vid3",
        poster: "//jelwo.myshopify.com/cdn/shop/files/preview_images/7826750f43d941b28a3d57b2fd330864.thumbnail.0000000000_small.jpg?v=1742810004",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/7826750f43d941b28a3d57b2fd330864/7826750f43d941b28a3d57b2fd330864.HD-1080p-2.5Mbps-44713680.mp4?v=0",
        image: products[13].image,
        title: products[13].title,
        price: products[13].price,
        productId: products[13].id
    },
    {
        id: "vid4",
        poster: "//jelwo.myshopify.com/cdn/shop/files/preview_images/916ce2bac08d4c5c94bf6e154631eb8b.thumbnail.0000000000_small.jpg?v=1742809221",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/916ce2bac08d4c5c94bf6e154631eb8b/916ce2bac08d4c5c94bf6e154631eb8b.HD-1080p-7.2Mbps-44713017.mp4?v=0",
        image: products[3].image,
        title: products[3].title,
        price: products[3].price,
        productId: products[3].id
    },
    {
        id: "vid5",
        poster: "//jelwo.myshopify.com/cdn/shop/files/preview_images/d030285c343f4cbbbf4851801cf773e8.thumbnail.0000000000_small.jpg?v=1742809194",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/d030285c343f4cbbbf4851801cf773e8/d030285c343f4cbbbf4851801cf773e8.HD-1080p-7.2Mbps-44713018.mp4?v=0",
        image: products[14].image,
        title: products[14].title,
        price: products[14].price,
        productId: products[14].id
    },
    {
        id: "vid6",
        poster: "//jelwo.myshopify.com/cdn/shop/files/preview_images/ba3a4b4a570f4749a2bf30fd1aa1b96d.thumbnail.0000000000_small.jpg?v=1742618635",
        link: "//jelwo.myshopify.com/cdn/shop/videos/c/vp/ba3a4b4a570f4749a2bf30fd1aa1b96d/ba3a4b4a570f4749a2bf30fd1aa1b96d.HD-1080p-4.8Mbps-44622575.mp4?v=0",
        image: products[13].image,
        title: products[13].title,
        price: products[13].price,
        productId: products[13].id
    },
];

let wishlist = [];
let cart = [];

// State Variables 

let selectedCategory = "all";
let searchText = "";
let sortValue = "default";

//  All Swipers

var swiper = new Swiper('.nav-popular-swiper', {
    slidesPerView: 2,
    spaceBetween: 20,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    speed: 800,
    navigation: {
        nextEl: '.nav-popular-next',
        prevEl: '.nav-popular-prev',
    },
});

var swiper = new Swiper('.landing-swiper', {
    slidesPerView: 1,
    loop: false,
    spaceBetween: 0,
    navigation: {
        nextEl: '.landing-button-next',
        prevEl: '.landing-button-prev',
    },
});

var swiper = new Swiper('.popular-category-swiper', {
    slidesPerView: 1,
    spaceBetween: 15,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    breakpoints: {
        425: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
    speed: 800,
});

var swiper = new Swiper('.offer-cards-swiper', {
    slidesPerView: 1,
    spaceBetween: 15,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    breakpoints: {
        425: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1440: {
            slidesPerView: 4,
            spaceBetween: 30,
        }
    },
    speed: 800,
});

var swiper = new Swiper('.feedback-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        1024: {
            slidesPerView: 2,
            spaceBetween: 80,
        }
    },
    speed: 1000,
});

var swiper = new Swiper('.news-swiper', {
    slidesPerView: 1,
    spaceBetween: 10,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        }
    },
    speed: 1000,
});

var swiper = new Swiper('.reels-swiper', {
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {
        375: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 25,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1440: {
            slidesPerView: 5,
            spaceBetween: 30,
        }
    },
    navigation: {
        nextEl: '.reels-swiper-next',
        prevEl: '.reels-swiper-prev',
    },
});

document.querySelectorAll('.remove-svg svg').forEach(svg => {
    svg.remove();
});


// Header Top Toggle

let lastScrollTop = 0;
const headerTop = document.getElementById('headerTop');
const mainNavbar = document.getElementById('mainNavbar');

window.addEventListener("scroll", function () {
    let currentScroll = window.pageYOffset || this.document.documentElement.scrollTop;

    // Scrolling down
    if (currentScroll > lastScrollTop && currentScroll > 100) {
        // Hide topbar
        headerTop.classList.remove("max-h-[100px]", "opacity-100");
        headerTop.classList.add("max-h-0", "opacity-0");

        // Hide Navbar
        mainNavbar.classList.remove("max-h-[80px]", "opacity-100");
        mainNavbar.classList.add("max-h-0", "opacity-0");
    }
    // Scrolling Up
    else if (currentScroll < lastScrollTop) {
        // Show only topbar
        headerTop.classList.remove("max-h-0", "opacity-0");
        headerTop.classList.add("max-h-[100px]", "opacity-100");

        // Keep navbar hidden
        mainNavbar.classList.remove("max-h-[80px]", "opacity-100");
        mainNavbar.classList.add("max-h-0", "opacity-0");
    }

    // At the very top
    if (currentScroll <= 10) {
        // Show both
        headerTop.classList.remove("max-h-0", "opacity-0");
        headerTop.classList.add("max-h-[100px]", "opacity-100");

        mainNavbar.classList.remove("max-h-0", "opacity-0");
        mainNavbar.classList.add("max-h-[80px]", "opacity-100");
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

});


// Rendering Offer Cards, Trending Products and Reels 

const cardSlider = document.getElementById("offer-cards-slider");

function renderOfferCards() {
    cardSlider.innerHTML = products.slice(0, 12).map(product => `
        <div class= "swiper-slide">
            <div class="content-wrapper group relative bg-[#f7f7f7]">
    
                <!-- Top Img Box -->
                <div class="card-top-img relative h-[220px] sm:h-[260px] md:h-[300px]">
                    <div class="img-wrapper relative h-full w-full">
                        <img class="h-full w-full object-cover"
                        src="${product.image}"
                        alt="${product.title}">
                    
                        <!-- ON HOVER BOX -->
                        <div class="middle-icons absolute inset-0 flex justify-center items-center gap-3 opacity-0 pointer-events-none transition duration-500 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:bg-[#bb9d8a]/80">
    
                            <button onclick="addToWishlist('${product.id}', this)" class="heart-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                            ${wishlist.includes(product.id) ? ` <i class="fa-solid fa-heart"></i> ` :
            ` <i class="fa-regular fa-heart"></i> `}
                            </button>
    
                            <button class="eye-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                                <i class="fa-regular fa-eye"></i>
                            </button>
    
                        </div>
    
                    </div>


                    <!-- Offer Percentage -->
                    ${product.offer != null ? `
                        <div class="offer-perc size-fit absolute top-3 left-3 text-xs md:text-sm font-semibold text-white px-2 py-1 bg-[#3cb371]">
                            ${product.offer}%
                        </div>
                    ` : ""}
                    
    
                    <!-- Timer Box -->
                    <div class="offer-timer absolute bottom-2 left-2 right-2 items-center flex justify-evenly bg-white opacity-100 transition duration-500 group-hover:translate-y-5 group-hover:opacity-0 group-hover:pointer-events-none">
                        <div class="flex flex-col items-center justify-center">
                            <span class="days text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Day</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
    
                        <div>
                            <span class="hours text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Hrs</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="minutes text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Min</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="seconds text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Sec</p>
                        </div>
                    </div>
    
                </div>
    
                <!-- Bottom Div -->
                <div class="card-bottom-rate flex flex-col gap-1 text-center font-semibold py-6 border-t-1 border-[#e2e2e2] opacity-100 transition duration-300 group-hover:opacity-0 group-hover:pointer-events-none">
                    <h4 class="text-xs md:text-sm uppercase text-[#808080]">Jewelry</h4>
                    <h2 class="">${product.title}</h2>
                    <h2 class="text-[#a77f66]">
                        Rs. ${product.price.toFixed(2)}
                        ${product.oldPrice ? `<span class="text-[#808080] line-through">Rs. ${product.oldPrice.toFixed(2)}</span>` : ""}
                    </h2>
                </div>
    
                <!-- ON HOVER BOX -->
                <div
                    class="card-bottom-addtocart md:absolute bottom-0 w-full text-center flex flex-col gap-2 transition duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto">
                    <div class="labels flex gap-2 px-2 md:px-4">
                        <select class="variantSelector w-full flex justify-between border-1 border-[#e2e2e2] p-2"
                            name="color" id="${product.variantsId}">
                            ${product.variants.map(varient => `
                                <option value="${varient.toLowerCase()}">${varient}</option>
                            `).join("")}
                        </select>
    
                        <div class="quantity-selector border-1 border-[#e2e2e2] flex items-center gap-2">
                            <button onclick="decreaseQty('${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">-</button>
                            <span id="${product.quantityId}" class="">1</span>
                            <button onclick="increaseQty('${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">+</button>
                        </div>
    
                    </div>
                    <div class="add-to-cart">
                        <button class="addToCartBtn uppercase underline underline-offset-3 text-[#a77f66] font-bold cursor-pointer py-2 md:py-3 mb-2 md:mb-3" data-id="${product.id}">
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        </div >
    `).join("");
}

const trendingSlider = document.getElementById("trending-products-slider");

function renderTrendingProducts() {
    trendingSlider.innerHTML = trendingProducts.map(product => `
        <div class= "swiper-slide">
            <div class="content-wrapper group relative bg-[#f7f7f7]">
    
                <!-- Top Img Box -->
                <div class="card-top-img relative h-[220px] sm:h-[260px] md:h-[300px]">
                    <div class="img-wrapper relative h-full w-full">
                        <img class="h-full w-full object-cover"
                        src="${product.image}"
                        alt="${product.title}">
                    
                        <!-- ON HOVER BOX -->
                        <div class="middle-icons absolute inset-0 flex justify-center items-center gap-3 opacity-0 pointer-events-none transition duration-500 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:bg-[#bb9d8a]/80">
    
                            <button onclick="addToWishlist('${product.id}', this)" class="heart-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                            ${wishlist.includes(product.id) ? ` <i class="fa-solid fa-heart"></i> ` :
            ` <i class="fa-regular fa-heart"></i> `}
                            </button>
    
                            <button class="eye-wrapper flex justify-center items-center size-10 rounded-full bg-transparent border-1 border-white text-white transition duration-300 -translate-y-5 group-hover:translate-y-0 hover:bg-black hover:border-none">
                                <i class="fa-regular fa-eye"></i>
                            </button>
    
                        </div>
    
                    </div>
                    <!-- Offer Percentage -->
                    ${product.offer != null ? `
                        <div class="offer-perc size-fit absolute top-3 left-3 text-xs md:text-sm font-semibold text-white px-2 py-1 bg-[#3cb371]">
                            ${product.offer}%
                        </div>
                    ` : ""}
                    
    
                    <!-- Timer Box -->
                    <div class="offer-timer absolute bottom-2 left-2 right-2 items-center flex justify-evenly bg-white opacity-100 transition duration-500 group-hover:translate-y-5 group-hover:opacity-0 group-hover:pointer-events-none">
                        <div class="flex flex-col items-center justify-center">
                            <span class="days text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Day</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
    
                        <div>
                            <span class="hours text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Hrs</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="minutes text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Min</p>
                        </div>
                        <div class="h-6 w-[1px] bg-[#e2e2e2]"></div>
                        <div>
                            <span class="seconds text-sm md:text-lg xl:text-xl font-bold">00</span>
                            <p class="text-xs md:text-sm uppercase font-semibold text-[#808080]">Sec</p>
                        </div>
                    </div>
    
                </div>
    
                <!-- Bottom Div -->
                <div class="card-bottom-rate flex flex-col gap-1 text-center font-semibold py-6 border-t-1 border-[#e2e2e2] opacity-100 transition duration-300 group-hover:opacity-0 group-hover:pointer-events-none">
                    <h4 class="text-xs md:text-sm uppercase text-[#808080]">Jewelry</h4>
                    <h2 class="">${product.title}</h2>
                    <h2 class="text-[#a77f66]">
                        Rs. ${product.price.toFixed(2)}
                        ${product.oldPrice ? `<span class="text-[#808080] line-through">Rs. ${product.oldPrice.toFixed(2)}</span>` : ""}
                    </h2>
                </div>
    
                <!-- ON HOVER BOX -->
                <div
                    class="card-bottom-addtocart md:absolute bottom-0 w-full text-center flex flex-col gap-2 transition duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto">
                    <div class="labels flex gap-2 px-2 md:px-4">
                        <select class="variantSelector w-full flex justify-between border-1 border-[#e2e2e2] p-2"
                            name="color" id="trending-${product.variantsId}">
                            ${product.variants.map(varient => `
                                <option value="${varient.toLowerCase()}">${varient}</option>
                            `).join("")}
                        </select>
    
                        <div class="quantity-selector border-1 border-[#e2e2e2] flex items-center gap-2">
                            <button onclick="decreaseQty('trending-${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">-</button>
                            <span id="trending-${product.quantityId}" class="">1</span>
                            <button onclick="increaseQty('trending-${product.quantityId}')"
                                class="px-2 py-1 cursor-pointer">+</button>
                        </div>
    
                    </div>
                    <div class="add-to-cart">
                        <button class="addToCartBtn uppercase underline underline-offset-3 text-[#a77f66] font-bold cursor-pointer py-2 md:py-3 mb-2 md:mb-3" data-id="${product.id}">
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        </div >
    `).join("");
}

const reelsSlider = document.getElementById("reels-slider");

function renderReels() {
    reelsSlider.innerHTML = videos.map(video => `
        <div class="swiper-slide">
            <div class="reels-content relative overflow-hidden rounded-xl h-[400px] md:h-[400px] lg:h-[450px]">
                <video class="h-full w-full object-cover" playsinline autoplay muted loop preload="metadata"
                    poster="${video.poster}">
                    <source src="${video.link}" type="video/mp4">
                </video>
                <div class="dark-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 via-30% to-transparent to-50%">
                </div>
                <div class="absolute bottom-0 left-0 w-full">
                    <div class="reel-details flex gap-3 p-3 md:p-4">
                        <img class="w-16 md:w-20 aspect-[3/4] object-cover rounded-md cursor-pointer"
                            src="${video.image}"
                            alt="${video.title}">
                        <div class="item-details flex flex-col justify-center gap-1">
                            <h5 class="text-white text-sm md:text-base font-medium line-clamp-2"> ${video.title} </h5>
                            <h6 class="text-white text-sm md:text-base font-medium">Rs. ${video.price.toFixed(2)}</h6>
                        </div>
                    </div>
                    <button class="addToCartBtn mx-3 mb-3 md:mx-4 md:mb-4 uppercase font-semibold text-white px-4 py-2 md:px-6 md:py-2 bg-[#a77f66] rounded-full transition duration-500 hover:bg-black cursor-pointer" data-id="${video.productId}">Add To Cart</button>
                </div>
            </div>
        </div>
    `).join("");
}


// Offer Timer

const offerEnd = new Date("March 27, 2030 23:59:59").getTime();
const timer = setInterval(function () {

    const now = new Date().getTime();
    const distance = offerEnd - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementsByClassName("days");
    const hoursEl = document.getElementsByClassName("hours");
    const minutesEl = document.getElementsByClassName("minutes");
    const secondsEl = document.getElementsByClassName("seconds");

    for (let i = 0; i < daysEl.length; i++) {
        daysEl[i].innerHTML = days;
        hoursEl[i].innerHTML = hours;
        minutesEl[i].innerHTML = mins;
        secondsEl[i].innerHTML = secs;
    }

}, 1000);



// Wishlist and Cart General Functions

window.addEventListener("load", () => {
    loadWishlist();
    loadCart();
    if (document.getElementById("offer-cards-slider")) {
        renderOfferCards();
    }
    if (document.getElementById("trending-products-slider")) {
        renderTrendingProducts();
    }
    if (document.getElementById("reels-slider")) {
        renderReels();
    }
    updateWishlistCount();
    updateCartCount();
    setupAddToCartButtons();
});

function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function loadWishlist() {
    const data = localStorage.getItem("wishlist");
    if (data) {
        wishlist = JSON.parse(data);
    }
}
function loadCart() {
    const data = localStorage.getItem("cart");
    if (data) {
        cart = JSON.parse(data);
    }
}
function updateWishlistCount() {
    const wishlistCount = document.getElementById("wishlistCount");
    if (wishlistCount) {
        wishlistCount.innerHTML = wishlist.length;
    }
}
function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        cartCount.innerHTML = cart.length;
    }
}


// Add To Wish List Function
function addToWishlist(id, btn) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        btn.innerHTML = ` <i class="fa-regular fa-heart"></i> `;
    } else {
        wishlist.push(id);
        btn.innerHTML = ` <i class="fa-solid fa-heart"></i> `;
    }
    saveWishlist();
    updateWishlistCount();
}


// Increase and Decrease Quantity Functions
function decreaseQty(productId) {
    let quantity = Number(document.getElementById(productId).innerText);

    if (quantity > 1) {
        quantity--;
        document.getElementById(productId).innerText = quantity;
    }
}
function increaseQty(productId) {
    let quantity = Number(document.getElementById(productId).innerText);

    quantity++;
    document.getElementById(productId).innerText = quantity;
}

// Add To Cart
function setupAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.addToCartBtn');
    addToCartButtons.forEach(button => {
        button.addEventListener("click", () => {
            const productId = button.dataset.id;
            addToCart(productId);
        });
    });
}

// Add To Cart Function
function addToCart(productId) {
    const clickedProduct = products.find(product => product.id === productId);

    const existingCartItem = cart.find(item => item.id === productId);
    if (existingCartItem) {
        existingCartItem.CartQuantity = existingCartItem.CartQuantity + 1;
    } else {
        cart.push({
            ...clickedProduct,
            CartQuantity: 1
        });
    }
    saveCart();
    updateCartCount();
}

// Cart Sidebar UI
const cartBtn = document.querySelector('#cartBtn');
const closeCartBtn = document.querySelector('#closeCartBtn');
const cartSidebar = document.querySelector('#cartSidebar');
const cartOverlay = document.querySelector('#cartOverlay');
const cartItemsContainer = document.querySelector('#cartItemsContainer');
const cartSubtotal = document.querySelector('#cartSubtotal');

function openCartSidebar() {
    cartSidebar.classList.remove('translate-x-full');
    cartOverlay.classList.remove('opacity-0', 'invisible');

    document.body.classList.add('overflow-hidden');
}

function closeCartSidebar() {
    cartSidebar.classList.add('translate-x-full');
    cartOverlay.classList.add('opacity-0', 'invisible');

    document.body.classList.remove('overflow-hidden');
}

if (cartBtn && closeCartBtn && cartSidebar && cartOverlay && cartItemsContainer && cartSubtotal) {
    cartBtn.addEventListener('click', () => {
        openCartSidebar();
        renderCartItems();
    });

    closeCartBtn.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
}

function renderCartItems() {
    if (!cart.length) {
        cartItemsContainer.innerHTML = `
            <p class="col-span-full text-center text-lg font-semibold text-gray-500">No Product Found</p>
        `;
        cartSubtotal.textContent = "Rs. 0";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="flex gap-5 py-5 border-b-2 border-[#f7f7f7]">
            <div class="w-30 h-36 bg-[#f7f7f7] rounded-md overflow-hidden shrink-0">
                <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
            </div>

            <div class="flex-1">
                <h3 class="font-medium text-md capitalize">${item.title}</h3>
                <p class="mt-2 font-semibold text-[#a77f66]">Rs. ${item.price.toFixed(2)} <span class="text-[#808080] line-through">Rs. ${item.oldPrice ? item.oldPrice.toFixed(2) : item.price.toFixed(2)}</span></p>
                <p class="text-gray-500 mt-1"><span class="text-lg font-semibold text-black">Variant :</span> ${item.variants[0]}</p>
                
                <div class="flex gap-5">
                    <div class="quantity-selector mt-5 max-w-fit border-1 border-[#e2e2e2] flex items-center gap-2">
                        <button onclick=""
                            class="px-2 py-1 cursor-pointer">-</button>
                        <span id="${item.quantityId}" class="">${item.CartQuantity}</span>
                        <button onclick=""
                            class="px-2 py-1 cursor-pointer">+</button>
                    </div>

                    <button onclick="removeFromCart('${item.id}')" class="mt-5 text-sm text-[#a77f66] cursor-pointer">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    updateCartSubtotal();
}

function updateCartSubtotal() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.CartQuantity;
    });

    cartSubtotal.textContent = `Rs. ${subtotal.toFixed(2)}`;
}

// Remove from cart 
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

// Shop-specific code
if (document.getElementById('productCards')) {
    const categoryButtons = document.querySelectorAll('.category-btn');

    // Update Products Function - For Searching, Filtering and Sorting
    function updateProducts() {
        let filteredProducts = [...products];

        // Filtering
        if (selectedCategory !== "all") {
            if (selectedCategory === "bestSellers") {
                filteredProducts = filteredProducts.slice(0, 12);
            } else if (selectedCategory === "trendingProducts") {
                filteredProducts = trendingProducts;
            } else if (selectedCategory === "gold") {
                filteredProducts = filteredProducts.filter(product => {
                    return product.variants.map(variant => variant.toLowerCase()).includes("gold");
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
                    product.title.toLowerCase().includes(searchText) ||
                    product.category.toLowerCase().includes(searchText)
                );
            });
        }

        // Sorting
        if (sortValue !== "default") {
            if (sortValue === "low-high") {
                filteredProducts.sort((a, b) => a.price - b.price);
            } else if (sortValue === "high-low") {
                filteredProducts.sort((a, b) => b.price - a.price);
            } else if (sortValue === "a-z") {
                filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
            } else if (sortValue === "z-a") {
                filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
            }
        }

        renderProductCards(filteredProducts);
    }

    // Category Btn Change Function
    function updateActiveCategoryBtn() {

        categoryButtons.forEach(btn => {
            btn.classList.remove("bg-black", "text-white", "border-black");
        });

        if (selectedCategory === "all" && searchText === "" && sortValue === "default") {
            document.querySelector('#clearFiltersBtn').classList.add("hidden");
        } else {
            document.querySelector('#clearFiltersBtn').classList.remove("hidden");
        }

        document.querySelector(`[data-category="${selectedCategory}"]`).classList.add("bg-black", "text-white", "border-black");
    }

    // Filtering Logic
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;
            updateActiveCategoryBtn();
            updateProducts();
        });
    });

    // Searching Logic
    const searchInput = document.querySelector("#searchInput");
    searchInput.addEventListener("input", () => {
        searchText = searchInput.value.toLowerCase().trim();
        updateProducts();
    });

    // Sorting Logic
    const sortSelect = document.querySelector("#sortSelect");
    sortSelect.addEventListener("change", () => {
        sortValue = sortSelect.value;
        updateProducts();
    });

    // Clear Filters Logic
    const clearFiltersBtn = document.querySelector("#clearFiltersBtn");
    clearFiltersBtn.addEventListener("click", () => {

        // Reset State Variables
        selectedCategory = "all";
        searchText = "";
        sortValue = "default";

        // update UI
        searchInput.value = "";
        sortSelect.value = "default";
        categoryButtons.forEach(btn => {
            btn.classList.remove("bg-black", "text-white", "border-black");
        });
        document.querySelector('[data-category="all"]').classList.add("bg-black", "text-white", "border-black");

        updateProducts();
    });


    // Rendering Fun for Products
    const productCards = document.getElementById("productCards");
    function renderProductCards(productsArray) {
        if (!productsArray.length) {
            productCards.innerHTML = `
                <p class="col-span-full text-center text-lg font-semibold text-gray-500">No Product Found</p>
            `;
        } else {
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
                                    <i class="${wishlist.includes(product.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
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
                    <div class="card-bottom-addtocart absolute bottom-0 w-full text-center flex flex-col gap-2 opacity-0 pointer-events-none transition duration-300 group-hover:opacity-100 group-hover:pointer-events-auto">
                        <div class="labels flex gap-2 px-8">
                            <select class="variantSelector w-full flex justify-between border-1 border-[#e2e2e2] p-2"
                                name="color" id="selected-${product.variantsId}">
                                ${product.variants.map(variant => `
                                    <option value="${variant.toLowerCase()}">${variant}</option>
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
                            <button class="addToCartBtn uppercase underline underline-offset-3 text-[#a77f66] font-bold cursor-pointer p-3 mb-3" data-id="${product.id}">
                                Add To Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join("");
        }
        setupAddToCartButtons();
    }

    window.addEventListener("load", updateProducts);
}
