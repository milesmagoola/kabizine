"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";

export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<typeof product | null>(null);

  useEffect(() => {
    client.findProductById(productId).then(setProduct);
  }, [productId]);

  if (!product) return <p>Loading...!</p>;
  return (
    <div id="kz-product">
      <h1 className="kz-big-title">{product.title}</h1>
      {product.image && (
        <img
          src={product.image}
          alt={product.title}
          style={{ maxWidth: 300 }}
        />
      )}
      <p>{product.details}</p>
      <h3>${product.cost}</h3>
      {/* bookmarked- givebutter checkout */}
      <Link
        className="kz-button"
        href={`/fundraiser/confirmation?product=${product._id}`}
      >
        Buy
      </Link>
    </div>
  );
}
