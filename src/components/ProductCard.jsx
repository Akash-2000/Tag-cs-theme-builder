const ProductCard = ({ product }) => {
  return (
    <div className="card-container max-w-sm h-[480px] bg-backgorund text-foreground shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={product?.image}
        alt={product?.title || "Product Image"}
        className="h-48 w-full object-contain bg-gray-100 p-4"
      />
      <div className="p-4">
        <h2 className="text-lg font-display text-gray-800 line-clamp-2">
          {product?.title || "No Title"}
        </h2>
        <p className="text-sm font-display text-gray-500 mt-1">
          {product?.category || "No Category"}
        </p>
        <p className="font-display text-gray-600 text-sm mt-2 line-clamp-2">
          {product?.description || "No Description available."}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-dispaly text-green-600">
            ${product?.price?.toFixed?.(2) || "0.00"}
          </span>
          <span className="text-sm text-yellow-500">
            ⭐ {product?.rating?.rate || "N/A"} ({product?.rating?.count || 0})
          </span>
        </div>
        <button className="mt-4 w-full bg-blue-600 font-display text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
