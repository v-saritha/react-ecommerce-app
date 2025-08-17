const AddProduct = () => {
  const navigate = useNavigate();
  const { showMessage } = useContext(CartContext);
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    imageURL: ""
  });

  useEffect(() => {
    // Check for a logged-in user on component mount
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      showMessage("You must be logged in to upload a product.");
      navigate("/auth");
    }
  }, [navigate, showMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      showMessage("You must be logged in to upload a product.");
      navigate("/auth");
      return;
    }
    
    // Create a new product object with a unique ID
    const newProduct = {
      id: Date.now(), // Simple unique ID
      name: productData.name,
      description: productData.description,
      price: parseFloat(productData.price),
      img: productData.imageURL || "https://placehold.co/400x300/E0E0E0/424242?text=No+Image",
      ownerId: loggedInUser.id,
    };

    // Get existing products from localStorage or initialize an empty array
    const existingProducts = JSON.parse(localStorage.getItem("products")) || [];

    // Add the new product to the list
    const updatedProducts = [...existingProducts, newProduct];
    
    // Save the updated list back to localStorage
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    showMessage(`Product "${newProduct.name}" uploaded successfully!`);
    setProductData({ name: "", description: "", price: "", imageURL: "" });
    navigate("/");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">Upload a New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={productData.name}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="description"
            placeholder="Product Description"
            value={productData.description}
            onChange={handleChange}
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={productData.price}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="imageURL"
            placeholder="Image URL (e.g., https://...)"
            value={productData.imageURL}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors duration-200 focus:outline-none"
          >
            Upload Product
          </button>
        </form>
      </div>
    </div>
  );
};

