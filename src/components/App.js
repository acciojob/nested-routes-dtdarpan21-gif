
import React from "react";
import {
  BrowserRouter,
  Switch,
  Route,
  Link,
  useRouteMatch,
  useParams
} from "react-router-dom";

const categories = {
  women: [
    { id: 1, name: "Dress" },
    { id: 2, name: "Skirt" },
    { id: 3, name: "Bra" }
  ],
  men: [
    { id: 1, name: "Shirt" },
    { id: 2, name: "Pants" },
    { id: 3, name: "Jacket" }
  ]
};

function Layout() {
  return (
    <div className="main-container">
      <h1>Shopping Categories</h1>
      <nav>
        <Link to ="/category/women">Women</Link>
        {" | "}
        <Link to ="/category/men">Men</Link>
      </nav>

      <Switch>
        <Route path = "/category/:categoryName">
          <Category />
        </Route>
      </Switch>
    </div>
  );
}

function Category(){
  const {categoryName} = useParams();
  const {path, url} = useRouteMatch();
  const items = categories[ categoryName];

  if(!items){
    return <h2>Category not found</h2>
  }

 return (
    <div>
      <h2>{categoryName.toUpperCase()}</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={`${url}/${item.id}`}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>


      <Switch>
        <Route exact path={path}>
          <p>Select an item to view its details.</p>
        </Route>

        <Route path={`${path}/:itemId`}>
          <Item />
        </Route>
      </Switch>
    </div>
  );
}
function Item() {
  const { categoryName, itemId } = useParams();

  const items = categories[categoryName];
  const selectedItem = items?.find(
    (item) => item.id === Number(itemId)
  );

  if (!selectedItem) {
    return <h2>Item Not Found</h2>;
  }

   return (
    <div>
      <h2>Item Details</h2>
      <p>Category: {categoryName}</p>
      <p>Item: {selectedItem.name}</p>
      <p>Item ID: {selectedItem.id}</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;   
        {/* Do not remove the main div */}
    



