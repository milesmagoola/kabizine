/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import Modal from "../Modal";
import * as client from "../client";

export default function AddProductModal({
  onClose,
  onAdded,
}: {
  onClose: () => void;
  onAdded: (product: any) => void;
}) {
  const [product, setProduct] = useState({
    title: "",
    driveLink: "",
    cost: "",
    details: "",
  });

  const add = async () => {
    const created = await client.createProduct({
      ...product,
      cost: Number(product.cost),
    });
    onAdded(created);
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div id="kz-add-product">
        <h1 className="kz-big-title">Add Product</h1>
        <div className="kz-form-columns">
          <div className="kz-form">
            <input
              placeholder="product title"
              value={product.title}
              onChange={(e) =>
                setProduct({ ...product, title: e.target.value })
              }
            />
            <input
              placeholder="google drive link"
              value={product.driveLink}
              onChange={(e) =>
                setProduct({ ...product, driveLink: e.target.value })
              }
            />
            <input
              placeholder="cost"
              value={product.cost}
              onChange={(e) => setProduct({ ...product, cost: e.target.value })}
            />
            <button onClick={add}>add product</button>
          </div>
          <textarea
            placeholder="details"
            value={product.details}
            onChange={(e) =>
              setProduct({ ...product, details: e.target.value })
            }
          />
        </div>
      </div>
    </Modal>
  );
}
