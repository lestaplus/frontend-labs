import Image from './Image';

function GoodsCard({ image, name, price }) {
  return (
    <div className="product">
      <Image src={image} className="product-img" alt={name} width="200" />
      <span className="product-name">{name}</span>
      <p className="product-price">
        <b>Cost: </b>
        {!Number.isFinite(price) ? (
          <span>(not specified)</span>
        ) : (
          <span>{price} grn</span>
        )}
      </p>
    </div>
  );
}

export default GoodsCard;
