import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, selectProducts } from "../../redux/slices/productsSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import {
  AddButton,
  HomeContainer,
  ProductCard,
  ProductGrid,
  ProductImage,
  ProductName,
  ProductPrice,
} from "./style";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (status === "loading") return <p>Cargando productos...</p>;
  if (status === "failed") return <p>Error: {JSON.stringify(error)}</p>;

  return (
    <HomeContainer>
      <h1 lang="en">Adidas Store</h1>
      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>${product.price}</ProductPrice>
            <AddButton onClick={() => handleAddToCart(product)}>
              Agregar al carrito
            </AddButton>
          </ProductCard>
        ))}
      </ProductGrid>
    </HomeContainer>
  );
};

export default Home;