import appleImage from '../assets/products/apple.png';
import bananaImage from '../assets/products/banana.png';
import blueberryImage from '../assets/products/blueberry.png';
import grapeImage from '../assets/products/grape.png';
import mangoImage from '../assets/products/mango.png';
import pearImage from '../assets/products/pear.png';
import pineappleImage from '../assets/products/pineapple.png';
import plumImage from '../assets/products/plum.png';
import strawberryImage from '../assets/products/strawberry.png';
import GoodsCard from '../components/GoodsCard';

const products = [
  { id: 1, image: appleImage, name: 'Apple', price: 25 },
  { id: 2, image: strawberryImage, name: 'Strawberry', price: 20 },
  { id: 3, image: blueberryImage, name: 'Blueberry', price: 30 },
  { id: 4, image: mangoImage, name: 'Mango', price: 40 },
  { id: 5, image: pearImage, name: 'Pear', price: 35 },
  { id: 6, image: plumImage, name: 'Plum', price: 30 },
  { id: 7, image: grapeImage, name: 'Grape', price: 45 },
  { id: 8, image: pineappleImage, name: 'Pineapple', price: 60 },
  { id: 9, image: bananaImage, name: 'Banana', price: 25 },
];

function Gallery() {
  return (
    <div className="gallery">
      {products.map((p) => (
        <GoodsCard key={p.id} image={p.image} name={p.name} price={p.price} />
      ))}
    </div>
  );
}

export default Gallery;
