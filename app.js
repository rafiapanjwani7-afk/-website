function AllProducts(a,b,c,d){
    this.name = a;
    this.desc = b;
    this.img = c;
    this.price = d;

}
allProducts.prototype.product = function(){
    return `<div class="col-md-3">
        <div class="card p-2">
          <img src="${this.src}" class="card-img-top">
          <div class="card-body text-center">
            <h5>${this.name}</h5>
            <p class="card-text text-muted small">${this.description}</p>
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
var womenclothing = [new allproducts("Women Dress", 3000, "https://plussizewomenfashion.com/wp-content/uploads/2017/12/5.-Fall-wedding-guest-dresses-2018.jpg", "A beautiful women's dress."),
                     new allproducts("Women Abaya", 3500, "women-abaya.jpg", "A beautiful women's abaya."),
                     new allproducts("Women Top", 2500, "women-top.jpg", "A stylish women's top."),
                     new allproducts("Women Pants", 1500, "women-pants.jpg", "A comfortable women's pants.")];

var menclothing = [new allproducts("Men T-Shirt", 2500, "https://dtfpro.my/wp-content/uploads/2024/06/Heather-Basic-T-Shirt.jpg", "A great men's clothing item."),
                    new allproducts("Men Hoodie", 3500, "men-hoodie.jpg", "A stylish men's hoodie."),
                    new allproducts("Men Jeans", 2000, "men-jeans.jpg", "Comfortable men's jeans."),
                    new allproducts("Men Polo Shirt", 1500, "men-polo.jpg", "A classic men's polo shirt.")];

var kidsclothing = [new allproducts("Kids Dress", 3500, "https://staranddaisy.in/wp-content/uploads/2022/04/4660allsd.jpg", "A cute kids' dress."),
                    new allproducts("Kids T-Shirt", 1000, "kids-tshirt.jpg", "A fun kids' t-shirt."),
                    new allproducts("Kids Shorts", 2000, "kids-shorts.jpg", "Comfortable kids' shorts."),
                    new allproducts("Kids Hoodie", 2500, "kids-hoodie.jpg", "A cozy kids' hoodie.")];

 var accessories = [new allproducts("Watch", 2000, "https://www.realmenrealstyle.com/wp-content/uploads/2023/08/Watch-Details.jpg", "A stylish watch."),
                    new allproducts("Sunglasses", 2500, "https://i.pinimg.com/736x/e7/5a/ee/e75aeef015594ad2777a6940ed3459c9.jpg", "Trendy sunglasses."),
                    new allproducts("Handbag", 3000, "https://i.ebayimg.com/images/g/Ys8AAOSwnGlf3vRC/s-l960.jpg", "A fashionable handbag."),
                    new allproducts("Belt", 1500, "https://i5.walmartimages.com/asr/a3078277-5e91-4bd2-8ea4-f89105b63fa5_2.198f40852dd94613a8bf87fd274ce073.jpeg", "A classic belt.")];

 var shoes = [new allproducts("Sneakers", 4000, "https://www.apetogentleman.com/wp-content/uploads/2024/03/BestNikeSneakerModelMain2.jpg", "Comfortable sneakers."),
              new allproducts("Boots", 3500, "boots.jpg", "Stylish boots."),
              new allproducts("Sandals", 2500, "sandals.jpg", "Perfect sandals for summer."),
              new allproducts("Heels", 3000, "heels.jpg", "Elegant heels for special occasions.")];

 var bags = [new allproducts("Backpack", 4000, "backpack.jpg", "A practical backpack."),
             new allproducts("Tote Bag", 3000, "totebag.jpg", "A spacious tote bag."),
             new allproducts("Clutch", 2000, "clutch.jpg", "A chic clutch for evenings out."),
             new allproducts("Duffel Bag", 5000, "duffel.jpg", "A versatile duffel bag for travel.")];
 var jewelry = [new allproducts("Necklace", 7000, "https://i.pinimg.com/originals/7b/d6/d1/7bd6d1b05e89b0966dc7ab618e2cc195.jpg", "A beautiful necklace."),
                new allproducts("Earrings", 4000, "https://images.meesho.com/images/products/256176678/lje5n_512.jpg", "Elegant earrings."),
                new allproducts("Bracelet", 3000, "https://i.pinimg.com/736x/83/39/2f/83392f857623c0a43dfd3562afc502bd.jpg", "A stylish bracelet."),
                new allproducts("Ring", 5000, "https://threadcurve.com/wp-content/uploads/2021/03/types-of-rings-Mar192021-12-min-728x728.jpg", "A stunning ring for any occasion.")];

var productList =document.getElementById("product-list")
for(var productItem of womenclothing) {
    productList.innerHTML += productItem.product();
}
for(var productItem of menclothing) {
    productList.innerHTML += productItem.product();
}
for (var productItem of kidsclothing) {
    productList.innerHTML+= productItem.product();
}
for(var productItem of accessories){
    productList.innerHTML += productItem.product();
}
for(var productItem of shoes){
    productList.innerHTML += productItem.product();
}
for(var productItem of bags){
    productList.innerHTML += productItem.product();
}
for(var productItem of jewelry){
    productList.innerHTML += productItem.product();
}
function filterProducts(category) {
  var productList = document.getElementById("product-list");
  productList.innerHTML = "";
for(item of category){
    productList.innerHTML += productItem.product();
}

}
 function showAllProducts() {
  var productList = document.getElementById("product-list");
  productList.innerHTML = "";

  for(var productItem of womenclothing) {
    productList.innerHTML += productItem.product();
}
for(var productItem of menclothing) {
    productList.innerHTML += productItem.product();
}
for (var productItem of kidsclothing) {
    productList.innerHTML+= productItem.product();
}
for(var productItem of accessories){
    productList.innerHTML += productItem.product();
}
for(var productItem of shoes){
    productList.innerHTML += productItem.product();
}
for(var productItem of bags){
    productList.innerHTML += productItem.product();
}
for(var productItem of jewelry){
    productList.innerHTML += productItem.product();
}
}
showAllProducts();
 function addToCart(name, price) {
  alert(name + " added to cart | PKR " + price);
}
