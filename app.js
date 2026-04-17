function MyProducts(name, desc, src, price) {
    this.name = name;
    this.descripton = desc;
    this.src = src;
    this.price = price;
}

var womenclothing = [new MyProducts("Women Dress", "A beautiful women's dress.", "https://plussizewomenfashion.com/wp-content/uploads/2017/12/5.-Fall-wedding-guest-dresses-2018.jpg", 3000),
new MyProducts("Women Abaya", "A beautiful women's abaya.", "https://th.bing.com/th/id/OIP.0o2VakGNKI6TbrJTpVvOvwHaNK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", 3500),
new MyProducts("Women Top", "A stylish women's top.", "https://i.etsystatic.com/22421837/r/il/d74b13/3781117208/il_1080xN.3781117208_8jbr.jpg", 2500),
new MyProducts("Women Pants", "A comfortable women's pants.", "https://oldnavy.gap.com/webcontent/0053/586/569/cn53586569.jpg", 1500)];

var menclothing = [new MyProducts("Men T-Shirt", "A great men's clothing item.", "https://dtfpro.my/wp-content/uploads/2024/06/Heather-Basic-T-Shirt.jpg", 2500),
new MyProducts("Men Hoodie", "A stylish men's hoodie.", "https://i.pinimg.com/736x/39/47/54/3947549a807971822f83037fec42c28c.jpg", 3500),
new MyProducts("Men Jeans", "Comfortable men's jeans.", "https://i5.walmartimages.com/asr/f052c110-f857-4e9d-bc9c-68c8ddf144be.a7748c3dd3a260bcd82e264f95507047.jpeg", 2000),
new MyProducts("Men Polo Shirt", "A classic men's polo shirt.", "https://i.pinimg.com/originals/e0/1d/9a/e01d9a65114629c1b168269b431a71d2.jpg", 1500)];

var kidsclothing = [new MyProducts("Kids Dress", "A cute kids' dress.", "https://staranddaisy.in/wp-content/uploads/2022/04/4660allsd.jpg", 3500),
new MyProducts("Kids T-Shirt", "A fun kids' t-shirt.", "https://tse3.mm.bing.net/th/id/OIP.E8hxphMEQ0NtvrLaSt9hDAHaHa?w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3", 1000),
new MyProducts("Kids Shorts", "Comfortable kids' shorts.", "https://tse1.mm.bing.net/th/id/OIP.4yYvgWwwBLR5BKqs3qeNrwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", 2000),
new MyProducts("Kids Hoodie", "A cozy kids' hoodie.", "https://www.personalisedandprinted.com/wp-content/uploads/2023/09/575B-SKY-MODEL-1-HERO.jpg", 2500)];

var accessories = [new MyProducts("Watch", "A stylish watch.", "https://www.realmenrealstyle.com/wp-content/uploads/2023/08/Watch-Details.jpg", 2000),
new MyProducts("Sunglasses", "Trendy sunglasses.", "https://i.pinimg.com/736x/e7/5a/ee/e75aeef015594ad2777a6940ed3459c9.jpg", 2500),
new MyProducts("Handbag", "A fashionable handbag.", "https://i.ebayimg.com/images/g/Ys8AAOSwnGlf3vRC/s-l960.jpg", 3000),
new MyProducts("Belt", "A classic belt.", "https://i5.walmartimages.com/asr/a3078277-5e91-4bd2-8ea4-f89105b63fa5_2.198f40852dd94613a8bf87fd274ce073.jpeg", 1500)];

var footwear = [new MyProducts("Sneakers", "Comfortable sneakers.", "https://www.apetogentleman.com/wp-content/uploads/2024/03/BestNikeSneakerModelMain2.jpg", 4000),
new MyProducts("Boots", "Stylish boots.", "https://www.realmenrealstyle.com/wp-content/uploads/2019/11/5-Rules-To-Wear-and-ROCK-Mens-Boots.jpg", 3500),
new MyProducts("Sandals", "Perfect sandals for summer.", "https://www.craftysandals.com/wp-content/uploads/2017/09/Flat-Black-Strappy-Sandals.jpg", 2500),
new MyProducts("Heels", " heels for special occasions.", "https://tse4.mm.bing.net/th/id/OIP.UDn024dW2W8sTwJTFAt5ggHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", 3000)];

var bags = [new MyProducts("Backpack", "A practical backpack.", "https://tse4.mm.bing.net/th/id/OIP.0Bq4D0D3gV-1xXRB5rkkrwHaI0?rs=1&pid=ImgDetMain&o=7&rm=3", 4000),
new MyProducts("Tote Bag", "A spacious tote bag.", "https://i.pinimg.com/originals/06/2a/84/062a843dc0a1244bd897a5dfb11f42fd.jpg", 3000),
new MyProducts("Clutch", "A chic clutch for evenings out.", "https://tse3.mm.bing.net/th/id/OIP.r3vqN_0JR6KNQIR_TMhTkwHaHa?w=736&h=736&rs=1&pid=ImgDetMain&o=7&rm=3", 2000),
new MyProducts("Duffel Bag", "A versatile duffel bag for travel.", "https://m.media-amazon.com/images/I/71sVvqZPGoL._AC_SL1500_.jpg", 5000)];
var jewelry = [new MyProducts("Necklace", "A beautiful necklace.", "https://i.pinimg.com/originals/7b/d6/d1/7bd6d1b05e89b0966dc7ab618e2cc195.jpg", 7000),
new MyProducts("Earrings", "Elegant earrings.", "https://images.meesho.com/images/products/256176678/lje5n_512.jpg", 4000),
new MyProducts("Bracelet", "A stylish bracelet.", "https://i.pinimg.com/736x/83/39/2f/83392f857623c0a43dfd3562afc502bd.jpg", 3000),
new MyProducts("Ring", "A stunning ring for any occasion.", "https://threadcurve.com/wp-content/uploads/2021/03/types-of-rings-Mar192021-12-min-728x728.jpg", 5000)];

MyProducts.prototype.product = function () {
    return `<div class="col-md-3">
        <div class="card p-2">
          <img src="${this.src}" class="card-img-top">
          <div class="card-body text-center">
            <h5>${this.name}</h5>
            <p class="card-text text-muted small">${this.descripton}</p>
            <p>PKR ${this.price}</p>
            <button class="btn btn-success btn-sm"
              onclick="addToCart('${this.name}', ${this.price})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;

}
var productList = document.getElementById("product-list");
var allCategories = {
    women: womenclothing,
    men: menclothing,
    kids: kidsclothing,
    accessories: accessories,
    footwear: footwear,
    bags: bags,
    jewelry: jewelry
};
function filterProducts(categoryName) {
    var productList = document.getElementById("product-list");
    productList.innerHTML = "";
    var category = allCategories[categoryName];
    for (var productItem of category) {
        productList.innerHTML += productItem.product();
        console.log(category);

    }
}
function showAllProducts() {
    var productList = document.getElementById("product-list");
    productList.innerHTML = "";

    for (var productItem of womenclothing) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of menclothing) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of kidsclothing) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of accessories) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of footwear) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of bags) {
        productList.innerHTML += productItem.product();
    }
    for (var productItem of jewelry) {
        productList.innerHTML += productItem.product();
    }
} showAllProducts();
function addToCart(name, price) {
    Swal.fire({
        title: "Added to Cart 🛒",
        text: name + " | PKR " + price,
        icon: "success",
        showConfirmButton: false,
        timer: 1500
    });
}
