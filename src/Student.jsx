import ProductList from "./ProductList";  

const Student = () => {
  const student = {
    id: 1001,
    name: "Kiran",
    age: 23,
  };

  const products = [
    { pid: 1001, pname: "Apples", price: 2000 },
    { pid: 1002, pname: "Bananas", price: 2000 },
    { pid: 1003, pname: "Grapes", price: 2000 },
  ];

  console.log(student);

  return (
    <div>
      <h3>Single Student Info:</h3>
      Student ID: {student.id}
      <br />
      Student Name: {student.name}
      <br />
      Student Age: {student.age}
      <br />
      <h3>List of Products</h3>
      <ProductList productData={products} />
    </div>
  );
};

export default Student;
