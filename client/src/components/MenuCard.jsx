import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { formatRupee } from "../utils/format.js";

export function MenuCard({ item, index, onAdd }) {
  const [imgReady, setImgReady] = useState(false);
  const [btnPop, setBtnPop] = useState(false);
  const rating = Number(item.rating || 4.2).toFixed(1);
  const isPopular = Boolean(item.popular || Number(item.id) <= 3);

  const handleAdd = useCallback(() => {
    setBtnPop(false);
    requestAnimationFrame(() => {
      setBtnPop(true);
      setTimeout(() => setBtnPop(false), 400);
    });
    onAdd(item);
  }, [item, onAdd]);

  return (
    <motion.article
      className="dish"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.25) }}
    >
      <div className={"dish__img-wrap" + (imgReady ? " dish__img-wrap--ready" : "")}>
        <div className="dish__skel" aria-hidden />
        {isPopular && <span className="dish__badge">Popular</span>}
        <img
          className="dish__img"
          src={item.image}
          alt={item.name}
          loading="lazy"
          onLoad={() => setImgReady(true)}
          onError={() => setImgReady(true)}
        />
      </div>
      <div className="dish__body">
        <h3 className="dish__title">{item.name}</h3>
        <p className="dish__desc">{item.desc}</p>
        <p className="dish__rating" aria-label={`Rated ${rating} out of 5`}>
          {"★".repeat(4)}☆ <span>{rating}</span>
        </p>
        <div className="dish__row">
          <span className="dish__price">{formatRupee(item.price)}</span>
          <button
            type="button"
            className={"dish__add" + (btnPop ? " dish__add--pop" : "")}
            onClick={handleAdd}
          >
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
