
const ProductNotFound = () => {
  return (
    <div className="col-span-full flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-[#292929] bg-[#151515] px-5 text-center">

      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#222] text-4xl">
        🔍
      </div>

      <h2 className="mb-2 text-xl font-semibold text-white">
        Product Not Found
      </h2>

      <p className="max-w-sm text-sm text-[#777]">
        Sorry, we couldn't find any products matching your search.
        Try searching with a different keyword.
      </p>

    </div>
  );
};

export default ProductNotFound;
