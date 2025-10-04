import React from 'react';

const ProductTable = ({products}) => {
  return (
    <div>
      <h3>ADD Product: {products.length}</h3>

      <table style={{border: "2px solid white"}}>
        <thead>
          <tr>
            <th style={{border: "1px solid white"}}>No.</th>
            <th style={{border: "1px solid white"}}>Product</th>
            <th style={{border: "1px solid white"}}>Price</th>
            <th style={{border: "1px solid white"}}>Quantity</th>
            <th style={{border: "1px solid white"}}>Action</th>
          </tr>
        </thead>
        <tbody>
            {
             products.map((product, index) => <tr key={index}>
              <td style={{border: "1px solid white"}}>{index + 1}</td>
              <td style={{border: "1px solid white"}}>{product.name}</td>
              <td style={{border: "1px solid white"}}>{product.price}</td>
              <td style={{border: "1px solid white"}}>{product.quantity}</td>
              <td style={{border: "1px solid white"}}></td>
             </tr>) 
            }
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;