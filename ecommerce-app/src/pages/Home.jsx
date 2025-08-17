import React from "react";
import ProductCard from "../components/ProductCard";

// Import local images
import laptopImg from "../assets/laptop.jpeg";
import phoneImg from "../assets/smartphone.jpeg";
import headphonesImg from "../assets/Headphones.jpeg";
import booksImg from "../assets/Books.jpeg";
import jewellaryImg from "../assets/jewellary.jpeg";
import PerfumesImg from "../assets/Perfumes.jpeg";
import cosmeticsImg from "../assets/cosmetics.jpeg";
import handbagsImg from "../assets/handbags.jpeg";
import clothsImg from "../assets/cloths.jpeg";
import  watchImg from "../assets/watch.jpeg";
import bracletImg from "../assets/braclets.jpeg";
import spectsImg from "../assets/spects.jpeg";

export default function Home() {
  const products = [
    { id: 1, name: "Laptop", price: 50000, img: laptopImg },
    { id: 2, name: "Smartphone", price: 20000, img: phoneImg },
    { id: 3, name: "Headphones", price: 2000, img: headphonesImg },
    { id: 4, name: "Books", price: 1500, img: booksImg},
    { id: 5, name: "Jewellary", price:100000, img:jewellaryImg},
    { id: 6, name: "perfumes", price:150000, img: PerfumesImg},
    { id: 7, name: "cosmetics", price:250000, img:cosmeticsImg},
    { id: 8, name: "Handbangs for women", price:100000, img:handbagsImg},
    { id: 9, name: "Cloths", price:350, img:clothsImg},
    { id: 10, name: "Watch for men", price:23000, img:watchImg},
    { id: 11, name: "Braclet for women & men", price:1500, img:bracletImg},
    { id: 12, name: "Spects", price:1000, img:spectsImg}

  ];

  return (
    <div>
      <h1>Products</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
