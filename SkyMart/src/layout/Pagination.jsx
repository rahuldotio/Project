
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const Pagination = ({ totalPages }) => {
  const { currentPage, setCurrentPage } =
    useContext(ProductContext);

  return (
    <div className="flex justify-center gap-2 mt-8">

      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(p => p - 1)}
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          className={
            currentPage === index + 1
              ? "bg-lime-400 text-black px-4 py-2"
              : "bg-gray-800 text-white px-4 py-2"
          }
        >
          {index + 1}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(p => p + 1)}
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;
