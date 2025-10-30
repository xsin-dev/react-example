import React, { useEffect, useState } from "react";
import axios from "axios";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import Stack from "@mui/material/Stack";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Card from "./Card";

const App = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products?limit=8&skip=${(page - 1) * 8}`)
      .then((res) => {
        setProducts(res.data.products);
      });
  }, [page]);
  console.log(products);

  return (
    <>
      <h1 className="our-product">Our Products</h1>
      <div className="container">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      <Stack spacing={2}>
        <Pagination
          count={8}
          page={page}
          onChange={(e, value) => setPage(value)}
          renderItem={(item) => (
            <PaginationItem
              slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
              {...item}
            />
          )}
        />
      </Stack>
    </>
  );
};

export default App;
